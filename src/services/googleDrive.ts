import {
  DOMAIN_META,
  GOSPEL_QA_LIBRARY,
  LEVEL_META,
  MINISTRY_PHRASES,
} from "../data/curriculum";
import type {
  DriveFileItem,
  DriveFileKind,
  MinistryDomain,
  SavedFeedbackRecord,
  StudyBackupSnapshot,
} from "../types";

const DRIVE_API_BASE = "https://www.googleapis.com/drive/v3";
const DRIVE_UPLOAD_BASE = "https://www.googleapis.com/upload/drive/v3";
const GRACEVOICE_FOLDER_NAME = "GraceVoice";
export const BACKUP_FILENAME = "GraceVoice-Study-Backup.json";

const FILE_FIELDS =
  "id,name,mimeType,modifiedTime,size,webViewLink,appProperties,description";

const VALID_DOMAINS = new Set<MinistryDomain>([
  "conversation",
  "evangelism",
  "prayer",
  "bible_study",
  "preaching",
]);

export class DriveAuthError extends Error {
  constructor(message = "Google Drive 인증이 만료되었습니다. 다시 로그인해 주세요.") {
    super(message);
    this.name = "DriveAuthError";
  }
}

interface RawDriveFile {
  id: string;
  name: string;
  mimeType: string;
  modifiedTime?: string;
  size?: string;
  webViewLink?: string;
  appProperties?: Record<string, string>;
}

function normalizeDriveFile(file: RawDriveFile): DriveFileItem {
  const propType = file.appProperties?.gracevoiceType;
  let kind: DriveFileKind = "text";

  if (
    propType === "backup" ||
    file.name === BACKUP_FILENAME ||
    file.mimeType === "application/json"
  ) {
    kind = "backup";
  } else if (
    propType === "doc" ||
    file.mimeType === "application/vnd.google-apps.document"
  ) {
    kind = "doc";
  } else if (propType === "script") {
    kind = "script";
  } else {
    kind = "text";
  }

  const rawDomain = file.appProperties?.domain as MinistryDomain | undefined;
  const scriptDomain =
    rawDomain && VALID_DOMAINS.has(rawDomain) ? rawDomain : undefined;

  return {
    id: file.id,
    name: file.name,
    mimeType: file.mimeType,
    modifiedTime: file.modifiedTime || new Date().toISOString(),
    sizeBytes: file.size ? Number(file.size) : undefined,
    webViewLink: file.webViewLink,
    kind,
    scriptDomain,
    scriptTitle:
      file.appProperties?.titleKo ||
      file.name.replace(/\.(txt|md|json)$/i, ""),
  };
}

async function driveFetch(
  url: string,
  accessToken: string,
  init: RequestInit = {}
): Promise<Response> {
  const headers = new Headers(init.headers);
  headers.set("Authorization", `Bearer ${accessToken}`);

  const response = await fetch(url, { ...init, headers });
  if (response.status === 401) {
    throw new DriveAuthError();
  }
  if (!response.ok) {
    let detail = "";
    try {
      const errJson = (await response.json()) as {
        error?: { message?: string };
      };
      detail = errJson.error?.message || "";
    } catch {
      detail = await response.text().catch(() => "");
    }
    throw new Error(
      detail
        ? `Google Drive 요청 오류: ${detail}`
        : `Google Drive 요청에 실패했습니다. (HTTP ${response.status})`
    );
  }
  return response;
}

function buildMultipartBody(
  metadata: Record<string, unknown>,
  content: string,
  contentType: string
): { body: string; contentTypeHeader: string } {
  const boundary = `gracevoice_boundary_${Date.now()}_${Math.random()
    .toString(36)
    .slice(2, 8)}`;

  const parts = [
    `--${boundary}`,
    "Content-Type: application/json; charset=UTF-8",
    "",
    JSON.stringify(metadata),
    `--${boundary}`,
    `Content-Type: ${contentType}`,
    "",
    content,
    `--${boundary}--`,
  ];

  return {
    body: parts.join("\r\n"),
    contentTypeHeader: `multipart/related; boundary=${boundary}`,
  };
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatDateTag(date = new Date()): string {
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

export async function ensureGraceVoiceFolder(
  accessToken: string
): Promise<string> {
  const query = encodeURIComponent(
    `name = '${GRACEVOICE_FOLDER_NAME}' and mimeType = 'application/vnd.google-apps.folder' and trashed = false`
  );
  const res = await driveFetch(
    `${DRIVE_API_BASE}/files?q=${query}&fields=files(id,name)&pageSize=5`,
    accessToken
  );
  const data = (await res.json()) as { files?: Array<{ id: string }> };
  if (data.files && data.files.length > 0) {
    return data.files[0].id;
  }

  const createRes = await driveFetch(
    `${DRIVE_API_BASE}/files?fields=id`,
    accessToken,
    {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=UTF-8" },
      body: JSON.stringify({
        name: GRACEVOICE_FOLDER_NAME,
        mimeType: "application/vnd.google-apps.folder",
        description: "GraceVoice 선교 영어 학습 백업, 노트 및 스크립트 폴더",
      }),
    }
  );
  const created = (await createRes.json()) as { id: string };
  return created.id;
}

export async function listGraceVoiceFiles(
  accessToken: string
): Promise<DriveFileItem[]> {
  const query = encodeURIComponent(
    "mimeType != 'application/vnd.google-apps.folder' and trashed = false"
  );
  const res = await driveFetch(
    `${DRIVE_API_BASE}/files?q=${query}&fields=files(${FILE_FIELDS})&orderBy=modifiedTime desc&pageSize=100`,
    accessToken
  );
  const data = (await res.json()) as { files?: RawDriveFile[] };
  return (data.files || []).map(normalizeDriveFile);
}

export async function saveStudyBackup(
  accessToken: string,
  folderId: string,
  snapshot: StudyBackupSnapshot,
  existingFileId?: string
): Promise<DriveFileItem> {
  const metadata: Record<string, unknown> = {
    name: BACKUP_FILENAME,
    mimeType: "application/json",
    description: `GraceVoice 학습 백업 (${snapshot.feedbackHistory.length}건 교정 기록, ${snapshot.masteredIds.length}건 완료, ${snapshot.savedIds.length}건 즐겨찾기)`,
    appProperties: {
      gracevoiceType: "backup",
    },
  };

  if (!existingFileId) {
    metadata.parents = [folderId];
  }

  const { body, contentTypeHeader } = buildMultipartBody(
    metadata,
    JSON.stringify(snapshot, null, 2),
    "application/json; charset=UTF-8"
  );

  const url = existingFileId
    ? `${DRIVE_UPLOAD_BASE}/files/${encodeURIComponent(existingFileId)}?uploadType=multipart&fields=${FILE_FIELDS}`
    : `${DRIVE_UPLOAD_BASE}/files?uploadType=multipart&fields=${FILE_FIELDS}`;

  const res = await driveFetch(url, accessToken, {
    method: existingFileId ? "PATCH" : "POST",
    headers: { "Content-Type": contentTypeHeader },
    body,
  });

  const saved = (await res.json()) as RawDriveFile;
  return normalizeDriveFile(saved);
}

export async function downloadStudyBackup(
  accessToken: string,
  fileId: string
): Promise<StudyBackupSnapshot> {
  const res = await driveFetch(
    `${DRIVE_API_BASE}/files/${encodeURIComponent(fileId)}?alt=media`,
    accessToken
  );
  const raw = (await res.json()) as Partial<StudyBackupSnapshot>;
  if (
    !raw ||
    !Array.isArray(raw.savedIds) ||
    !Array.isArray(raw.masteredIds) ||
    !Array.isArray(raw.feedbackHistory)
  ) {
    throw new Error("올바른 GraceVoice 백업 파일 형식이 아닙니다.");
  }

  return {
    version: typeof raw.version === "number" ? raw.version : 1,
    appName: "GraceVoice",
    exportedAt:
      typeof raw.exportedAt === "string"
        ? raw.exportedAt
        : new Date().toISOString(),
    savedIds: raw.savedIds.filter((id): id is string => typeof id === "string"),
    masteredIds: raw.masteredIds.filter(
      (id): id is string => typeof id === "string"
    ),
    feedbackHistory: raw.feedbackHistory,
  };
}

export interface StudyExportOptions {
  savedIds: string[];
  masteredIds: string[];
  feedbackHistory: SavedFeedbackRecord[];
  includeHistory: boolean;
  includeBookmarks: boolean;
}

function buildStudyGuideHtml(options: StudyExportOptions): string {
  const savedQAs = GOSPEL_QA_LIBRARY.filter((q) =>
    options.savedIds.includes(q.id)
  );
  const savedPhrases = MINISTRY_PHRASES.filter((p) =>
    options.savedIds.includes(p.id)
  );
  const today = new Date().toLocaleDateString("ko-KR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const sections: string[] = [];

  sections.push(`
    <h1 style="color:#0F172A;font-family:Georgia,serif;">GraceVoice 선교 영어 학습 노트</h1>
    <p style="color:#475569;font-size:13px;">내보낸 날짜: ${escapeHtml(today)} · 교정 기록 ${options.feedbackHistory.length}건 · 학습 완료 ${options.masteredIds.length}개 · 즐겨찾기 ${options.savedIds.length}개</p>
    <hr />
  `);

  if (options.includeHistory) {
    sections.push(`<h2 style="color:#1D4ED8;">1. 녹음 교정 기록 (${options.feedbackHistory.length}건)</h2>`);
    if (options.feedbackHistory.length === 0) {
      sections.push(`<p style="color:#64748B;">저장된 녹음 교정 기록이 없습니다.</p>`);
    } else {
      for (const rec of options.feedbackHistory) {
        const dt = new Date(rec.createdAt).toLocaleString("ko-KR");
        const correctionsHtml =
          rec.feedback.corrections.length > 0
            ? `<ul>${rec.feedback.corrections
                .map(
                  (c) =>
                    `<li><strong>${escapeHtml(c.original)}</strong> → <strong style="color:#047857;">${escapeHtml(c.improved)}</strong> (${escapeHtml(c.reasonKo)})</li>`
                )
                .join("")}</ul>`
            : "";

        sections.push(`
          <div style="margin-bottom:18px;padding-bottom:12px;border-bottom:1px solid #E2E8F0;">
            <p style="font-size:12px;color:#475569;"><strong>${escapeHtml(rec.domainLabelKo)}</strong> · ${escapeHtml(rec.contextTitle)} · ${escapeHtml(dt)} · 자연스러움 ${rec.feedback.naturalnessScore}/100</p>
            <p><strong>내 발화:</strong> "${escapeHtml(rec.transcript)}"</p>
            <p style="color:#047857;"><strong>추천 선교 표현:</strong> ${escapeHtml(rec.feedback.nativeMissionAlternative)}</p>
            <p><strong>코칭 요약:</strong> ${escapeHtml(rec.feedback.overallSummaryKo)}</p>
            ${correctionsHtml}
            ${
              rec.feedback.culturalNuanceKo
                ? `<p style="font-size:13px;color:#334155;"><strong>문화적 뉘앙스:</strong> ${escapeHtml(rec.feedback.culturalNuanceKo)}</p>`
                : ""
            }
          </div>
        `);
      }
    }
  }

  if (options.includeBookmarks) {
    sections.push(
      `<h2 style="color:#1D4ED8;">2. 즐겨찾기 Q&amp;A 및 사역 표현 (${savedQAs.length + savedPhrases.length}개)</h2>`
    );

    if (savedQAs.length === 0 && savedPhrases.length === 0) {
      sections.push(`<p style="color:#64748B;">즐겨찾기한 Q&amp;A나 사역 표현이 없습니다.</p>`);
    }

    if (savedQAs.length > 0) {
      sections.push(`<h3>복음 전도 Q&amp;A</h3>`);
      for (const qa of savedQAs) {
        sections.push(`
          <div style="margin-bottom:14px;">
            <p style="font-size:12px;color:#475569;">${escapeHtml(qa.categoryLabelKo)} · ${escapeHtml(qa.scriptureRef)}</p>
            <p><strong>Q. "${escapeHtml(qa.questionEn)}"</strong> (${escapeHtml(qa.questionKo)})</p>
            <p><strong>A.</strong> ${escapeHtml(qa.fullNaturalResponseEn)}</p>
          </div>
        `);
      }
    }

    if (savedPhrases.length > 0) {
      sections.push(`<h3>5대 사역 영역 표현</h3>`);
      for (const phrase of savedPhrases) {
        sections.push(`
          <div style="margin-bottom:14px;">
            <p style="font-size:12px;color:#475569;">${escapeHtml(DOMAIN_META[phrase.domain].labelKo)} · ${escapeHtml(LEVEL_META[phrase.level].labelKo)} · ${escapeHtml(phrase.titleKo)}</p>
            <p><strong>${escapeHtml(phrase.english)}</strong></p>
            <p style="color:#475569;">${escapeHtml(phrase.korean)}</p>
          </div>
        `);
      }
    }
  }

  return `<!doctype html><html lang="ko"><head><meta charset="utf-8" /></head><body>${sections.join("\n")}</body></html>`;
}

function buildStudyGuideText(options: StudyExportOptions): string {
  const savedQAs = GOSPEL_QA_LIBRARY.filter((q) =>
    options.savedIds.includes(q.id)
  );
  const savedPhrases = MINISTRY_PHRASES.filter((p) =>
    options.savedIds.includes(p.id)
  );
  const today = new Date().toLocaleDateString("ko-KR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const lines: string[] = [
    "GraceVoice 선교 영어 학습 노트",
    `내보낸 날짜: ${today}`,
    `요약: 교정 기록 ${options.feedbackHistory.length}건 | 학습 완료 ${options.masteredIds.length}개 | 즐겨찾기 ${options.savedIds.length}개`,
    "================================================================",
    "",
  ];

  if (options.includeHistory) {
    lines.push(`[1. 녹음 교정 기록 (${options.feedbackHistory.length}건)]`);
    lines.push("");
    if (options.feedbackHistory.length === 0) {
      lines.push("저장된 녹음 교정 기록이 없습니다.");
      lines.push("");
    } else {
      options.feedbackHistory.forEach((rec, idx) => {
        const dt = new Date(rec.createdAt).toLocaleString("ko-KR");
        lines.push(
          `${idx + 1}. [${rec.domainLabelKo}] ${rec.contextTitle} (${dt}) - 자연스러움 ${rec.feedback.naturalnessScore}/100`
        );
        lines.push(`   내 발화: "${rec.transcript}"`);
        lines.push(`   추천 표현: ${rec.feedback.nativeMissionAlternative}`);
        lines.push(`   코칭 요약: ${rec.feedback.overallSummaryKo}`);
        if (rec.feedback.corrections.length > 0) {
          for (const c of rec.feedback.corrections) {
            lines.push(`   - 교정: "${c.original}" -> "${c.improved}" (${c.reasonKo})`);
          }
        }
        lines.push("");
      });
    }
  }

  if (options.includeBookmarks) {
    lines.push(
      `[2. 즐겨찾기 Q&A 및 사역 표현 (${savedQAs.length + savedPhrases.length}개)]`
    );
    lines.push("");

    if (savedQAs.length === 0 && savedPhrases.length === 0) {
      lines.push("즐겨찾기한 항목이 없습니다.");
      lines.push("");
    }

    if (savedQAs.length > 0) {
      lines.push("--- 복음 전도 Q&A ---");
      for (const qa of savedQAs) {
        lines.push(`[${qa.categoryLabelKo} | ${qa.scriptureRef}]`);
        lines.push(`Q: ${qa.questionEn} (${qa.questionKo})`);
        lines.push(`A: ${qa.fullNaturalResponseEn}`);
        lines.push("");
      }
    }

    if (savedPhrases.length > 0) {
      lines.push("--- 5대 사역 영역 표현 ---");
      for (const phrase of savedPhrases) {
        lines.push(
          `[${DOMAIN_META[phrase.domain].labelKo} | ${LEVEL_META[phrase.level].labelKo}] ${phrase.titleKo}`
        );
        lines.push(`EN: ${phrase.english}`);
        lines.push(`KO: ${phrase.korean}`);
        lines.push("");
      }
    }
  }

  return lines.join("\n");
}

export async function exportStudyNotesAsGoogleDoc(
  accessToken: string,
  folderId: string,
  options: StudyExportOptions
): Promise<DriveFileItem> {
  const html = buildStudyGuideHtml(options);
  const metadata = {
    name: `GraceVoice 학습 노트 (${formatDateTag()})`,
    mimeType: "application/vnd.google-apps.document",
    parents: [folderId],
    appProperties: {
      gracevoiceType: "doc",
    },
  };

  const { body, contentTypeHeader } = buildMultipartBody(
    metadata,
    html,
    "text/html; charset=UTF-8"
  );

  const res = await driveFetch(
    `${DRIVE_UPLOAD_BASE}/files?uploadType=multipart&fields=${FILE_FIELDS}`,
    accessToken,
    {
      method: "POST",
      headers: { "Content-Type": contentTypeHeader },
      body,
    }
  );

  const created = (await res.json()) as RawDriveFile;
  return normalizeDriveFile(created);
}

export async function exportStudyNotesAsText(
  accessToken: string,
  folderId: string,
  options: StudyExportOptions
): Promise<DriveFileItem> {
  const text = buildStudyGuideText(options);
  const metadata = {
    name: `GraceVoice-Study-Notes-${formatDateTag()}.txt`,
    mimeType: "text/plain",
    parents: [folderId],
    appProperties: {
      gracevoiceType: "text",
    },
  };

  const { body, contentTypeHeader } = buildMultipartBody(
    metadata,
    text,
    "text/plain; charset=UTF-8"
  );

  const res = await driveFetch(
    `${DRIVE_UPLOAD_BASE}/files?uploadType=multipart&fields=${FILE_FIELDS}`,
    accessToken,
    {
      method: "POST",
      headers: { "Content-Type": contentTypeHeader },
      body,
    }
  );

  const created = (await res.json()) as RawDriveFile;
  return normalizeDriveFile(created);
}

function truncateUtf8Bytes(input: string, maxBytes: number): string {
  const encoder = new TextEncoder();
  let result = "";
  let used = 0;
  for (const ch of input) {
    const len = encoder.encode(ch).length;
    if (used + len > maxBytes) break;
    result += ch;
    used += len;
  }
  return result;
}

export async function saveMinistryScript(
  accessToken: string,
  folderId: string,
  script: {
    title: string;
    domain: MinistryDomain;
    content: string;
  },
  existingFileId?: string
): Promise<DriveFileItem> {
  const safeBaseName = script.title.trim().replace(/[\\/:*?"<>|]+/g, "-");
  const fileName = safeBaseName.endsWith(".txt")
    ? safeBaseName
    : `${safeBaseName}.txt`;

  const metadata: Record<string, unknown> = {
    name: fileName,
    mimeType: "text/plain",
    description: `GraceVoice 사역 스크립트 (${DOMAIN_META[script.domain].labelKo})`,
    appProperties: {
      gracevoiceType: "script",
      domain: script.domain,
      titleKo: truncateUtf8Bytes(script.title.trim(), 90),
    },
  };

  if (!existingFileId) {
    metadata.parents = [folderId];
  }

  const { body, contentTypeHeader } = buildMultipartBody(
    metadata,
    script.content,
    "text/plain; charset=UTF-8"
  );

  const url = existingFileId
    ? `${DRIVE_UPLOAD_BASE}/files/${encodeURIComponent(existingFileId)}?uploadType=multipart&fields=${FILE_FIELDS}`
    : `${DRIVE_UPLOAD_BASE}/files?uploadType=multipart&fields=${FILE_FIELDS}`;

  const res = await driveFetch(url, accessToken, {
    method: existingFileId ? "PATCH" : "POST",
    headers: { "Content-Type": contentTypeHeader },
    body,
  });

  const saved = (await res.json()) as RawDriveFile;
  return normalizeDriveFile(saved);
}

export async function downloadTextFile(
  accessToken: string,
  fileId: string
): Promise<string> {
  const res = await driveFetch(
    `${DRIVE_API_BASE}/files/${encodeURIComponent(fileId)}?alt=media`,
    accessToken
  );
  return await res.text();
}

export async function deleteDriveFile(
  accessToken: string,
  fileId: string
): Promise<void> {
  await driveFetch(
    `${DRIVE_API_BASE}/files/${encodeURIComponent(fileId)}`,
    accessToken,
    { method: "DELETE" }
  );
}
