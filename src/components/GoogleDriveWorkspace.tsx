import { useCallback, useEffect, useMemo, useState } from "react";
import type { User } from "firebase/auth";
import {
  CloudDownload,
  CloudUpload,
  ExternalLink,
  Eye,
  FileCode2,
  FilePlus2,
  FileText,
  FolderSync,
  LogOut,
  Mic,
  Pencil,
  RefreshCw,
  Trash2,
} from "lucide-react";
import { DOMAIN_META } from "../data/curriculum";
import {
  clearAccessToken,
  getAccessToken,
  googleSignIn,
  initAuth,
  logout,
} from "../services/googleAuth";
import {
  BACKUP_FILENAME,
  deleteDriveFile,
  downloadStudyBackup,
  downloadTextFile,
  DriveAuthError,
  ensureGraceVoiceFolder,
  exportStudyNotesAsGoogleDoc,
  exportStudyNotesAsText,
  listGraceVoiceFiles,
  saveMinistryScript,
  saveStudyBackup,
} from "../services/googleDrive";
import type {
  DriveFileItem,
  DriveFileKind,
  MinistryDomain,
  PracticeScriptContext,
  SavedFeedbackRecord,
  StudyBackupSnapshot,
} from "../types";
import { AudioListenButton } from "./AudioListenButton";
import { ConfirmDialog, type ConfirmDialogAction } from "./ConfirmDialog";
import { GoogleSignInButton } from "./GoogleSignInButton";

interface GoogleDriveWorkspaceProps {
  savedIds: string[];
  masteredIds: string[];
  feedbackHistory: SavedFeedbackRecord[];
  onRestoreState: (
    incoming: {
      savedIds: string[];
      masteredIds: string[];
      feedbackHistory: SavedFeedbackRecord[];
    },
    mode: "replace" | "merge"
  ) => void;
  onPracticeScript: (context: PracticeScriptContext) => void;
  onNotify: (msg: string) => void;
  onConnectionChange?: (connectedEmail: string | null) => void;
}

type FileFilter = "all" | DriveFileKind;

interface PendingConfirmState {
  title: string;
  description: string;
  details?: string[];
  tone?: "primary" | "danger";
  confirmLabel: string;
  extraAction?: ConfirmDialogAction;
  onConfirm: () => Promise<void>;
}

const KIND_LABELS: Record<DriveFileKind, string> = {
  backup: "백업 JSON",
  doc: "Google 문서",
  script: "사역 스크립트",
  text: "텍스트 노트",
};

function formatDriveDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleString("ko-KR", {
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatFileSize(bytes?: number): string {
  if (!bytes || Number.isNaN(bytes)) return "Google Docs";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function GoogleDriveWorkspace({
  savedIds,
  masteredIds,
  feedbackHistory,
  onRestoreState,
  onPracticeScript,
  onNotify,
  onConnectionChange,
}: GoogleDriveWorkspaceProps) {
  const [user, setUser] = useState<User | null>(null);
  const [rememberedEmail, setRememberedEmail] = useState<string | null>(null);
  const [needsAuth, setNeedsAuth] = useState(true);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const [folderId, setFolderId] = useState<string | null>(null);
  const [files, setFiles] = useState<DriveFileItem[]>([]);
  const [isLoadingFiles, setIsLoadingFiles] = useState(false);
  const [isBusyAction, setIsBusyAction] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Export options
  const [includeHistory, setIncludeHistory] = useState(true);
  const [includeBookmarks, setIncludeBookmarks] = useState(true);

  // Script composer / editor state
  const [editingFile, setEditingFile] = useState<DriveFileItem | null>(null);
  const [scriptDomain, setScriptDomain] = useState<MinistryDomain>("preaching");
  const [scriptTitle, setScriptTitle] = useState("");
  const [scriptContent, setScriptContent] = useState("");

  // File manager filter & inline preview
  const [fileFilter, setFileFilter] = useState<FileFilter>("all");
  const [previewFile, setPreviewFile] = useState<{
    file: DriveFileItem;
    content: string;
  } | null>(null);

  // Mandatory confirmation modal state
  const [confirmState, setConfirmState] = useState<PendingConfirmState | null>(
    null
  );
  const [isConfirmBusy, setIsConfirmBusy] = useState(false);

  const handleDriveError = useCallback(
    (err: unknown, fallbackMessage: string) => {
      if (err instanceof DriveAuthError) {
        clearAccessToken();
        setNeedsAuth(true);
        onConnectionChange?.(null);
        setErrorMsg(err.message);
        return;
      }
      setErrorMsg(err instanceof Error ? err.message : fallbackMessage);
    },
    [onConnectionChange]
  );

  const refreshDriveWorkspace = useCallback(
    async (explicitToken?: string) => {
      const token = explicitToken ?? getAccessToken();
      if (!token) {
        setNeedsAuth(true);
        onConnectionChange?.(null);
        return;
      }

      setIsLoadingFiles(true);
      setErrorMsg(null);
      try {
        const ensuredFolderId = await ensureGraceVoiceFolder(token);
        setFolderId(ensuredFolderId);
        const list = await listGraceVoiceFiles(token);
        setFiles(list);
      } catch (err) {
        handleDriveError(err, "Google Drive 파일 목록을 불러오지 못했습니다.");
      } finally {
        setIsLoadingFiles(false);
      }
    },
    [handleDriveError, onConnectionChange]
  );

  useEffect(() => {
    const unsubscribe = initAuth(
      (authedUser, token) => {
        setUser(authedUser);
        setRememberedEmail(authedUser.email);
        setNeedsAuth(false);
        onConnectionChange?.(authedUser.email || authedUser.displayName || "연결됨");
        void refreshDriveWorkspace(token);
      },
      (knownUser) => {
        setUser(null);
        setRememberedEmail(knownUser?.email ?? null);
        setNeedsAuth(true);
        setFolderId(null);
        setFiles([]);
        onConnectionChange?.(null);
      }
    );
    return () => unsubscribe();
  }, [onConnectionChange, refreshDriveWorkspace]);

  const backupFile = useMemo(
    () =>
      files.find(
        (file) => file.kind === "backup" || file.name === BACKUP_FILENAME
      ) ?? null,
    [files]
  );

  const filteredFiles = useMemo(() => {
    if (fileFilter === "all") return files;
    return files.filter((f) => f.kind === fileFilter);
  }, [files, fileFilter]);

  const requireValidTokenAndFolder = async (): Promise<{
    token: string;
    targetFolderId: string;
  } | null> => {
    const token = getAccessToken();
    if (!token) {
      setNeedsAuth(true);
      onConnectionChange?.(null);
      setErrorMsg("Google Drive 세션이 만료되었습니다. 다시 로그인해 주세요.");
      return null;
    }
    const targetFolderId = folderId || (await ensureGraceVoiceFolder(token));
    if (!folderId) setFolderId(targetFolderId);
    return { token, targetFolderId };
  };

  const handleLogin = async () => {
    setIsLoggingIn(true);
    setErrorMsg(null);
    try {
      const { user: authedUser, accessToken } = await googleSignIn();
      setUser(authedUser);
      setRememberedEmail(authedUser.email);
      setNeedsAuth(false);
      onConnectionChange?.(authedUser.email || authedUser.displayName || "연결됨");
      onNotify("Google Drive에 연결되었습니다.");
      await refreshDriveWorkspace(accessToken);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Google 로그인에 실패했습니다.";
      if (!message.includes("popup-closed-by-user")) {
        setErrorMsg(message);
      }
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleSignOut = async () => {
    setErrorMsg(null);
    await logout();
    setUser(null);
    setRememberedEmail(null);
    setNeedsAuth(true);
    setFolderId(null);
    setFiles([]);
    setEditingFile(null);
    setPreviewFile(null);
    onConnectionChange?.(null);
    onNotify("Google Drive 연결을 해제했습니다.");
  };

  const executeBackupSave = async (existingFileId?: string) => {
    const ctx = await requireValidTokenAndFolder();
    if (!ctx) return;

    const snapshot: StudyBackupSnapshot = {
      version: 1,
      appName: "GraceVoice",
      exportedAt: new Date().toISOString(),
      savedIds,
      masteredIds,
      feedbackHistory,
    };

    await saveStudyBackup(ctx.token, ctx.targetFolderId, snapshot, existingFileId);
    await refreshDriveWorkspace(ctx.token);
    onNotify(
      existingFileId
        ? "Google Drive 백업 파일을 최신 학습 상태로 업데이트했습니다."
        : "Google Drive에 학습 백업을 새로 저장했습니다."
    );
  };

  const handleBackupClick = async () => {
    setErrorMsg(null);
    if (backupFile) {
      setConfirmState({
        title: "기존 Drive 백업을 덮어쓰시겠습니까?",
        description:
          "GraceVoice 폴더에 이미 저장된 백업 파일을 현재 브라우저의 학습 기록으로 업데이트합니다.",
        details: [
          `대상 파일: ${backupFile.name}`,
          `기존 백업 수정일: ${formatDriveDate(backupFile.modifiedTime)}`,
          `저장할 현재 기록: 교정 ${feedbackHistory.length}건 · 학습 완료 ${masteredIds.length}개 · 즐겨찾기 ${savedIds.length}개`,
        ],
        tone: "primary",
        confirmLabel: "백업 덮어쓰기",
        onConfirm: async () => {
          await executeBackupSave(backupFile.id);
        },
      });
      return;
    }

    setIsBusyAction(true);
    try {
      await executeBackupSave();
    } catch (err) {
      handleDriveError(err, "Google Drive 백업 저장 중 오류가 발생했습니다.");
    } finally {
      setIsBusyAction(false);
    }
  };

  const handleRestoreClick = async (targetBackup: DriveFileItem) => {
    setErrorMsg(null);
    setIsBusyAction(true);
    try {
      const ctx = await requireValidTokenAndFolder();
      if (!ctx) return;
      const snapshot = await downloadStudyBackup(ctx.token, targetBackup.id);

      setConfirmState({
        title: "Drive 백업에서 학습 노트를 복원할까요?",
        description:
          "복원 방식을 선택해 주세요. 기존 브라우저 데이터에 합치거나, 백업 내용으로 완전히 교체할 수 있습니다.",
        details: [
          `백업 파일: ${targetBackup.name}`,
          `백업 시점: ${formatDriveDate(snapshot.exportedAt)}`,
          `백업 포함 내용: 교정 ${snapshot.feedbackHistory.length}건 · 학습 완료 ${snapshot.masteredIds.length}개 · 즐겨찾기 ${snapshot.savedIds.length}개`,
        ],
        tone: "primary",
        confirmLabel: "백업으로 교체 복원",
        extraAction: {
          label: "현재 기록과 병합",
          tone: "secondary",
          onClick: async () => {
            onRestoreState(snapshot, "merge");
            setConfirmState(null);
            onNotify("Drive 백업 기록을 현재 학습 노트에 병합했습니다.");
          },
        },
        onConfirm: async () => {
          onRestoreState(snapshot, "replace");
          onNotify("Drive 백업 내용으로 학습 노트를 복원했습니다.");
        },
      });
    } catch (err) {
      handleDriveError(err, "Drive 백업 파일을 불러오지 못했습니다.");
    } finally {
      setIsBusyAction(false);
    }
  };

  const handleExport = async (format: "doc" | "text") => {
    setErrorMsg(null);
    if (!includeHistory && !includeBookmarks) {
      setErrorMsg("내보낼 항목을 하나 이상 선택해 주세요.");
      return;
    }

    setIsBusyAction(true);
    try {
      const ctx = await requireValidTokenAndFolder();
      if (!ctx) return;

      const options = {
        savedIds,
        masteredIds,
        feedbackHistory,
        includeHistory,
        includeBookmarks,
      };

      const created =
        format === "doc"
          ? await exportStudyNotesAsGoogleDoc(ctx.token, ctx.targetFolderId, options)
          : await exportStudyNotesAsText(ctx.token, ctx.targetFolderId, options);

      await refreshDriveWorkspace(ctx.token);
      onNotify(
        format === "doc"
          ? `Google 문서("${created.name}")로 내보냈습니다.`
          : `텍스트 파일("${created.name}")로 내보냈습니다.`
      );
    } catch (err) {
      handleDriveError(err, "학습 노트 내보내기 중 오류가 발생했습니다.");
    } finally {
      setIsBusyAction(false);
    }
  };

  const executeScriptSave = async (existingId?: string) => {
    const ctx = await requireValidTokenAndFolder();
    if (!ctx) return;

    const saved = await saveMinistryScript(
      ctx.token,
      ctx.targetFolderId,
      {
        title: scriptTitle.trim(),
        domain: scriptDomain,
        content: scriptContent.trim(),
      },
      existingId
    );
    setEditingFile(saved);
    await refreshDriveWorkspace(ctx.token);
    onNotify(
      existingId
        ? `"${saved.name}" 스크립트를 업데이트했습니다.`
        : `"${saved.name}" 스크립트를 Google Drive에 저장했습니다.`
    );
  };

  const handleSaveScriptClick = async () => {
    setErrorMsg(null);
    if (!scriptTitle.trim() || !scriptContent.trim()) {
      setErrorMsg("스크립트 제목과 영어 본문을 모두 입력해 주세요.");
      return;
    }

    if (editingFile) {
      setConfirmState({
        title: "기존 Drive 스크립트를 수정 저장할까요?",
        description:
          "Google Drive에 저장된 기존 스크립트 파일의 내용을 현재 편집 내용으로 덮어씁니다.",
        details: [
          `대상 파일: ${editingFile.name}`,
          `사역 영역: ${DOMAIN_META[scriptDomain].labelKo}`,
          `본문 길이: ${scriptContent.trim().length}자`,
        ],
        tone: "primary",
        confirmLabel: "수정 내용 저장",
        onConfirm: async () => {
          await executeScriptSave(editingFile.id);
        },
      });
      return;
    }

    setIsBusyAction(true);
    try {
      await executeScriptSave();
    } catch (err) {
      handleDriveError(err, "스크립트 저장 중 오류가 발생했습니다.");
    } finally {
      setIsBusyAction(false);
    }
  };

  const handleLoadScriptForEdit = async (file: DriveFileItem) => {
    setErrorMsg(null);
    setIsBusyAction(true);
    try {
      const ctx = await requireValidTokenAndFolder();
      if (!ctx) return;
      const content = await downloadTextFile(ctx.token, file.id);
      setEditingFile(file);
      setScriptDomain(file.scriptDomain || "preaching");
      setScriptTitle(
        file.scriptTitle || file.name.replace(/\.(txt|md)$/i, "")
      );
      setScriptContent(content);
      onNotify(`"${file.name}" 스크립트를 편집기로 불러왔습니다.`);
    } catch (err) {
      handleDriveError(err, "스크립트 내용을 불러오지 못했습니다.");
    } finally {
      setIsBusyAction(false);
    }
  };

  const handlePracticeDriveScript = async (file: DriveFileItem) => {
    setErrorMsg(null);
    setIsBusyAction(true);
    try {
      const ctx = await requireValidTokenAndFolder();
      if (!ctx) return;
      const content = await downloadTextFile(ctx.token, file.id);
      onPracticeScript({
        domain: file.scriptDomain || "preaching",
        title: file.scriptTitle || file.name.replace(/\.(txt|md)$/i, ""),
        scriptText: content,
      });
    } catch (err) {
      handleDriveError(err, "스크립트를 불러오지 못했습니다.");
    } finally {
      setIsBusyAction(false);
    }
  };

  const handlePreviewTextFile = async (file: DriveFileItem) => {
    if (previewFile?.file.id === file.id) {
      setPreviewFile(null);
      return;
    }
    setErrorMsg(null);
    setIsBusyAction(true);
    try {
      const ctx = await requireValidTokenAndFolder();
      if (!ctx) return;
      const content = await downloadTextFile(ctx.token, file.id);
      setPreviewFile({ file, content });
    } catch (err) {
      handleDriveError(err, "텍스트 파일 미리보기를 불러오지 못했습니다.");
    } finally {
      setIsBusyAction(false);
    }
  };

  const handleDeleteClick = (file: DriveFileItem) => {
    setErrorMsg(null);
    setConfirmState({
      title: "Google Drive에서 이 파일을 삭제할까요?",
      description:
        "삭제하면 Google Drive에서 파일이 영구적으로 제거되며 되돌릴 수 없습니다.",
      details: [
        `파일 이름: ${file.name}`,
        `파일 유형: ${KIND_LABELS[file.kind]}`,
        `마지막 수정: ${formatDriveDate(file.modifiedTime)}`,
      ],
      tone: "danger",
      confirmLabel: "영구 삭제",
      onConfirm: async () => {
        const ctx = await requireValidTokenAndFolder();
        if (!ctx) return;
        await deleteDriveFile(ctx.token, file.id);
        if (editingFile?.id === file.id) {
          setEditingFile(null);
        }
        if (previewFile?.file.id === file.id) {
          setPreviewFile(null);
        }
        setFiles((prev) => prev.filter((item) => item.id !== file.id));
        onNotify(`"${file.name}" 파일을 Google Drive에서 삭제했습니다.`);
      },
    });
  };

  const handleRunConfirmedAction = async () => {
    if (!confirmState) return;
    setIsConfirmBusy(true);
    setErrorMsg(null);
    try {
      await confirmState.onConfirm();
      setConfirmState(null);
    } catch (err) {
      setConfirmState(null);
      handleDriveError(err, "요청한 작업을 완료하지 못했습니다.");
    } finally {
      setIsConfirmBusy(false);
    }
  };

  if (needsAuth) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="space-y-4 lg:col-span-7">
            <p className="text-xs font-medium text-[#1D4ED8]">
              Google Drive 개인 연동 · GraceVoice 전용 폴더
            </p>
            <h2 className="font-editorial text-2xl font-semibold tracking-tight text-slate-900">
              내 Google Drive에 교정 노트와 사역 스크립트를 안전하게 보관하세요
            </h2>
            <p className="text-sm leading-relaxed text-slate-600">
              GraceVoice가 직접 생성한 파일에만 접근하는 최소 권한으로 연결됩니다.
              다른 기기에서도 학습 진도를 백업·복원하고, 즐겨찾기와 교정 기록을
              Google 문서나 텍스트 파일로 바로 내보낼 수 있습니다.
            </p>

            <dl className="grid gap-3 pt-1 text-xs text-slate-600 sm:grid-cols-2">
              <div className="rounded-xl bg-[#F8FAFC] p-3.5">
                <dt className="font-semibold text-slate-900">수동 백업 및 복원</dt>
                <dd className="mt-1 leading-relaxed">
                  교정 기록, 학습 완료, 즐겨찾기를 JSON으로 백업하고 필요 시 확인 후 복원
                </dd>
              </div>
              <div className="rounded-xl bg-[#F8FAFC] p-3.5">
                <dt className="font-semibold text-slate-900">Google 문서 · 텍스트 내보내기</dt>
                <dd className="mt-1 leading-relaxed">
                  설교·단기선교 복습용으로 정리된 Google Docs 및 .txt 학습 노트 생성
                </dd>
              </div>
              <div className="rounded-xl bg-[#F8FAFC] p-3.5">
                <dt className="font-semibold text-slate-900">설교·사역 스크립트 관리</dt>
                <dd className="mt-1 leading-relaxed">
                  직접 작성한 영어 스크립트를 Drive에 저장하고 원어민 듣기·녹음 교정까지 연결
                </dd>
              </div>
              <div className="rounded-xl bg-[#F8FAFC] p-3.5">
                <dt className="font-semibold text-slate-900">안전한 확인 절차</dt>
                <dd className="mt-1 leading-relaxed">
                  덮어쓰기·복원·삭제 전 항상 대상 파일을 안내하는 확인 창을 표시
                </dd>
              </div>
            </dl>
          </div>

          <div className="flex flex-col items-start justify-center gap-4 rounded-2xl bg-[#F8FAFC] p-6 lg:col-span-5">
            {rememberedEmail && (
              <p className="text-xs leading-relaxed text-slate-600">
                이전 연결 계정{" "}
                <span className="font-medium text-slate-900">
                  {rememberedEmail}
                </span>
                의 임시 Drive 세션이 종료되었습니다. 아래 버튼으로 다시 연결해 주세요.
              </p>
            )}
            <GoogleSignInButton
              onClick={handleLogin}
              disabled={isLoggingIn}
              label={isLoggingIn ? "Google 연결 중..." : "Sign in with Google"}
            />
            <p className="text-xs leading-relaxed text-slate-500">
              접근 토큰은 브라우저 저장소에 남기지 않고 메모리에서만 안전하게 유지됩니다.
            </p>
            {errorMsg && (
              <div className="w-full rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-3.5 py-2.5 text-xs text-[#B91C1C]">
                {errorMsg}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Connected Account Strip */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-4">
        <div className="space-y-0.5">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span className="font-semibold text-[#047857]">Google Drive 연결됨</span>
            <span aria-hidden="true">·</span>
            <span className="font-medium text-slate-800">
              {user?.email || user?.displayName}
            </span>
            <span aria-hidden="true">·</span>
            <span>저장 폴더: 내 드라이브 / GraceVoice</span>
          </div>
          <p className="text-xs text-slate-500">
            동기화된 앱 파일{" "}
            <span className="font-mono font-semibold text-slate-800 tabular-nums">
              {files.length}
            </span>
            개
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={isLoadingFiles || isBusyAction}
            onClick={() => void refreshDriveWorkspace()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-50 whitespace-nowrap"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${isLoadingFiles ? "animate-spin" : ""}`}
            />
            <span>목록 새로고침</span>
          </button>
          <button
            type="button"
            disabled={isBusyAction}
            onClick={() => void handleSignOut()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900 disabled:opacity-50 whitespace-nowrap"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>연결 해제</span>
          </button>
        </div>
      </div>

      {errorMsg && (
        <div className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-4 py-3 text-xs text-[#B91C1C]">
          {errorMsg}
        </div>
      )}

      {/* 2-Column Workspace Split */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left Column: Manual Backup/Restore & Study Notes Export */}
        <div className="space-y-6 lg:col-span-5">
          {/* Manual Backup & Restore Card */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
            <div className="space-y-1">
              <p className="text-xs font-medium text-[#1D4ED8]">
                수동 동기화 · 확인 후 실행
              </p>
              <h2 className="font-editorial text-lg font-semibold text-slate-900">
                학습 진도 및 교정 기록 백업·복원
              </h2>
              <p className="text-xs leading-relaxed text-slate-600">
                현재 브라우저의 녹음 교정 기록, 학습 완료, 즐겨찾기를{" "}
                <span className="font-mono text-slate-800">{BACKUP_FILENAME}</span>{" "}
                파일로 저장하거나 복원합니다.
              </p>
            </div>

            <div className="rounded-xl bg-[#F8FAFC] p-4 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-slate-500">현재 브라우저 기록</span>
                <span className="font-mono font-medium text-slate-800 tabular-nums">
                  교정 {feedbackHistory.length} · 완료 {masteredIds.length} · 즐겨찾기{" "}
                  {savedIds.length}
                </span>
              </div>
              <div className="flex items-center justify-between border-t border-slate-200/70 pt-2">
                <span className="text-slate-500">Drive 최근 백업</span>
                <span className="font-mono text-slate-800 tabular-nums">
                  {backupFile
                    ? formatDriveDate(backupFile.modifiedTime)
                    : "저장된 백업 없음"}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                disabled={isBusyAction || isLoadingFiles}
                onClick={() => void handleBackupClick()}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#1D4ED8] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1E40AF] disabled:opacity-50 whitespace-nowrap"
              >
                <CloudUpload className="h-4 w-4" />
                <span>{backupFile ? "Drive 백업 업데이트" : "Drive에 백업 저장"}</span>
              </button>

              <button
                type="button"
                disabled={!backupFile || isBusyAction || isLoadingFiles}
                onClick={() => backupFile && void handleRestoreClick(backupFile)}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 whitespace-nowrap"
              >
                <CloudDownload className="h-4 w-4" />
                <span>Drive 백업에서 복원</span>
              </button>
            </div>
          </section>

          {/* Study Notes Export Card */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
            <div className="space-y-1">
              <p className="text-xs font-medium text-[#1D4ED8]">
                복습 문서 생성 · 인쇄 및 공유
              </p>
              <h2 className="font-editorial text-lg font-semibold text-slate-900">
                학습 노트 Google Docs · 텍스트 내보내기
              </h2>
              <p className="text-xs leading-relaxed text-slate-600">
                교정받은 표현과 즐겨찾기 문장을 깔끔하게 정리해 Google 문서 또는 일반
                텍스트 파일(.txt)로 내보냅니다.
              </p>
            </div>

            <div className="space-y-2.5 rounded-xl bg-[#F8FAFC] p-4">
              <label className="flex cursor-pointer items-center gap-2.5 text-xs text-slate-700">
                <input
                  type="checkbox"
                  checked={includeHistory}
                  onChange={(e) => setIncludeHistory(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-[#1D4ED8] focus:ring-[#1D4ED8]"
                />
                <span>
                  녹음 교정 기록 포함 (
                  <span className="font-mono tabular-nums">
                    {feedbackHistory.length}
                  </span>
                  건)
                </span>
              </label>
              <label className="flex cursor-pointer items-center gap-2.5 text-xs text-slate-700">
                <input
                  type="checkbox"
                  checked={includeBookmarks}
                  onChange={(e) => setIncludeBookmarks(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-[#1D4ED8] focus:ring-[#1D4ED8]"
                />
                <span>
                  즐겨찾기 Q&A 및 사역 표현 포함 (
                  <span className="font-mono tabular-nums">{savedIds.length}</span>
                  개)
                </span>
              </label>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                disabled={isBusyAction || isLoadingFiles}
                onClick={() => void handleExport("doc")}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#1D4ED8] bg-white px-3.5 py-2.5 text-xs font-semibold text-[#1D4ED8] transition-colors hover:bg-[#EFF6FF] disabled:opacity-50 whitespace-nowrap"
              >
                <FileText className="h-4 w-4" />
                <span>Google 문서로 내보내기</span>
              </button>

              <button
                type="button"
                disabled={isBusyAction || isLoadingFiles}
                onClick={() => void handleExport("text")}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-50 whitespace-nowrap"
              >
                <FileCode2 className="h-4 w-4" />
                <span>텍스트(.txt) 내보내기</span>
              </button>
            </div>
          </section>
        </div>

        {/* Right Column: Custom Ministry & Sermon Scripts Composer */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 lg:col-span-7">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1">
              <p className="text-xs font-medium text-[#1D4ED8]">
                나만의 사역 스크립트 스튜디오
              </p>
              <h2 className="font-editorial text-lg font-semibold text-slate-900">
                설교·전도·기도 영어 스크립트 작성 및 Drive 저장
              </h2>
            </div>

            {editingFile && (
              <button
                type="button"
                onClick={() => {
                  setEditingFile(null);
                  setScriptTitle("");
                  setScriptContent("");
                }}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 whitespace-nowrap"
              >
                <FilePlus2 className="h-3.5 w-3.5" />
                <span>새 스크립트 작성</span>
              </button>
            )}
          </div>

          {editingFile && (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#EFF6FF] px-3.5 py-2.5 text-xs text-[#1E3A8A]">
              <span>
                편집 중인 Drive 파일:{" "}
                <strong className="font-semibold">{editingFile.name}</strong>
              </span>
              <span className="font-mono text-[11px] tabular-nums">
                {formatDriveDate(editingFile.modifiedTime)}
              </span>
            </div>
          )}

          {/* Domain Selector */}
          <div className="flex items-center gap-1 overflow-x-auto rounded-xl bg-slate-100 p-1 no-scrollbar sm:flex-wrap">
            {(Object.keys(DOMAIN_META) as MinistryDomain[]).map((domainKey) => (
              <button
                key={domainKey}
                type="button"
                onClick={() => setScriptDomain(domainKey)}
                className={`min-h-[40px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 sm:min-h-0 ${
                  scriptDomain === domainKey
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {DOMAIN_META[domainKey].labelKo}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            <div>
              <label
                htmlFor="drive-script-title"
                className="mb-1.5 block text-xs font-semibold text-slate-700"
              >
                스크립트 제목
              </label>
              <input
                id="drive-script-title"
                type="text"
                value={scriptTitle}
                onChange={(e) => setScriptTitle(e.target.value)}
                placeholder="예: Sunday Sermon Intro - Amazing Grace / 캠퍼스 복음 나눔 초안"
                className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15 sm:min-h-0 sm:text-sm"
              />
            </div>

            <div>
              <label
                htmlFor="drive-script-content"
                className="mb-1.5 block text-xs font-semibold text-slate-700"
              >
                영어 스크립트 본문
              </label>
              <textarea
                id="drive-script-content"
                rows={7}
                value={scriptContent}
                onChange={(e) => setScriptContent(e.target.value)}
                placeholder="Good morning, everyone. Today I want to share how God's grace meets us right where we are..."
                className="w-full resize-y rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-base leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15 sm:text-sm"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap items-center gap-2">
              {scriptContent.trim().length > 0 && (
                <>
                  <AudioListenButton
                    text={scriptContent.trim().slice(0, 700)}
                    label="스크립트 듣기"
                    showSlowOption
                    compact
                  />
                  <button
                    type="button"
                    onClick={() =>
                      onPracticeScript({
                        domain: scriptDomain,
                        title:
                          scriptTitle.trim() ||
                          `${DOMAIN_META[scriptDomain].labelKo} Drive 스크립트`,
                        scriptText: scriptContent.trim(),
                      })
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap"
                  >
                    <Mic className="h-3.5 w-3.5 text-[#1D4ED8]" />
                    <span>이 스크립트로 녹음 교정</span>
                  </button>
                </>
              )}
            </div>

            <button
              type="button"
              disabled={isBusyAction || isLoadingFiles}
              onClick={() => void handleSaveScriptClick()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#1D4ED8] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1E40AF] disabled:opacity-50 whitespace-nowrap"
            >
              <FolderSync className="h-3.5 w-3.5" />
              <span>
                {editingFile ? "Drive 스크립트 수정 저장" : "Drive에 새 스크립트 저장"}
              </span>
            </button>
          </div>
        </section>
      </div>

      {/* Drive File Manager Section */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
          <div className="space-y-0.5">
            <h2 className="font-editorial text-lg font-semibold text-slate-900">
              GraceVoice Drive 파일 목록
            </h2>
            <p className="text-xs text-slate-500">
              이 앱으로 생성한 백업, Google 문서, 사역 스크립트와 텍스트 파일만 표시됩니다.
            </p>
          </div>

          {/* Filter Segmented Control */}
          <div className="flex w-full items-center gap-1 overflow-x-auto rounded-xl bg-slate-100 p-1 no-scrollbar sm:w-auto sm:flex-wrap">
            {(
              [
                { id: "all", label: `전체 (${files.length})` },
                {
                  id: "script",
                  label: `스크립트 (${files.filter((f) => f.kind === "script").length})`,
                },
                {
                  id: "doc",
                  label: `Google 문서 (${files.filter((f) => f.kind === "doc").length})`,
                },
                {
                  id: "text",
                  label: `텍스트 (${files.filter((f) => f.kind === "text").length})`,
                },
                {
                  id: "backup",
                  label: `백업 (${files.filter((f) => f.kind === "backup").length})`,
                },
              ] as Array<{ id: FileFilter; label: string }>
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFileFilter(tab.id)}
                className={`min-h-[40px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 sm:min-h-0 ${
                  fileFilter === tab.id
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {isLoadingFiles ? (
          <div className="py-12 text-center text-xs text-slate-500">
            Google Drive 파일 목록을 불러오는 중입니다...
          </div>
        ) : filteredFiles.length === 0 ? (
          <div className="py-12 text-center">
            <p className="text-sm font-semibold text-slate-800">
              표시할 GraceVoice Drive 파일이 없습니다.
            </p>
            <p className="mt-1.5 text-xs text-slate-500">
              위에서 학습 백업을 저장하거나 Google 문서·스크립트를 만들면 이곳에서 바로 관리할 수 있습니다.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-200">
            {filteredFiles.map((file) => {
              const isPreviewOpen = previewFile?.file.id === file.id;
              return (
                <div key={file.id} className="py-4 first:pt-1 last:pb-1">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="min-w-0 space-y-1">
                      <p className="truncate text-sm font-semibold text-slate-900">
                        {file.name}
                      </p>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        <span className="font-medium text-[#1D4ED8]">
                          {KIND_LABELS[file.kind]}
                        </span>
                        {file.scriptDomain && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>{DOMAIN_META[file.scriptDomain].labelKo}</span>
                          </>
                        )}
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">
                          {formatDriveDate(file.modifiedTime)}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">
                          {formatFileSize(file.sizeBytes)}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {file.kind === "backup" && (
                        <button
                          type="button"
                          disabled={isBusyAction}
                          onClick={() => void handleRestoreClick(file)}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap"
                        >
                          <CloudDownload className="h-3.5 w-3.5" />
                          <span>복원</span>
                        </button>
                      )}

                      {file.kind === "script" && (
                        <>
                          <button
                            type="button"
                            disabled={isBusyAction}
                            onClick={() => void handleLoadScriptForEdit(file)}
                            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                            <span>편집</span>
                          </button>
                          <button
                            type="button"
                            disabled={isBusyAction}
                            onClick={() => void handlePracticeDriveScript(file)}
                            className="inline-flex items-center gap-1 rounded-lg border border-[#1D4ED8] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#1D4ED8] hover:bg-[#EFF6FF] whitespace-nowrap"
                          >
                            <Mic className="h-3.5 w-3.5" />
                            <span>녹음 연습</span>
                          </button>
                        </>
                      )}

                      {file.kind === "text" && (
                        <button
                          type="button"
                          disabled={isBusyAction}
                          onClick={() => void handlePreviewTextFile(file)}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          <span>{isPreviewOpen ? "닫기" : "내용 보기"}</span>
                        </button>
                      )}

                      {file.webViewLink && (
                        <a
                          href={file.webViewLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          <span>Drive 열기</span>
                        </a>
                      )}

                      <button
                        type="button"
                        disabled={isBusyAction}
                        onClick={() => handleDeleteClick(file)}
                        className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-[#DC2626]"
                        aria-label={`${file.name} 삭제`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {isPreviewOpen && previewFile && (
                    <div className="mt-3 rounded-xl bg-[#F8FAFC] p-4">
                      <pre className="max-h-72 overflow-y-auto whitespace-pre-wrap font-sans text-xs leading-relaxed text-slate-700">
                        {previewFile.content}
                      </pre>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Mandatory Confirmation Dialog for Overwrites, Restores, Edits, and Deletes */}
      <ConfirmDialog
        isOpen={Boolean(confirmState)}
        title={confirmState?.title || ""}
        description={confirmState?.description || ""}
        details={confirmState?.details}
        tone={confirmState?.tone || "primary"}
        confirmLabel={confirmState?.confirmLabel || "확인"}
        extraAction={confirmState?.extraAction}
        isBusy={isConfirmBusy}
        onConfirm={() => void handleRunConfirmedAction()}
        onCancel={() => !isConfirmBusy && setConfirmState(null)}
      />
    </div>
  );
}
