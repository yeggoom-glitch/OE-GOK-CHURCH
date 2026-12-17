import { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  Bookmark,
  CheckCircle2,
  Mic,
  Search,
} from "lucide-react";
import { useVoiceSettings } from "../contexts/VoiceSettingsContext";
import { LEVEL_META, QA_CATEGORY_META } from "../data/curriculum";
import {
  getLanguageMeta,
  getQAByLanguage,
} from "../data/multilingualCurriculum";
import type { RecordedAudioResult } from "../hooks/useVoiceRecorder";
import { requestSpeechCoach } from "../services/api";
import type {
  CoachingFeedback,
  QACategory,
  RoleLevel,
  SavedFeedbackRecord,
} from "../types";
import { AudioListenButton } from "./AudioListenButton";
import { CoachingFeedbackPanel } from "./CoachingFeedbackPanel";
import { MultilingualText } from "./MultilingualText";
import { VoiceInputBar } from "./VoiceInputBar";

interface QALibraryWorkspaceProps {
  savedIds: string[];
  masteredIds: string[];
  onToggleSaved: (id: string) => void;
  onToggleMastered: (id: string) => void;
  onSaveFeedback: (
    record: Omit<SavedFeedbackRecord, "id" | "createdAt">
  ) => void;
  onNotify: (msg: string) => void;
}

export function QALibraryWorkspace({
  savedIds,
  masteredIds,
  onToggleSaved,
  onToggleMastered,
  onSaveFeedback,
  onNotify,
}: QALibraryWorkspaceProps) {
  const { language } = useVoiceSettings();
  const langMeta = getLanguageMeta(language);
  const qaLibrary = useMemo(() => getQAByLanguage(language), [language]);

  const [categoryFilter, setCategoryFilter] = useState<"all" | QACategory>(
    "all"
  );
  const [levelFilter, setLevelFilter] = useState<"all" | RoleLevel>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string>(qaLibrary[0].id);
  const detailPanelRef = useRef<HTMLDivElement | null>(null);

  const [isCoaching, setIsCoaching] = useState(false);
  const [coachError, setCoachError] = useState<string | null>(null);
  const [qaFeedbackMap, setQaFeedbackMap] = useState<
    Record<
      string,
      {
        transcript: string;
        feedback: CoachingFeedback;
        localAudioUrl?: string | null;
      }
    >
  >({});

  // Reset selected item when switching active language
  useEffect(() => {
    setSelectedId(qaLibrary[0].id);
    setCategoryFilter("all");
    setLevelFilter("all");
    setSearchQuery("");
    setCoachError(null);
  }, [qaLibrary]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return qaLibrary.filter((item) => {
      if (categoryFilter !== "all" && item.category !== categoryFilter)
        return false;
      if (levelFilter !== "all" && item.level !== levelFilter) return false;
      if (!q) return true;
      return (
        item.questionEn.toLowerCase().includes(q) ||
        (item.questionPronunciation || "").toLowerCase().includes(q) ||
        item.questionKo.toLowerCase().includes(q) ||
        item.fullNaturalResponseEn.toLowerCase().includes(q) ||
        item.situationKo.toLowerCase().includes(q)
      );
    });
  }, [qaLibrary, categoryFilter, levelFilter, searchQuery]);

  const activeItem =
    filteredItems.find((item) => item.id === selectedId) ||
    filteredItems[0] ||
    qaLibrary[0];

  const activeCoachResult = qaFeedbackMap[activeItem.id] || null;

  const runCoach = async (payload: {
    audioBase64?: string;
    mimeType?: string;
    textInput?: string;
    localAudioUrl?: string;
  }) => {
    setIsCoaching(true);
    setCoachError(null);
    try {
      const res = await requestSpeechCoach({
        audioBase64: payload.audioBase64,
        mimeType: payload.mimeType,
        textInput: payload.textInput,
        targetEnglish: activeItem.fullNaturalResponseEn,
        targetKorean: activeItem.questionKo,
        contextLabel: `Local question: "${activeItem.questionEn}" (${activeItem.situationKo})`,
        domain: `Gospel Q&A — ${activeItem.categoryLabelKo}`,
        language,
      });

      setQaFeedbackMap((prev) => ({
        ...prev,
        [activeItem.id]: {
          transcript: res.transcript,
          feedback: res.feedback,
          localAudioUrl: payload.localAudioUrl || null,
        },
      }));

      onSaveFeedback({
        language,
        sourceType: "qa",
        contextTitle: activeItem.questionKo,
        domainLabelKo: `${langMeta.labelKo} · Q&A · ${activeItem.categoryLabelKo}`,
        transcript: res.transcript,
        feedback: res.feedback,
      });
      onNotify("발화 교정 결과가 교정 노트에 저장되었습니다.");
    } catch (err) {
      setCoachError(
        err instanceof Error ? err.message : "음성 교정 분석에 실패했습니다."
      );
    } finally {
      setIsCoaching(false);
    }
  };

  const handleAudioSubmit = async (rec: RecordedAudioResult) => {
    await runCoach({
      audioBase64: rec.audioBase64,
      mimeType: rec.mimeType,
      localAudioUrl: rec.localUrl,
    });
  };

  const handleTextSubmit = async (text: string) => {
    await runCoach({ textInput: text });
  };

  return (
    <div className="space-y-6">
      {/* Header & Filters */}
      <section className="space-y-4">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-[#1D4ED8]">
              상황별 {langMeta.labelKo} 복음 Q&A 라이브러리 · 3단계 공감-복음-초대
              화법
            </p>
            <h1 className="font-editorial text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
              복음을 전할 때 자주 만나는 질문과 자연스러운 {langMeta.labelKo} 답변
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-slate-600">
              {langMeta.labelKo}권 현장에서 실제로 자주 받는 신앙 질문을
              정리했습니다. 원어민 음성과 발음 표기로 흐름을 익힌 뒤 직접 녹음해
              교정받아 보세요.
            </p>
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="질문·키워드 검색 (예: 고통, 은혜, 기도)"
              className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-white py-2.5 pr-3.5 pl-10 text-base text-slate-900 placeholder:text-slate-400 focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15 sm:min-h-0 sm:text-sm"
            />
          </div>
        </div>

        {/* Category & Level Controls */}
        <div className="flex flex-col gap-2.5 border-y border-slate-200 py-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-3">
          <div className="flex items-center gap-1 overflow-x-auto rounded-xl bg-slate-100 p-1 no-scrollbar sm:flex-wrap">
            <button
              type="button"
              onClick={() => setCategoryFilter("all")}
              className={`min-h-[40px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer sm:min-h-0 ${
                categoryFilter === "all"
                  ? "bg-white text-slate-900 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              전체 질문 ({qaLibrary.length})
            </button>
            {(Object.keys(QA_CATEGORY_META) as QACategory[]).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`min-h-[40px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer sm:min-h-0 ${
                  categoryFilter === cat
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {QA_CATEGORY_META[cat].labelKo}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1 overflow-x-auto rounded-xl bg-slate-100 p-1 no-scrollbar">
            <button
              type="button"
              onClick={() => setLevelFilter("all")}
              className={`min-h-[40px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer sm:min-h-0 sm:px-2.5 ${
                levelFilter === "all"
                  ? "bg-white text-slate-900 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              모든 수준
            </button>
            {(Object.keys(LEVEL_META) as RoleLevel[]).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setLevelFilter(lvl)}
                className={`min-h-[40px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer sm:min-h-0 sm:px-2.5 ${
                  levelFilter === lvl
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {LEVEL_META[lvl].labelKo.split(" · ")[1]}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Master-Detail Split */}
      {filteredItems.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white px-6 py-14 text-center">
          <p className="text-sm font-semibold text-slate-800">
            검색 조건에 맞는 Q&A 항목이 없습니다.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategoryFilter("all");
              setLevelFilter("all");
              setSearchQuery("");
            }}
            className="mt-3 text-xs font-semibold text-[#1D4ED8] hover:underline cursor-pointer"
          >
            필터 초기화하기
          </button>
        </div>
      ) : (
        <section className="grid items-start gap-6 lg:grid-cols-12">
          {/* Left Question List */}
          <div className="divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white lg:col-span-5">
            {filteredItems.map((item) => {
              const selected = item.id === activeItem.id;
              const isSaved = savedIds.includes(item.id);
              const isMastered = masteredIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(item.id);
                    setCoachError(null);
                    if (window.innerWidth < 1024) {
                      window.setTimeout(() => {
                        detailPanelRef.current?.scrollIntoView({
                          behavior: "smooth",
                          block: "start",
                        });
                      }, 40);
                    }
                  }}
                  className={`block w-full p-4 text-left transition-colors cursor-pointer ${
                    selected
                      ? "bg-[#EFF6FF]/70"
                      : "bg-white hover:bg-slate-50"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <div className="flex items-center gap-1.5 truncate">
                      <span
                        className={selected ? "font-semibold text-[#1D4ED8]" : ""}
                      >
                        {item.categoryLabelKo}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{item.levelLabelKo}</span>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      {isMastered && (
                        <CheckCircle2
                          className="h-3.5 w-3.5 text-[#047857]"
                          aria-label="학습 완료"
                        />
                      )}
                      {isSaved && (
                        <Bookmark
                          className="h-3.5 w-3.5 fill-[#1D4ED8] text-[#1D4ED8]"
                          aria-label="즐겨찾기됨"
                        />
                      )}
                    </div>
                  </div>
                  <div className="mt-1.5">
                    <MultilingualText
                      text={item.questionEn}
                      pronunciation={item.questionPronunciation}
                      language={language}
                      className="font-editorial text-[15px] font-medium leading-snug text-slate-900"
                    />
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {item.questionKo}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right Detailed Q&A Study + Voice Correction Panel */}
          <div
            ref={detailPanelRef}
            className="scroll-mt-16 space-y-6 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 lg:col-span-7"
          >
            {/* Question Header */}
            <div className="space-y-3 border-b border-slate-200 pb-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="font-semibold text-[#1D4ED8]">
                    {activeItem.categoryLabelKo}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeItem.levelLabelKo}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeItem.scriptureRef}</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onToggleSaved(activeItem.id)}
                    className={`inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer sm:min-h-0 ${
                      savedIds.includes(activeItem.id)
                        ? "border-[#1D4ED8] bg-[#EFF6FF] text-[#1D4ED8]"
                        : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    <Bookmark
                      className={`h-3.5 w-3.5 ${
                        savedIds.includes(activeItem.id) ? "fill-current" : ""
                      }`}
                    />
                    <span>
                      {savedIds.includes(activeItem.id) ? "저장됨" : "즐겨찾기"}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleMastered(activeItem.id)}
                    className={`inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer sm:min-h-0 ${
                      masteredIds.includes(activeItem.id)
                        ? "border-[#047857] bg-[#ECFDF5] text-[#047857]"
                        : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>
                      {masteredIds.includes(activeItem.id)
                        ? "학습 완료"
                        : "완료 체크"}
                    </span>
                  </button>
                </div>
              </div>

              <h2 className="font-editorial text-xl font-semibold leading-snug text-slate-900 sm:text-2xl">
                <MultilingualText
                  text={activeItem.questionEn}
                  pronunciation={activeItem.questionPronunciation}
                  language={language}
                />
              </h2>
              <p className="text-sm font-medium text-slate-700">
                {activeItem.questionKo}
              </p>
              <p className="text-xs leading-relaxed text-slate-500">
                {activeItem.situationKo}
              </p>

              <div className="pt-1">
                <AudioListenButton
                  text={activeItem.questionEn}
                  language={language}
                  label="현지인 질문 듣기"
                  compact
                />
              </div>
            </div>

            {/* 3-Step Conversational Response Framework */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-sm font-semibold text-slate-900">
                  자연스러운 3단계 {langMeta.labelKo} 응답 흐름
                </h3>
                <AudioListenButton
                  text={activeItem.fullNaturalResponseEn}
                  language={language}
                  label="전체 모범 답변 듣기"
                  showSlowOption
                />
              </div>

              <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-[#F8FAFC]/60">
                {(
                  [
                    activeItem.steps.empathize,
                    activeItem.steps.shareTruth,
                    activeItem.steps.inviteQuestion,
                  ] as const
                ).map((step, index) => (
                  <div key={index} className="space-y-2 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#1D4ED8]">
                        {step.labelKo}
                      </span>
                      <AudioListenButton
                        text={step.english}
                        language={language}
                        label="구간 듣기"
                        compact
                      />
                    </div>
                    <MultilingualText
                      text={step.english}
                      pronunciation={step.pronunciation}
                      language={language}
                      className="font-editorial text-[15px] leading-relaxed text-slate-900"
                    />
                    <p className="text-xs leading-relaxed text-slate-600">
                      {step.korean}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Cultural Nuance & Key Vocabulary */}
            <div className="grid gap-4 border-t border-slate-200 pt-5 sm:grid-cols-2">
              <div className="space-y-2">
                <h4 className="flex items-center gap-1.5 text-xs font-semibold text-[#B45309]">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  <span>피해야 할 직역·문화 뉘앙스 노트</span>
                </h4>
                <p className="text-xs leading-relaxed text-slate-600">
                  {activeItem.avoidLiteralNoteKo}
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-semibold text-slate-800">
                  핵심 자연 표현
                </h4>
                <ul className="space-y-2 text-xs">
                  {activeItem.keyExpressions.map((exp) => (
                    <li key={exp.phrase} className="flex flex-col">
                      <MultilingualText
                        text={exp.phrase}
                        pronunciation={exp.pronunciation}
                        language={language}
                        className="font-semibold text-slate-900"
                        pronunciationClassName="text-[11px]"
                      />
                      <span className="text-slate-500">{exp.meaningKo}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Integrated Voice Recording & AI Correction Section */}
            <div className="space-y-4 border-t border-slate-200 pt-5">
              <div className="space-y-1">
                <h3 className="flex items-center gap-1.5 text-sm font-semibold text-slate-900">
                  <Mic className="h-4 w-4 text-[#1D4ED8]" />
                  <span>
                    이 질문에 직접 {langMeta.labelKo}로 녹음하고 교정받기
                  </span>
                </h3>
                <p className="text-xs text-slate-500">
                  위의 3단계 답변을 따라 읽거나, 본인의 표현으로 자유롭게 대답해
                  보세요.
                </p>
              </div>

              {coachError && (
                <div className="rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-3.5 py-2.5 text-xs text-[#B91C1C]">
                  {coachError}
                </div>
              )}

              <VoiceInputBar
                onSubmitAudio={handleAudioSubmit}
                onSubmitText={handleTextSubmit}
                isSubmitting={isCoaching}
                recordLabel="내 답변 녹음 및 교정"
                submitTextLabel="교정받기"
                placeholder={`이 질문에 대한 나만의 ${langMeta.labelKo} 답변을 입력해 교정받아 보세요...`}
              />

              {activeCoachResult && (
                <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
                  <CoachingFeedbackPanel
                    transcript={activeCoachResult.transcript}
                    feedback={activeCoachResult.feedback}
                    language={language}
                    localAudioUrl={activeCoachResult.localAudioUrl}
                  />
                </div>
              )}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
