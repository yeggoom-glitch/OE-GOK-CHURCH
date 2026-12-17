import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { useVoiceSettings } from "../contexts/VoiceSettingsContext";
import { DOMAIN_META } from "../data/curriculum";
import { getLanguageMeta } from "../data/multilingualCurriculum";
import type { RecordedAudioResult } from "../hooks/useVoiceRecorder";
import { requestSpeechCoach } from "../services/api";
import type {
  CoachingFeedback,
  MinistryDomain,
  PracticeScriptContext,
  SavedFeedbackRecord,
} from "../types";
import { AudioListenButton } from "./AudioListenButton";
import { CoachingFeedbackPanel } from "./CoachingFeedbackPanel";
import { VoiceInputBar } from "./VoiceInputBar";

interface QuickPracticeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSaveFeedback: (
    record: Omit<SavedFeedbackRecord, "id" | "createdAt">
  ) => void;
  onNotify: (msg: string) => void;
  initialScriptContext?: PracticeScriptContext | null;
}

export function QuickPracticeModal({
  isOpen,
  onClose,
  onSaveFeedback,
  onNotify,
  initialScriptContext,
}: QuickPracticeModalProps) {
  const { language } = useVoiceSettings();
  const langMeta = getLanguageMeta(language);

  const [domain, setDomain] = useState<MinistryDomain>("evangelism");
  const [koreanIntent, setKoreanIntent] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    transcript: string;
    feedback: CoachingFeedback;
    localAudioUrl?: string | null;
  } | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setError(null);
    setResult(null);
    if (initialScriptContext) {
      setDomain(initialScriptContext.domain);
      setKoreanIntent(initialScriptContext.title);
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, initialScriptContext]);

  if (!isOpen) return null;

  const handleAnalyze = async (payload: {
    audioBase64?: string;
    mimeType?: string;
    textInput?: string;
    localAudioUrl?: string;
  }) => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await requestSpeechCoach({
        audioBase64: payload.audioBase64,
        mimeType: payload.mimeType,
        textInput: payload.textInput,
        targetEnglish: initialScriptContext?.scriptText || undefined,
        targetKorean: koreanIntent.trim() || undefined,
        contextLabel: initialScriptContext
          ? `Drive 스크립트 연습 (${DOMAIN_META[domain].labelKo} · ${initialScriptContext.title})`
          : `자유 스피킹 연습 (${DOMAIN_META[domain].labelKo})`,
        domain: DOMAIN_META[domain].labelEn,
        language,
      });

      setResult({
        transcript: res.transcript,
        feedback: res.feedback,
        localAudioUrl: payload.localAudioUrl || null,
      });

      onSaveFeedback({
        language,
        sourceType: "free_practice",
        contextTitle:
          koreanIntent.trim() || `${DOMAIN_META[domain].labelKo} 자유 발화 연습`,
        domainLabelKo: `${langMeta.labelKo} · ${DOMAIN_META[domain].labelKo}`,
        transcript: res.transcript,
        feedback: res.feedback,
      });
      onNotify("자유 발화 교정 결과가 교정 노트에 저장되었습니다.");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "음성 교정 중 오류가 발생했습니다."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/50 p-0 backdrop-blur-xs sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-practice-title"
    >
      <div className="max-h-[92dvh] w-full max-w-2xl overflow-y-auto rounded-t-3xl border border-slate-200 bg-white px-5 pt-3 pb-6 shadow-xl pb-safe sm:max-h-[90vh] sm:rounded-2xl sm:p-6">
        {/* Mobile Grab Handle */}
        <div
          className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-slate-300 sm:hidden"
          aria-hidden="true"
        />

        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
          <div className="space-y-1">
            <p className="text-xs font-medium text-[#1D4ED8]">
              즉석 스피킹 교정실 · {langMeta.labelKo} ({langMeta.nativeLabel}) 자유 연습
            </p>
            <h2
              id="quick-practice-title"
              className="font-editorial text-lg font-semibold text-slate-900 sm:text-xl"
            >
              직접 녹음하고 현지 {langMeta.labelKo} 선교 표현으로 교정받기
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 cursor-pointer sm:min-h-0 sm:min-w-0 sm:p-2"
            aria-label="창 닫기"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 space-y-5">
          {/* Domain Selection */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-slate-700">
              연습할 사역 영역 선택
            </label>
            <div className="flex items-center gap-1 overflow-x-auto rounded-xl bg-slate-100 p-1 no-scrollbar sm:flex-wrap">
              {(Object.keys(DOMAIN_META) as MinistryDomain[]).map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDomain(d)}
                  className={`min-h-[40px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer sm:min-h-0 sm:px-3 ${
                    domain === d
                      ? "bg-white text-slate-900 shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {DOMAIN_META[d].labelKo}
                </button>
              ))}
            </div>
          </div>

          {/* Optional Korean Intent */}
          <div className="space-y-1.5">
            <label
              htmlFor="korean-intent-input"
              className="block text-xs font-semibold text-slate-700"
            >
              전하고 싶은 내용 메모 (선택 사항)
            </label>
            <input
              id="korean-intent-input"
              type="text"
              value={koreanIntent}
              onChange={(e) => setKoreanIntent(e.target.value)}
              placeholder="예: 주일 설교 도입에서 은혜를 설명하고 싶어요 / 현지 이웃에게 기도 제안"
              className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15 sm:min-h-0 sm:text-sm"
            />
          </div>

          {/* Reference Script from Google Drive */}
          {initialScriptContext && (
            <div className="space-y-2.5 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-semibold text-[#1D4ED8]">
                  Google Drive 스크립트 참고 본문 · {initialScriptContext.title}
                </p>
                <AudioListenButton
                  text={initialScriptContext.scriptText.slice(0, 700)}
                  language={language}
                  label="스크립트 듣기"
                  showSlowOption
                  compact
                />
              </div>
              <p className="max-h-40 overflow-y-auto whitespace-pre-wrap text-sm leading-relaxed text-slate-800">
                {initialScriptContext.scriptText}
              </p>
            </div>
          )}

          {error && (
            <div className="rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-3.5 py-2.5 text-xs text-[#B91C1C]">
              {error}
            </div>
          )}

          {/* Voice / Text Input */}
          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
            <VoiceInputBar
              onSubmitAudio={(rec: RecordedAudioResult) =>
                handleAnalyze({
                  audioBase64: rec.audioBase64,
                  mimeType: rec.mimeType,
                  localAudioUrl: rec.localUrl,
                })
              }
              onSubmitText={(txt) => handleAnalyze({ textInput: txt })}
              isSubmitting={isLoading}
              recordLabel={`자유롭게 ${langMeta.labelKo} 녹음 시작`}
              submitTextLabel="교정 분석 받기"
              placeholder={`설교 한 문단, 기도문, 전도 멘트를 ${langMeta.labelKo}로 입력해 교정받아 보세요...`}
            />
          </div>

          {/* Result */}
          {result && (
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <CoachingFeedbackPanel
                transcript={result.transcript}
                feedback={result.feedback}
                language={language}
                localAudioUrl={result.localAudioUrl}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
