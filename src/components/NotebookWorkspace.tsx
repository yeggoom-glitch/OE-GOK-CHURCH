import { useMemo, useState } from "react";
import {
  Bookmark,
  ChevronDown,
  ChevronUp,
  HardDrive,
  Mic,
  Trash2,
} from "lucide-react";
import { useVoiceSettings } from "../contexts/VoiceSettingsContext";
import { DOMAIN_META, LEVEL_META } from "../data/curriculum";
import {
  getAllPhrasesAllLanguages,
  getAllQAAllLanguages,
  getLanguageMeta,
  getPhrasesByLanguage,
} from "../data/multilingualCurriculum";
import type {
  MinistryDomain,
  PracticeScriptContext,
  SavedFeedbackRecord,
} from "../types";
import { AudioListenButton } from "./AudioListenButton";
import { CoachingFeedbackPanel } from "./CoachingFeedbackPanel";
import { GoogleDriveWorkspace } from "./GoogleDriveWorkspace";
import { MultilingualText } from "./MultilingualText";

interface NotebookWorkspaceProps {
  savedIds: string[];
  masteredIds: string[];
  feedbackHistory: SavedFeedbackRecord[];
  onToggleSaved: (id: string) => void;
  onRemoveFeedback: (id: string) => void;
  onRestoreState: (
    incoming: {
      savedIds: string[];
      masteredIds: string[];
      feedbackHistory: SavedFeedbackRecord[];
    },
    mode: "replace" | "merge"
  ) => void;
  onPracticeScript: (context: PracticeScriptContext) => void;
  onOpenQuickPractice: () => void;
  onNotify: (msg: string) => void;
}

function formatDateTime(ts: number): string {
  const d = new Date(ts);
  const month = d.getMonth() + 1;
  const day = d.getDate();
  const hours = String(d.getHours()).padStart(2, "0");
  const mins = String(d.getMinutes()).padStart(2, "0");
  return `${month}월 ${day}일 ${hours}:${mins}`;
}

export function NotebookWorkspace({
  savedIds,
  masteredIds,
  feedbackHistory,
  onToggleSaved,
  onRemoveFeedback,
  onRestoreState,
  onPracticeScript,
  onOpenQuickPractice,
  onNotify,
}: NotebookWorkspaceProps) {
  const { language } = useVoiceSettings();
  const activeLangMeta = getLanguageMeta(language);

  const [subTab, setSubTab] = useState<"history" | "bookmarks" | "drive">(
    "history"
  );
  const [driveAccountLabel, setDriveAccountLabel] = useState<string | null>(
    null
  );
  const [expandedId, setExpandedId] = useState<string | null>(
    feedbackHistory[0]?.id || null
  );

  const allQAs = useMemo(() => getAllQAAllLanguages(), []);
  const allPhrases = useMemo(() => getAllPhrasesAllLanguages(), []);
  const currentLangPhrases = useMemo(
    () => getPhrasesByLanguage(language),
    [language]
  );

  const totalCurriculumItems = allQAs.length + allPhrases.length;

  const savedQAs = useMemo(
    () => allQAs.filter((q) => savedIds.includes(q.id)),
    [allQAs, savedIds]
  );

  const savedPhrases = useMemo(
    () => allPhrases.filter((p) => savedIds.includes(p.id)),
    [allPhrases, savedIds]
  );

  const avgNaturalness = useMemo(() => {
    if (feedbackHistory.length === 0) return null;
    const sum = feedbackHistory.reduce(
      (acc, r) => acc + (r.feedback.naturalnessScore || 0),
      0
    );
    return Math.round(sum / feedbackHistory.length);
  }, [feedbackHistory]);

  return (
    <div className="space-y-8">
      {/* Header */}
      <section className="space-y-1.5">
        <p className="text-xs font-medium text-[#1D4ED8]">
          {driveAccountLabel
            ? `개인 학습 기록 · 오프라인 로컬 저장 · Google Drive 연결됨 (${driveAccountLabel})`
            : "개인 학습 기록 · 오프라인 로컬 자동 저장 · Google Drive 연동 지원"}
        </p>
        <h1 className="font-editorial text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
          나의 다국어 선교 교정 노트와 학습 진도
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-slate-600">
          영어·중국어·태국어·일본어 시뮬레이션과 Q&A, 5대 영역 훈련에서 저장한
          표현을 한곳에서 복습하고 Google Drive에 백업할 수 있습니다.
        </p>
      </section>

      {/* 4-Column Summary Strip */}
      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-xs text-slate-500">누적 녹음 교정</p>
          <p className="mt-2 font-mono text-2xl font-semibold text-slate-900 tabular-nums">
            {feedbackHistory.length}
            <span className="ml-1 font-sans text-xs font-normal text-slate-500">
              회
            </span>
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-xs text-slate-500">평균 자연스러움 점수</p>
          <p className="mt-2 font-mono text-2xl font-semibold text-[#1D4ED8] tabular-nums">
            {avgNaturalness !== null ? avgNaturalness : "—"}
            {avgNaturalness !== null && (
              <span className="ml-1 font-sans text-xs font-normal text-slate-500">
                / 100
              </span>
            )}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-xs text-slate-500">전체 언어 완료 항목</p>
          <p className="mt-2 font-mono text-2xl font-semibold text-[#047857] tabular-nums">
            {masteredIds.length}
            <span className="ml-1 font-sans text-xs font-normal text-slate-500">
              / {totalCurriculumItems}
            </span>
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-xs text-slate-500">즐겨찾기 표현</p>
          <p className="mt-2 font-mono text-2xl font-semibold text-slate-900 tabular-nums">
            {savedIds.length}
            <span className="ml-1 font-sans text-xs font-normal text-slate-500">
              개
            </span>
          </p>
        </div>
      </section>

      {/* 5-Domain Progress Strip for Active Language */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5">
        <h2 className="font-sans text-sm font-semibold text-slate-900">
          {activeLangMeta.labelKo} 5대 사역 영역별 학습 완료 현황
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {(Object.keys(DOMAIN_META) as MinistryDomain[]).map((domain) => {
            const total = currentLangPhrases.filter(
              (p) => p.domain === domain
            ).length;
            const done = currentLangPhrases.filter(
              (p) => p.domain === domain && masteredIds.includes(p.id)
            ).length;
            const pct = total > 0 ? Math.round((done / total) * 100) : 0;
            return (
              <div key={domain} className="space-y-2">
                <div className="flex items-baseline justify-between text-xs">
                  <span className="font-medium text-slate-800">
                    {DOMAIN_META[domain].labelKo}
                  </span>
                  <span className="font-mono text-slate-500 tabular-nums">
                    {done}/{total}
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-[#1D4ED8] transition-all duration-300"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Sub-navigation Tabs */}
      <section className="space-y-4">
        <div className="flex flex-col gap-3 border-b border-slate-200 pb-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <div className="flex items-center gap-1 overflow-x-auto rounded-xl bg-slate-100 p-1 no-scrollbar">
            <button
              type="button"
              onClick={() => setSubTab("history")}
              className={`min-h-[42px] rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer sm:min-h-0 ${
                subTab === "history"
                  ? "bg-white text-slate-900 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              녹음 교정 기록 ({feedbackHistory.length})
            </button>
            <button
              type="button"
              onClick={() => setSubTab("bookmarks")}
              className={`min-h-[42px] rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer sm:min-h-0 ${
                subTab === "bookmarks"
                  ? "bg-white text-slate-900 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              즐겨찾기 모음 ({savedIds.length})
            </button>
            <button
              type="button"
              onClick={() => setSubTab("drive")}
              className={`inline-flex min-h-[42px] items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer sm:min-h-0 ${
                subTab === "drive"
                  ? "bg-white text-[#1D4ED8] shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <HardDrive className="h-3.5 w-3.5" />
              <span>Google Drive 동기화</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenQuickPractice}
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-[#1D4ED8] bg-white px-3.5 py-2 text-xs font-semibold text-[#1D4ED8] transition-colors hover:bg-[#EFF6FF] whitespace-nowrap cursor-pointer sm:min-h-0"
          >
            <Mic className="h-3.5 w-3.5" />
            <span>자유 문장 바로 녹음 교정</span>
          </button>
        </div>

        {subTab === "drive" ? (
          <GoogleDriveWorkspace
            savedIds={savedIds}
            masteredIds={masteredIds}
            feedbackHistory={feedbackHistory}
            onRestoreState={onRestoreState}
            onPracticeScript={onPracticeScript}
            onNotify={onNotify}
            onConnectionChange={setDriveAccountLabel}
          />
        ) : subTab === "history" ? (
          feedbackHistory.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white px-6 py-14 text-center">
              <p className="text-sm font-semibold text-slate-800">
                아직 저장된 녹음 교정 기록이 없습니다.
              </p>
              <p className="mt-1.5 text-xs text-slate-500">
                시뮬레이션이나 Q&A 라이브러리에서 녹음해 교정받으면 이곳에
                자동으로 쌓입니다.
              </p>
              <button
                type="button"
                onClick={onOpenQuickPractice}
                className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-[#1D4ED8] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E40AF] cursor-pointer"
              >
                <Mic className="h-3.5 w-3.5" />
                <span>첫 녹음 교정 시작하기</span>
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {feedbackHistory.map((record) => {
                const isExpanded = expandedId === record.id;
                const recLang = record.language || "en";
                return (
                  <article
                    key={record.id}
                    className="rounded-2xl border border-slate-200 bg-white p-5"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                          <span className="font-semibold text-[#1D4ED8]">
                            {record.domainLabelKo}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{record.contextTitle}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">
                            {formatDateTime(record.createdAt)}
                          </span>
                        </div>
                        <p className="text-sm text-slate-600">
                          내 발화:{" "}
                          <span className="text-slate-900">
                            “{record.transcript}”
                          </span>
                        </p>
                        <div className="text-[#047857]">
                          <MultilingualText
                            text={record.feedback.nativeMissionAlternative}
                            pronunciation={
                              record.feedback.nativeAlternativePronunciation
                            }
                            language={recLang}
                            className="font-editorial text-base font-medium text-[#047857]"
                          />
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <AudioListenButton
                          text={record.feedback.nativeMissionAlternative}
                          language={recLang}
                          label="추천 표현 듣기"
                          compact
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedId(isExpanded ? null : record.id)
                          }
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 whitespace-nowrap cursor-pointer"
                        >
                          {isExpanded ? (
                            <>
                              <ChevronUp className="h-3.5 w-3.5" />
                              <span>접기</span>
                            </>
                          ) : (
                            <>
                              <ChevronDown className="h-3.5 w-3.5" />
                              <span>상세 교정</span>
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => onRemoveFeedback(record.id)}
                          className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-[#DC2626] cursor-pointer"
                          aria-label="기록 삭제"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>

                    {isExpanded && (
                      <div className="mt-5 border-t border-slate-200 pt-5">
                        <CoachingFeedbackPanel
                          transcript={record.transcript}
                          feedback={record.feedback}
                          language={recLang}
                        />
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )
        ) : savedQAs.length === 0 && savedPhrases.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white px-6 py-14 text-center">
            <p className="text-sm font-semibold text-slate-800">
              저장해 둔 Q&A나 사역 문장이 아직 없습니다.
            </p>
            <p className="mt-1.5 text-xs text-slate-500">
              현장에서 꼭 쓰고 싶은 문장에 즐겨찾기를 눌러 나만의 다국어 선교
              수첩을 만들어 보세요.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {savedQAs.map((qa) => {
              const itemLang = qa.language || "en";
              const itemLangMeta = getLanguageMeta(itemLang);
              return (
                <article
                  key={qa.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <span className="font-semibold text-[#1D4ED8]">
                          {itemLangMeta.labelKo} · Q&A · {qa.categoryLabelKo}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{qa.scriptureRef}</span>
                      </div>
                      <MultilingualText
                        text={qa.questionEn}
                        pronunciation={qa.questionPronunciation}
                        language={itemLang}
                        className="font-editorial text-lg font-semibold text-slate-900"
                      />
                      <p className="text-xs text-slate-500">{qa.questionKo}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onToggleSaved(qa.id)}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 cursor-pointer"
                    >
                      <Bookmark className="h-3.5 w-3.5 fill-[#1D4ED8] text-[#1D4ED8]" />
                      <span>해제</span>
                    </button>
                  </div>
                  <div className="mt-3">
                    <MultilingualText
                      text={qa.fullNaturalResponseEn}
                      pronunciation={qa.fullNaturalResponsePronunciation}
                      language={itemLang}
                      className="text-sm leading-relaxed text-slate-800"
                    />
                  </div>
                  <div className="mt-3">
                    <AudioListenButton
                      text={qa.fullNaturalResponseEn}
                      language={itemLang}
                      label="모범 답변 듣기"
                      showSlowOption
                      compact
                    />
                  </div>
                </article>
              );
            })}

            {savedPhrases.map((phrase) => {
              const itemLang = phrase.language || "en";
              const itemLangMeta = getLanguageMeta(itemLang);
              return (
                <article
                  key={phrase.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <span className="font-semibold text-[#1D4ED8]">
                          {itemLangMeta.labelKo} ·{" "}
                          {DOMAIN_META[phrase.domain].labelKo}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{LEVEL_META[phrase.level].labelKo}</span>
                      </div>
                      <h3 className="text-sm font-semibold text-slate-900">
                        {phrase.titleKo}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => onToggleSaved(phrase.id)}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 cursor-pointer"
                    >
                      <Bookmark className="h-3.5 w-3.5 fill-[#1D4ED8] text-[#1D4ED8]" />
                      <span>해제</span>
                    </button>
                  </div>
                  <div className="mt-2">
                    <MultilingualText
                      text={phrase.english}
                      pronunciation={phrase.pronunciation}
                      language={itemLang}
                      className="font-editorial text-base leading-relaxed text-slate-900"
                    />
                  </div>
                  <p className="mt-1 text-xs text-slate-600">{phrase.korean}</p>
                  <div className="mt-3">
                    <AudioListenButton
                      text={phrase.english}
                      language={itemLang}
                      label="원어민 듣기"
                      showSlowOption
                      compact
                    />
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
