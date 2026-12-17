import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { fetchAvailableTtsEngines } from "../services/api";
import type {
  AvailableTtsEngines,
  StudyLanguage,
  TtsEngine,
  TtsVoiceName,
  VoiceAccent,
  VoiceGender,
  VoicePreset,
} from "../types";

export const VOICE_PRESETS: VoicePreset[] = [
  {
    voiceName: "Kore",
    gender: "female",
    labelKo: "차분한 여성",
    toneKo: "따뜻하고 또렷한 어조",
  },
  {
    voiceName: "Zephyr",
    gender: "female",
    labelKo: "밝은 여성",
    toneKo: "친근한 일상 회화 톤",
  },
  {
    voiceName: "Charon",
    gender: "male",
    labelKo: "따뜻한 남성",
    toneKo: "안정감 있는 목회·설교 톤",
  },
  {
    voiceName: "Fenrir",
    gender: "male",
    labelKo: "또렷한 남성",
    toneKo: "자신감 있고 명확한 전달력",
  },
  {
    voiceName: "Puck",
    gender: "male",
    labelKo: "친근한 남성",
    toneKo: "편안하고 자연스러운 대화 톤",
  },
];

const STORAGE_KEY = "gracevoice_voice_prefs_v2";

interface StoredVoicePrefs {
  language: StudyLanguage;
  showPronunciation: boolean;
  ttsEngine: TtsEngine;
  gender: VoiceGender;
  voiceName: TtsVoiceName;
  accent: VoiceAccent;
  lastFemaleVoice: TtsVoiceName;
  lastMaleVoice: TtsVoiceName;
}

const DEFAULT_PREFS: StoredVoicePrefs = {
  language: "en",
  showPronunciation: true,
  ttsEngine: "auto",
  gender: "female",
  voiceName: "Kore",
  accent: "us",
  lastFemaleVoice: "Kore",
  lastMaleVoice: "Charon",
};

const VALID_VOICES = new Set<TtsVoiceName>([
  "Kore",
  "Zephyr",
  "Charon",
  "Fenrir",
  "Puck",
]);

const VALID_LANGUAGES = new Set<StudyLanguage>(["en", "zh", "th", "ja"]);
const VALID_ENGINES = new Set<TtsEngine>([
  "auto",
  "gemini",
  "google_cloud",
  "elevenlabs",
]);

function loadVoicePrefs(): StoredVoicePrefs {
  try {
    const raw =
      window.localStorage.getItem(STORAGE_KEY) ||
      window.localStorage.getItem("gracevoice_voice_prefs_v1");
    if (!raw) return DEFAULT_PREFS;
    const parsed = JSON.parse(raw) as Partial<StoredVoicePrefs>;
    const language: StudyLanguage =
      parsed.language && VALID_LANGUAGES.has(parsed.language)
        ? parsed.language
        : "en";
    const showPronunciation =
      typeof parsed.showPronunciation === "boolean"
        ? parsed.showPronunciation
        : true;
    const ttsEngine: TtsEngine =
      parsed.ttsEngine && VALID_ENGINES.has(parsed.ttsEngine)
        ? parsed.ttsEngine
        : "auto";
    const gender: VoiceGender = parsed.gender === "male" ? "male" : "female";
    const accent: VoiceAccent = parsed.accent === "uk" ? "uk" : "us";
    const lastFemaleVoice: TtsVoiceName =
      parsed.lastFemaleVoice &&
      (parsed.lastFemaleVoice === "Kore" || parsed.lastFemaleVoice === "Zephyr")
        ? parsed.lastFemaleVoice
        : "Kore";
    const lastMaleVoice: TtsVoiceName =
      parsed.lastMaleVoice &&
      (parsed.lastMaleVoice === "Charon" ||
        parsed.lastMaleVoice === "Fenrir" ||
        parsed.lastMaleVoice === "Puck")
        ? parsed.lastMaleVoice
        : "Charon";
    const voiceName: TtsVoiceName =
      parsed.voiceName && VALID_VOICES.has(parsed.voiceName)
        ? parsed.voiceName
        : gender === "male"
          ? lastMaleVoice
          : lastFemaleVoice;

    return {
      language,
      showPronunciation,
      ttsEngine,
      gender,
      voiceName,
      accent,
      lastFemaleVoice,
      lastMaleVoice,
    };
  } catch {
    return DEFAULT_PREFS;
  }
}

// Single-active-audio registry so smartphone playback never overlaps
let activeAudioCleanup: (() => void) | null = null;

export function claimActiveAudio(stopCurrent: () => void): void {
  if (activeAudioCleanup && activeAudioCleanup !== stopCurrent) {
    activeAudioCleanup();
  }
  activeAudioCleanup = stopCurrent;
}

export function releaseActiveAudio(stopCurrent: () => void): void {
  if (activeAudioCleanup === stopCurrent) {
    activeAudioCleanup = null;
  }
}

interface VoiceSettingsContextValue {
  language: StudyLanguage;
  showPronunciation: boolean;
  ttsEngine: TtsEngine;
  availableEngines: AvailableTtsEngines;
  gender: VoiceGender;
  voiceName: TtsVoiceName;
  accent: VoiceAccent;
  activePreset: VoicePreset;
  setLanguage: (language: StudyLanguage) => void;
  setShowPronunciation: (show: boolean) => void;
  toggleShowPronunciation: () => void;
  setTtsEngine: (engine: TtsEngine) => void;
  setGender: (gender: VoiceGender) => void;
  setVoiceName: (voiceName: TtsVoiceName) => void;
  setAccent: (accent: VoiceAccent) => void;
}

const VoiceSettingsContext = createContext<VoiceSettingsContextValue | null>(
  null
);

export function VoiceSettingsProvider({ children }: { children: ReactNode }) {
  const [prefs, setPrefs] = useState<StoredVoicePrefs>(() => loadVoicePrefs());
  const [availableEngines, setAvailableEngines] = useState<AvailableTtsEngines>(
    {
      gemini: true,
      google_cloud: false,
      elevenlabs: false,
    }
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // Ignore storage quota errors
    }
  }, [prefs]);

  useEffect(() => {
    let active = true;
    void fetchAvailableTtsEngines().then((engines) => {
      if (active) setAvailableEngines(engines);
    });
    return () => {
      active = false;
    };
  }, []);

  const setLanguage = useCallback((nextLanguage: StudyLanguage) => {
    setPrefs((prev) => ({ ...prev, language: nextLanguage }));
  }, []);

  const setShowPronunciation = useCallback((show: boolean) => {
    setPrefs((prev) => ({ ...prev, showPronunciation: show }));
  }, []);

  const toggleShowPronunciation = useCallback(() => {
    setPrefs((prev) => ({
      ...prev,
      showPronunciation: !prev.showPronunciation,
    }));
  }, []);

  const setTtsEngine = useCallback((nextEngine: TtsEngine) => {
    setPrefs((prev) => ({ ...prev, ttsEngine: nextEngine }));
  }, []);

  const setGender = useCallback((nextGender: VoiceGender) => {
    setPrefs((prev) => ({
      ...prev,
      gender: nextGender,
      voiceName:
        nextGender === "male" ? prev.lastMaleVoice : prev.lastFemaleVoice,
    }));
  }, []);

  const setVoiceName = useCallback((nextVoice: TtsVoiceName) => {
    const preset = VOICE_PRESETS.find((p) => p.voiceName === nextVoice);
    if (!preset) return;
    setPrefs((prev) => ({
      ...prev,
      gender: preset.gender,
      voiceName: nextVoice,
      lastFemaleVoice:
        preset.gender === "female" ? nextVoice : prev.lastFemaleVoice,
      lastMaleVoice: preset.gender === "male" ? nextVoice : prev.lastMaleVoice,
    }));
  }, []);

  const setAccent = useCallback((nextAccent: VoiceAccent) => {
    setPrefs((prev) => ({
      ...prev,
      accent: nextAccent,
    }));
  }, []);

  const activePreset = useMemo(
    () =>
      VOICE_PRESETS.find((p) => p.voiceName === prefs.voiceName) ||
      VOICE_PRESETS[0],
    [prefs.voiceName]
  );

  const value = useMemo(
    () => ({
      language: prefs.language,
      showPronunciation: prefs.showPronunciation,
      ttsEngine: prefs.ttsEngine,
      availableEngines,
      gender: prefs.gender,
      voiceName: prefs.voiceName,
      accent: prefs.accent,
      activePreset,
      setLanguage,
      setShowPronunciation,
      toggleShowPronunciation,
      setTtsEngine,
      setGender,
      setVoiceName,
      setAccent,
    }),
    [
      prefs.language,
      prefs.showPronunciation,
      prefs.ttsEngine,
      availableEngines,
      prefs.gender,
      prefs.voiceName,
      prefs.accent,
      activePreset,
      setLanguage,
      setShowPronunciation,
      toggleShowPronunciation,
      setTtsEngine,
      setGender,
      setVoiceName,
      setAccent,
    ]
  );

  return (
    <VoiceSettingsContext.Provider value={value}>
      {children}
    </VoiceSettingsContext.Provider>
  );
}

export function useVoiceSettings(): VoiceSettingsContextValue {
  const ctx = useContext(VoiceSettingsContext);
  if (!ctx) {
    throw new Error(
      "useVoiceSettings must be used inside a VoiceSettingsProvider"
    );
  }
  return ctx;
}
