import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Compass,
  Sparkles,
} from "lucide-react";
import { useVoiceSettings } from "../contexts/VoiceSettingsContext";
import { getLanguageMeta } from "../data/multilingualCurriculum";
import type { CoachingFeedback, StudyLanguage } from "../types";
import { AudioListenButton } from "./AudioListenButton";
import { MultilingualText } from "./MultilingualText";

interface CoachingFeedbackPanelProps {
  transcript: string;
  feedback: CoachingFeedback;
  language?: StudyLanguage;
  localAudioUrl?: string | null;
  compact?: boolean;
}

function getScoreMeta(score: number): {
  label: string;
  colorClass: string;
  barClass: string;
} {
  if (score >= 85) {
    return {
      label: "매우 자연스러움",
      colorClass: "text-[#047857]",
      barClass: "bg-[#047857]",
    };
  }
  if (score >= 70) {
    return {
      label: "좋음",
      colorClass: "text-[#1D4ED8]",
      barClass: "bg-[#1D4ED8]",
    };
  }
  return {
    label: "교정 권장",
    colorClass: "text-[#B45309]",
    barClass: "bg-[#B45309]",
  };
}

export function CoachingFeedbackPanel({
  transcript,
  feedback,
  language,
  localAudioUrl,
  compact = false,
}: CoachingFeedbackPanelProps) {
  const { language: globalLanguage } = useVoiceSettings();
  const activeLanguage = language || globalLanguage;
  const langMeta = getLanguageMeta(activeLanguage);

  const metrics = [
    { label: "자연스러움", value: feedback.naturalnessScore },
    { label: "전달력", value: feedback.clarityScore },
    { label: "따뜻한 어조", value: feedback.warmthScore },
    { label: "문법 정확도", value: feedback.grammarAccuracyScore },
  ];

  return (
    <div className="space-y-5">
      {/* Transcript & Overall Summary */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold text-slate-500">
            내 발화 인식 결과 ({langMeta.labelKo})
          </span>
          {localAudioUrl && (
            <audio
              controls
              src={localAudioUrl}
              className="h-8 max-w-[220px]"
              aria-label="내가 녹음한 음성 다시 듣기"
            />
          )}
        </div>
        <p className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm leading-relaxed text-slate-800">
          “{transcript}”
        </p>
        <p className="text-sm leading-relaxed text-slate-700">
          {feedback.overallSummaryKo}
        </p>
      </div>

      {/* 4-Axis Rubric Bars */}
      <div
        className={`grid gap-3 ${compact ? "grid-cols-2" : "grid-cols-2 sm:grid-cols-4"}`}
      >
        {metrics.map((metric) => {
          const meta = getScoreMeta(metric.value);
          return (
            <div
              key={metric.label}
              className="rounded-xl border border-slate-200 bg-white px-3.5 py-3"
            >
              <div className="flex items-baseline justify-between gap-1">
                <span className="text-xs text-slate-500">{metric.label}</span>
                <span
                  className={`font-mono text-sm font-semibold tabular-nums ${meta.colorClass}`}
                >
                  {metric.value}
                </span>
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${meta.barClass}`}
                  style={{
                    width: `${Math.max(6, Math.min(100, metric.value))}%`,
                  }}
                />
              </div>
              <div className={`mt-1.5 text-[11px] font-medium ${meta.colorClass}`}>
                {meta.label}
              </div>
            </div>
          );
        })}
      </div>

      {/* Corrected & Elevated Native Expression */}
      <div className="space-y-3 border-t border-slate-200 pt-4">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#047857]">
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>문법·표현 교정문</span>
            </div>
            <AudioListenButton
              text={feedback.correctedVersion}
              language={activeLanguage}
              label="교정문 듣기"
              compact
            />
          </div>
          <MultilingualText
            text={feedback.correctedVersion}
            pronunciation={feedback.correctedPronunciation}
            language={activeLanguage}
            className="font-editorial text-base leading-relaxed text-slate-900"
          />
        </div>

        <div className="space-y-2 rounded-xl border border-[#BFDBFE] bg-[#EFF6FF]/60 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>더 자연스러운 현지 선교 표현</span>
            </div>
            <AudioListenButton
              text={feedback.nativeMissionAlternative}
              language={activeLanguage}
              label="추천 표현 듣기"
              showSlowOption
              compact
            />
          </div>
          <MultilingualText
            text={feedback.nativeMissionAlternative}
            pronunciation={feedback.nativeAlternativePronunciation}
            language={activeLanguage}
            className="font-editorial text-base leading-relaxed text-slate-900"
          />
        </div>
      </div>

      {/* Specific Corrections List */}
      {feedback.corrections.length > 0 && (
        <div className="space-y-2.5 border-t border-slate-200 pt-4">
          <h4 className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
            <AlertCircle className="h-3.5 w-3.5 text-[#B45309]" />
            <span>세부 교정 포인트</span>
          </h4>
          <ul className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white">
            {feedback.corrections.map((item, idx) => (
              <li
                key={`${item.original}-${idx}`}
                className="space-y-1 px-4 py-3 text-sm"
              >
                <div className="flex flex-wrap items-center gap-2 font-medium">
                  <span className="text-slate-500 line-through">
                    {item.original}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                  <span className="text-[#047857]">{item.improved}</span>
                </div>
                <p className="text-xs leading-relaxed text-slate-600">
                  {item.reasonKo}
                </p>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Delivery & Cultural Nuance */}
      <div className="grid gap-4 border-t border-slate-200 pt-4 sm:grid-cols-2">
        {feedback.pronunciationAndDeliveryTipsKo.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-xs font-semibold text-slate-700">
              발음·억양 전달 팁
            </h4>
            <ul className="space-y-1.5 text-xs leading-relaxed text-slate-600">
              {feedback.pronunciationAndDeliveryTipsKo.map((tip, idx) => (
                <li key={idx} className="flex gap-2">
                  <span className="font-mono text-slate-400 tabular-nums">
                    0{idx + 1}.
                  </span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="space-y-2">
          <h4 className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
            <Compass className="h-3.5 w-3.5 text-[#1D4ED8]" />
            <span>{langMeta.labelKo}권 문화·뉘앙스 조언</span>
          </h4>
          <p className="text-xs leading-relaxed text-slate-600">
            {feedback.culturalNuanceKo}
          </p>
        </div>
      </div>
    </div>
  );
}
