import { useEffect, useMemo, useState } from "react";
import {
  Bookmark,
  CheckCircle2,
  Eye,
  Mic,
  Search,
  Volume2,
} from "lucide-react";
import { useVoiceSettings } from "../contexts/VoiceSettingsContext";
import { DOMAIN_META, EDITORIAL_IMAGES, LEVEL_META } from "../data/curriculum";
import {
  getLanguageMeta,
  getPhrasesByLanguage,
} from "../data/multilingualCurriculum";
import type { RecordedAudioResult } from "../hooks/useVoiceRecorder";
import { requestSpeechCoach } from "../services/api";
import type {
  CoachingFeedback,
  MinistryDomain,
  MinistryPhrase,
  RoleLevel,
  SavedFeedbackRecord,
  StudyLanguage,
} from "../types";
import { AudioListenButton } from "./AudioListenButton";
import { CoachingFeedbackPanel } from "./CoachingFeedbackPanel";
import { MultilingualText } from "./MultilingualText";
import { VoiceInputBar } from "./VoiceInputBar";

interface DomainTrainingWorkspaceProps {
  savedIds: string[];
  masteredIds: string[];
  onToggleSaved: (id: string) => void;
  onToggleMastered: (id: string) => void;
  onSaveFeedback: (
    record: Omit<SavedFeedbackRecord, "id" | "createdAt">
  ) => void;
  onNotify: (msg: string) => void;
}

type StudyMode = "full" | "blank" | "blind";

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function renderMaskedPhrase(
  phrase: MinistryPhrase,
  language: StudyLanguage,
  langLabelKo: string,
  mode: StudyMode,
  isRevealed: boolean
) {
  if (mode === "full" || isRevealed) {
    return (
      <MultilingualText
        text={phrase.english}
        pronunciation={phrase.pronunciation}
        language={language}
        className="font-editorial text-lg leading-relaxed text-slate-900"
      />
    );
  }
  if (mode === "blind") {
    return (
      <p className="font-sans text-sm leading-relaxed text-slate-400">
        한국어 뜻과 현장 상황을 보고 {langLabelKo}로 먼저 떠올려 말해보세요.
        (아래 버튼으로 확인)
      </p>
    );
  }

  const escaped = escapeRegExp(phrase.blankWord);
  const regex =
    language === "en"
      ? new RegExp(`\\b(${escaped})\\b`, "i")
      : new RegExp(`(${escaped})`, "g");
  const parts = phrase.english.split(regex);

  return (
    <p className="font-editorial text-lg leading-relaxed text-slate-900">
      {parts.map((part, idx) =>
        part.toLowerCase() === phrase.blankWord.toLowerCase() ? (
          <span
            key={idx}
            className="mx-0.5 inline-block border-b-2 border-[#1D4ED8] px-3 font-mono text-sm font-semibold text-[#1D4ED8]"
          >
            _____
          </span>
        ) : (
          <span key={idx}>{part}</span>
        )
      )}
    </p>
  );
}

export function DomainTrainingWorkspace({
  savedIds,
  masteredIds,
  onToggleSaved,
  onToggleMastered,
  onSaveFeedback,
  onNotify,
}: DomainTrainingWorkspaceProps) {
  const { language } = useVoiceSettings();
  const langMeta = getLanguageMeta(language);
  const phrases = useMemo(() => getPhrasesByLanguage(language), [language]);

  const [activeDomain, setActiveDomain] =
    useState<MinistryDomain>("conversation");
  const [levelFilter, setLevelFilter] = useState<"all" | RoleLevel>("all");
  const [studyMode, setStudyMode] = useState<StudyMode>("full");
  const [searchQuery, setSearchQuery] = useState("");
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [openCoachId, setOpenCoachId] = useState<string | null>(null);
  const [loadingPhraseId, setLoadingPhraseId] = useState<string | null>(null);
  const [errorByPhrase, setErrorByPhrase] = useState<Record<string, string>>(
    {}
  );
  const [feedbackByPhrase, setFeedbackByPhrase] = useState<
    Record<
      string,
      {
        transcript: string;
        feedback: CoachingFeedback;
        localAudioUrl?: string | null;
      }
    >
  >({});
  const [bannerImgFailed, setBannerImgFailed] = useState(false);

  useEffect(() => {
    setOpenCoachId(null);
    setRevealedIds({});
    setLevelFilter("all");
    setSearchQuery("");
  }, [language]);

  const filteredPhrases = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return phrases.filter((p) => {
      if (p.domain !== activeDomain) return false;
      if (levelFilter !== "all" && p.level !== levelFilter) return false;
      if (!q) return true;
      return (
        p.titleKo.toLowerCase().includes(q) ||
        p.english.toLowerCase().includes(q) ||
        (p.pronunciation || "").toLowerCase().includes(q) ||
        p.korean.toLowerCase().includes(q) ||
        p.fieldContextKo.toLowerCase().includes(q)
      );
    });
  }, [phrases, activeDomain, levelFilter, searchQuery]);

  const domainTotal = phrases.filter((p) => p.domain === activeDomain).length;
  const domainMastered = phrases.filter(
    (p) => p.domain === activeDomain && masteredIds.includes(p.id)
  ).length;

  const domainImage =
    activeDomain === "preaching" || activeDomain === "prayer"
      ? EDITORIAL_IMAGES.sermonSanctuary
      : activeDomain === "bible_study"
        ? EDITORIAL_IMAGES.bibleStudy
        : EDITORIAL_IMAGES.campusCoffee;

  const runPhraseCoach = async (
    phrase: MinistryPhrase,
    payload: {
      audioBase64?: string;
      mimeType?: string;
      textInput?: string;
      localAudioUrl?: string;
    }
  ) => {
    setLoadingPhraseId(phrase.id);
    setErrorByPhrase((prev) => ({ ...prev, [phrase.id]: "" }));

    try {
      const res = await requestSpeechCoach({
        audioBase64: payload.audioBase64,
        mimeType: payload.mimeType,
        textInput: payload.textInput,
        targetEnglish: phrase.english,
        targetKorean: phrase.korean,
        contextLabel: `${phrase.titleKo} — ${phrase.fieldContextKo}`,
        domain: DOMAIN_META[phrase.domain].labelEn,
        language,
      });

      setFeedbackByPhrase((prev) => ({
        ...prev,
        [phrase.id]: {
          transcript: res.transcript,
          feedback: res.feedback,
          localAudioUrl: payload.localAudioUrl || null,
        },
      }));

      onSaveFeedback({
        language,
        sourceType: "training",
        contextTitle: phrase.titleKo,
        domainLabelKo: `${langMeta.labelKo} · ${DOMAIN_META[phrase.domain].labelKo}`,
        transcript: res.transcript,
        feedback: res.feedback,
      });
      onNotify("문장 연습 교정 결과가 노트에 저장되었습니다.");
    } catch (err) {
      setErrorByPhrase((prev) => ({
        ...prev,
        [phrase.id]:
          err instanceof Error
            ? err.message
            : "발화 분석 중 오류가 발생했습니다.",
      }));
    } finally {
      setLoadingPhraseId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header & 5-Domain Banner */}
      <section className="grid items-stretch overflow-hidden rounded-2xl border border-slate-200 bg-white lg:grid-cols-12">
        <div className="flex flex-col justify-between space-y-4 p-6 lg:col-span-8">
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-[#1D4ED8]">
              5대 선교 사역 영역 {langMeta.labelKo} 문장 훈련 · 대상별 맞춤
              커리큘럼
            </p>
            <h1 className="font-editorial text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
              {DOMAIN_META[activeDomain].labelKo} 핵심 {langMeta.labelKo} 표현
              훈련
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-slate-600">
              {DOMAIN_META[activeDomain].descriptionKo}
            </p>
          </div>

          {/* 5-Domain Segmented Tabs */}
          <div className="flex items-center gap-1 overflow-x-auto rounded-xl bg-slate-100 p-1 no-scrollbar sm:flex-wrap">
            {(Object.keys(DOMAIN_META) as MinistryDomain[]).map((domain) => {
              const active = domain === activeDomain;
              return (
                <button
                  key={domain}
                  type="button"
                  onClick={() => {
                    setActiveDomain(domain);
                    setOpenCoachId(null);
                  }}
                  className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer sm:min-h-0 ${
                    active
                      ? "bg-white text-slate-900 shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {DOMAIN_META[domain].labelKo}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
            <span>
              {langMeta.labelKo} 영역 완료 진도:{" "}
              <strong className="font-mono font-semibold text-slate-900 tabular-nums">
                {domainMastered} / {domainTotal}
              </strong>
            </span>
            <span aria-hidden="true">·</span>
            <span>원어민 신경망 음성 쉐도잉 및 오프라인 학습 지원</span>
          </div>
        </div>

        <div className="relative min-h-[180px] bg-slate-100 lg:col-span-4">
          {!bannerImgFailed ? (
            <img
              src={domainImage}
              alt={`${DOMAIN_META[activeDomain].labelKo} 선교 현장 학습 이미지`}
              referrerPolicy="no-referrer"
              onError={() => setBannerImgFailed(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-slate-100 text-xs text-slate-500">
              {DOMAIN_META[activeDomain].labelKo}
            </div>
          )}
        </div>
      </section>

      {/* Toolbar: Level Filter, Study Recall Mode, Search */}
      <section className="flex flex-col justify-between gap-3 border-b border-slate-200 pb-4 lg:flex-row lg:items-center">
        <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
          {/* Role/Level Filter */}
          <div className="flex items-center gap-1 overflow-x-auto rounded-xl bg-slate-100 p-1 no-scrollbar">
            <button
              type="button"
              onClick={() => setLevelFilter("all")}
              className={`min-h-[40px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer sm:min-h-0 ${
                levelFilter === "all"
                  ? "bg-white text-slate-900 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              전체 대상
            </button>
            {(Object.keys(LEVEL_META) as RoleLevel[]).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setLevelFilter(lvl)}
                className={`min-h-[40px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer sm:min-h-0 ${
                  levelFilter === lvl
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {LEVEL_META[lvl].labelKo}
              </button>
            ))}
          </div>

          {/* Active Recall Mode */}
          <div className="flex items-center gap-1 overflow-x-auto rounded-xl bg-slate-100 p-1 no-scrollbar">
            {(
              [
                { id: "full", label: "전체 보기" },
                { id: "blank", label: "핵심 빈칸" },
                { id: "blind", label: "원문 가리기" },
              ] as const
            ).map((mode) => (
              <button
                key={mode.id}
                type="button"
                onClick={() => {
                  setStudyMode(mode.id);
                  setRevealedIds({});
                }}
                className={`min-h-[40px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer sm:min-h-0 ${
                  studyMode === mode.id
                    ? "bg-white text-[#1D4ED8] shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {mode.label}
              </button>
            ))}
          </div>
        </div>

        <div className="relative w-full lg:w-64">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="표현 검색..."
            className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-white py-2 pr-3 pl-9 text-base text-slate-900 placeholder:text-slate-400 focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15 sm:min-h-0 sm:text-sm"
          />
        </div>
      </section>

      {/* Phrase Training Cards */}
      {filteredPhrases.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white px-6 py-12 text-center">
          <p className="text-sm font-semibold text-slate-800">
            해당 조건에 맞는 표현이 없습니다.
          </p>
          <button
            type="button"
            onClick={() => {
              setLevelFilter("all");
              setSearchQuery("");
            }}
            className="mt-2 text-xs font-semibold text-[#1D4ED8] hover:underline cursor-pointer"
          >
            전체 수준 보기
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredPhrases.map((phrase, idx) => {
            const isRevealed = Boolean(revealedIds[phrase.id]);
            const isCoachOpen = openCoachId === phrase.id;
            const isSaved = savedIds.includes(phrase.id);
            const isMastered = masteredIds.includes(phrase.id);
            const coachResult = feedbackByPhrase[phrase.id];
            const phraseError = errorByPhrase[phrase.id];

            return (
              <article
                key={phrase.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 transition-colors hover:border-slate-300"
              >
                {/* Metadata & Title */}
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-mono text-slate-400 tabular-nums">
                        0{idx + 1}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-[#1D4ED8]">
                        {LEVEL_META[phrase.level].labelKo}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{phrase.fieldContextKo}</span>
                      {phrase.scriptureRef && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{phrase.scriptureRef}</span>
                        </>
                      )}
                    </div>
                    <h3 className="text-base font-semibold text-slate-900">
                      {phrase.titleKo}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onToggleSaved(phrase.id)}
                      className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                        isSaved
                          ? "border-[#1D4ED8] bg-[#EFF6FF] text-[#1D4ED8]"
                          : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      <Bookmark
                        className={`h-3.5 w-3.5 ${isSaved ? "fill-current" : ""}`}
                      />
                      <span>{isSaved ? "저장됨" : "저장"}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleMastered(phrase.id)}
                      className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                        isMastered
                          ? "border-[#047857] bg-[#ECFDF5] text-[#047857]"
                          : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>{isMastered ? "완료됨" : "완료"}</span>
                    </button>
                  </div>
                </div>

                {/* Main Target Phrase & Korean */}
                <div className="mt-4 space-y-2.5">
                  <div>
                    {renderMaskedPhrase(
                      phrase,
                      language,
                      langMeta.labelKo,
                      studyMode,
                      isRevealed
                    )}
                  </div>
                  <p className="text-sm leading-relaxed text-slate-600">
                    {phrase.korean}
                  </p>

                  {studyMode !== "full" && (
                    <button
                      type="button"
                      onClick={() =>
                        setRevealedIds((prev) => ({
                          ...prev,
                          [phrase.id]: !prev[phrase.id],
                        }))
                      }
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8] hover:underline cursor-pointer"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>
                        {isRevealed ? "다시 가리기" : "정답 문장 확인하기"}
                      </span>
                    </button>
                  )}
                </div>

                {/* Phonetic Stress & Delivery Tip */}
                <div className="mt-4 flex items-start gap-2 border-t border-slate-100 pt-3.5 text-xs leading-relaxed text-slate-600">
                  <Volume2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
                  <span>
                    <strong className="font-semibold text-slate-700">
                      발음·억양 팁:
                    </strong>{" "}
                    {phrase.phoneticStressTipKo}
                  </span>
                </div>

                {/* Action Row */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-1">
                  <AudioListenButton
                    text={phrase.english}
                    language={language}
                    label="원어민 발음 듣기"
                    showSlowOption
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setOpenCoachId(isCoachOpen ? null : phrase.id)
                    }
                    className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer sm:min-h-0 ${
                      isCoachOpen
                        ? "bg-slate-900 text-white"
                        : "border border-[#1D4ED8] bg-white text-[#1D4ED8] hover:bg-[#EFF6FF]"
                    }`}
                  >
                    <Mic className="h-3.5 w-3.5" />
                    <span>
                      {isCoachOpen ? "녹음 교정 닫기" : "따라 말하고 녹음 교정"}
                    </span>
                  </button>
                </div>

                {/* Inline Voice Coach Drawer */}
                {isCoachOpen && (
                  <div className="mt-5 space-y-4 border-t border-slate-200 pt-5">
                    {phraseError && (
                      <div className="rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-3.5 py-2.5 text-xs text-[#B91C1C]">
                        {phraseError}
                      </div>
                    )}

                    <VoiceInputBar
                      onSubmitAudio={(rec: RecordedAudioResult) =>
                        runPhraseCoach(phrase, {
                          audioBase64: rec.audioBase64,
                          mimeType: rec.mimeType,
                          localAudioUrl: rec.localUrl,
                        })
                      }
                      onSubmitText={(txt) =>
                        runPhraseCoach(phrase, { textInput: txt })
                      }
                      isSubmitting={loadingPhraseId === phrase.id}
                      recordLabel="이 문장 따라 녹음하기"
                      submitTextLabel="문장 교정받기"
                      placeholder={`문장을 응용해서 ${langMeta.labelKo}로 직접 작성해 교정받아 보세요...`}
                    />

                    {coachResult && (
                      <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
                        <CoachingFeedbackPanel
                          transcript={coachResult.transcript}
                          feedback={coachResult.feedback}
                          language={language}
                          localAudioUrl={coachResult.localAudioUrl}
                        />
                      </div>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
