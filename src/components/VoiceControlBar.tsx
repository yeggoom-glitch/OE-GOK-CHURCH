import { useMemo, useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  Globe,
  Sparkles,
  Volume2,
} from "lucide-react";
import {
  useVoiceSettings,
  VOICE_PRESETS,
} from "../contexts/VoiceSettingsContext";
import {
  getLanguageMeta,
  LANGUAGE_OPTIONS,
} from "../data/multilingualCurriculum";
import type { TtsEngine } from "../types";
import { AudioListenButton } from "./AudioListenButton";

const ENGLISH_SAMPLES: Record<"us" | "uk", string> = {
  us: "I'm really glad we could talk today. Peace and grace be with you wherever your journey leads.",
  uk: "It's genuinely lovely to chat with you today. I'd be glad to pray for you whenever you'd like.",
};

const ENGINE_OPTIONS: Array<{
  id: TtsEngine;
  labelKo: string;
  requiresKey?: "google_cloud" | "elevenlabs";
}> = [
  { id: "auto", labelKo: "Gemini Neural (기본)" },
  {
    id: "google_cloud",
    labelKo: "Google Cloud Neural2",
    requiresKey: "google_cloud",
  },
  {
    id: "elevenlabs",
    labelKo: "ElevenLabs Multilingual",
    requiresKey: "elevenlabs",
  },
];

export function VoiceControlBar() {
  const {
    language,
    showPronunciation,
    ttsEngine,
    availableEngines,
    gender,
    voiceName,
    accent,
    activePreset,
    setLanguage,
    toggleShowPronunciation,
    setTtsEngine,
    setGender,
    setVoiceName,
    setAccent,
  } = useVoiceSettings();

  const [mobileExpanded, setMobileExpanded] = useState(false);

  const langMeta = useMemo(() => getLanguageMeta(language), [language]);

  const genderPresets = useMemo(
    () => VOICE_PRESETS.filter((preset) => preset.gender === gender),
    [gender]
  );

  const sampleText =
    language === "en" ? ENGLISH_SAMPLES[accent] : langMeta.sampleSentence;

  const activeEngineLabel =
    ttsEngine === "google_cloud" && availableEngines.google_cloud
      ? "Google Cloud Neural2"
      : ttsEngine === "elevenlabs" && availableEngines.elevenlabs
        ? "ElevenLabs"
        : "Gemini Neural";

  const accentLabelKo =
    language === "en"
      ? accent === "uk"
        ? "영국식 UK"
        : "미국식 US"
      : langMeta.nativeLabel;

  return (
    <section
      aria-label="학습 언어 및 원어민 음성 설정"
      className="mb-5 rounded-2xl border border-slate-200 bg-white px-3.5 py-3 sm:px-5"
    >
      {/* Row 1: Dedicated 4-Language Switcher + Pronunciation Guide Toggle (Always Visible) */}
      <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-2.5">
          <div className="hidden items-center gap-1.5 text-xs font-semibold text-slate-700 xl:inline-flex shrink-0">
            <Globe className="h-4 w-4 text-[#1D4ED8]" />
            <span>학습 언어</span>
          </div>

          <div
            className="grid grid-cols-4 gap-1 rounded-xl bg-slate-100 p-1 sm:inline-flex sm:grid-cols-none"
            role="group"
            aria-label="학습 언어 선택"
          >
            {LANGUAGE_OPTIONS.map((opt) => {
              const active = opt.code === language;
              return (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => setLanguage(opt.code)}
                  aria-pressed={active}
                  className={`min-h-[42px] sm:min-h-[36px] rounded-lg px-2 sm:px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1.5 ${
                    active
                      ? "bg-[#1D4ED8] text-white shadow-xs"
                      : "text-slate-600 hover:bg-white/70 hover:text-slate-900"
                  }`}
                >
                  <span>{opt.labelKo}</span>
                  <span
                    className={`text-[10px] font-medium ${
                      active ? "text-blue-100" : "text-slate-400"
                    }`}
                  >
                    {opt.nativeLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Pronunciation Guide Toggle + Mobile Voice Expand Trigger */}
        <div className="flex items-center justify-between gap-2 lg:justify-end">
          <button
            type="button"
            onClick={toggleShowPronunciation}
            aria-pressed={showPronunciation}
            className={`min-h-[40px] sm:min-h-[36px] inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              showPronunciation
                ? "border-blue-200 bg-blue-50 text-[#1D4ED8]"
                : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
            }`}
            title="병음·후리가나·태국어 발음 표기를 표시하거나 숨깁니다"
          >
            {showPronunciation ? (
              <Eye className="h-3.5 w-3.5 shrink-0" />
            ) : (
              <EyeOff className="h-3.5 w-3.5 shrink-0" />
            )}
            <span>
              {language === "zh"
                ? "병음"
                : language === "ja"
                  ? "후리가나"
                  : language === "th"
                    ? "태국어 발음"
                    : "발음 표기"}{" "}
              {showPronunciation ? "표시 중" : "숨김"}
            </span>
          </button>

          {/* Mobile Compact Voice Summary Toggle */}
          <button
            type="button"
            onClick={() => setMobileExpanded((v) => !v)}
            className="md:hidden min-h-[40px] inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 cursor-pointer"
            aria-expanded={mobileExpanded}
          >
            <Volume2 className="h-3.5 w-3.5 text-[#1D4ED8] shrink-0" />
            <span className="truncate max-w-[110px]">
              {activePreset.labelKo}
            </span>
            {mobileExpanded ? (
              <ChevronUp className="h-3.5 w-3.5 text-slate-500" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5 text-slate-500" />
            )}
          </button>
        </div>
      </div>

      {/* Row 2: Voice Gender, Speaker Preset, Accent (EN), Neural Engine, Sample Listen */}
      <div
        className={`${
          mobileExpanded ? "mt-3 flex border-t border-slate-100 pt-3" : "hidden"
        } flex-col gap-2.5 md:mt-3 md:flex md:flex-row md:flex-wrap md:items-center md:justify-between md:border-t md:border-slate-100 md:pt-3`}
      >
        <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-2.5">
          <div className="hidden items-center gap-1.5 text-xs font-semibold text-slate-600 md:inline-flex">
            <Volume2 className="h-3.5 w-3.5 text-[#1D4ED8]" />
            <span>원어민 음성</span>
          </div>

          {/* Gender Switcher */}
          <div
            className="grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1 sm:inline-flex sm:grid-cols-none"
            role="group"
            aria-label="음성 성별 선택"
          >
            <button
              type="button"
              onClick={() => setGender("female")}
              className={`min-h-[38px] rounded-lg px-3 py-1 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer sm:min-h-0 ${
                gender === "female"
                  ? "bg-white text-slate-900 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              여성 음성
            </button>
            <button
              type="button"
              onClick={() => setGender("male")}
              className={`min-h-[38px] rounded-lg px-3 py-1 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer sm:min-h-0 ${
                gender === "male"
                  ? "bg-white text-slate-900 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              남성 음성
            </button>
          </div>

          {/* Speaker Tone Preset Selector */}
          <div
            className="flex items-center gap-1 overflow-x-auto rounded-xl bg-slate-100 p-1 no-scrollbar"
            role="group"
            aria-label="화자 톤 선택"
          >
            {genderPresets.map((preset) => {
              const active = preset.voiceName === voiceName;
              return (
                <button
                  key={preset.voiceName}
                  type="button"
                  onClick={() => setVoiceName(preset.voiceName)}
                  title={preset.toneKo}
                  className={`min-h-[38px] rounded-lg px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer sm:min-h-0 ${
                    active
                      ? "bg-white font-semibold text-[#1D4ED8] shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {preset.labelKo}
                </button>
              );
            })}
          </div>

          {/* English Accent Switcher (US / UK) */}
          {language === "en" && (
            <div
              className="grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1 sm:inline-flex sm:grid-cols-none"
              role="group"
              aria-label="영어 억양 선택"
            >
              <button
                type="button"
                onClick={() => setAccent("us")}
                className={`min-h-[38px] rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer sm:min-h-0 ${
                  accent === "us"
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                미국식 (US)
              </button>
              <button
                type="button"
                onClick={() => setAccent("uk")}
                className={`min-h-[38px] rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer sm:min-h-0 ${
                  accent === "uk"
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                영국식 (UK)
              </button>
            </div>
          )}

          {/* Neural Voice Engine Selector */}
          <label className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs text-slate-700">
            <Sparkles className="h-3.5 w-3.5 text-[#1D4ED8] shrink-0" />
            <span className="sr-only">신경망 음성 엔진</span>
            <select
              value={ttsEngine}
              onChange={(e) => setTtsEngine(e.target.value as TtsEngine)}
              className="bg-transparent text-xs font-medium text-slate-800 focus:outline-none cursor-pointer"
              aria-label="신경망 음성 엔진 선택"
            >
              {ENGINE_OPTIONS.map((opt) => {
                const isConfigured =
                  !opt.requiresKey || availableEngines[opt.requiresKey];
                return (
                  <option key={opt.id} value={opt.id}>
                    {opt.labelKo}
                    {!isConfigured ? " (키 미연결→자동 전환)" : ""}
                  </option>
                );
              })}
            </select>
          </label>
        </div>

        {/* Sample Voice Test Button */}
        <div className="flex items-center justify-between gap-2 md:justify-end">
          <span className="text-[11px] text-slate-500 md:hidden">
            {accentLabelKo} · {activeEngineLabel}
          </span>
          <AudioListenButton
            text={sampleText}
            language={language}
            label={`${langMeta.labelKo} 샘플 듣기`}
            compact
          />
        </div>
      </div>
    </section>
  );
}
