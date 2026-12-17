import type { StudyLanguage, VoiceAccent, VoiceGender } from "../types";

export function isOfflineSpeechSupported(): boolean {
  return (
    typeof window !== "undefined" &&
    "speechSynthesis" in window &&
    typeof SpeechSynthesisUtterance !== "undefined"
  );
}

export function cancelOfflineSpeech(): void {
  if (!isOfflineSpeechSupported()) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // Ignore browser speech cancel errors
  }
}

function getBcp47Tag(language: StudyLanguage, accent: VoiceAccent): string {
  if (language === "zh") return "zh-CN";
  if (language === "th") return "th-TH";
  if (language === "ja") return "ja-JP";
  return accent === "uk" ? "en-GB" : "en-US";
}

const MALE_NAME_HINTS = [
  "male",
  "man",
  "david",
  "daniel",
  "alex",
  "arthur",
  "oliver",
  "james",
  "fred",
  "aaron",
  "yunxi",
  "yunjian",
  "kangkang",
  "otoya",
  "keita",
  "ichir",
  "niwat",
  "pattara",
  "narong",
];

const FEMALE_NAME_HINTS = [
  "female",
  "woman",
  "samantha",
  "victoria",
  "karen",
  "serena",
  "martha",
  "aria",
  "jenny",
  "xiaoxiao",
  "tingting",
  "ting-ting",
  "meijia",
  "kyoko",
  "o-ren",
  "nanami",
  "kanya",
  "premwadee",
  "achara",
];

function pickBestDeviceVoice(
  voices: SpeechSynthesisVoice[],
  language: StudyLanguage,
  accent: VoiceAccent,
  gender: VoiceGender
): SpeechSynthesisVoice | null {
  if (!voices.length) return null;

  const targetTag = getBcp47Tag(language, accent).toLowerCase();
  const langPrefix = targetTag.split("-")[0];

  const exactMatches = voices.filter((v) => v.lang.toLowerCase() === targetTag);
  const prefixMatches = voices.filter((v) =>
    v.lang.toLowerCase().startsWith(langPrefix)
  );
  const candidates = exactMatches.length > 0 ? exactMatches : prefixMatches;
  if (!candidates.length) return null;

  const preferredHints =
    gender === "male" ? MALE_NAME_HINTS : FEMALE_NAME_HINTS;

  const genderMatched = candidates.find((v) => {
    const lower = v.name.toLowerCase();
    return preferredHints.some((hint) => lower.includes(hint));
  });

  if (genderMatched) return genderMatched;

  // Fallback: prefer localService voices first so they work reliably offline
  const localVoice = candidates.find((v) => v.localService);
  return localVoice || candidates[0];
}

export function speakWithOfflineDeviceTts(params: {
  text: string;
  language: StudyLanguage;
  accent: VoiceAccent;
  gender: VoiceGender;
  rate?: number;
  onEnd?: () => void;
  onError?: (errMessage: string) => void;
}): () => void {
  if (!isOfflineSpeechSupported()) {
    params.onError?.("이 브라우저에서는 오프라인 기기 음성을 지원하지 않습니다.");
    return () => {};
  }

  cancelOfflineSpeech();

  const cleanText = params.text.replace(/\[[^\]\r\n]+\]/g, "").trim();
  const utterance = new SpeechSynthesisUtterance(cleanText);
  const bcp47 = getBcp47Tag(params.language, params.accent);
  utterance.lang = bcp47;
  utterance.rate = params.rate ?? 0.96;
  utterance.pitch = params.gender === "male" ? 0.92 : 1.03;

  const voices = window.speechSynthesis.getVoices();
  const chosenVoice = pickBestDeviceVoice(
    voices,
    params.language,
    params.accent,
    params.gender
  );
  if (chosenVoice) {
    utterance.voice = chosenVoice;
  }

  let finished = false;
  utterance.onend = () => {
    if (finished) return;
    finished = true;
    params.onEnd?.();
  };
  utterance.onerror = (ev) => {
    if (finished) return;
    finished = true;
    // Ignore intentional cancel events
    if (ev.error === "canceled" || ev.error === "interrupted") {
      params.onEnd?.();
      return;
    }
    params.onError?.("오프라인 기기 음성 재생 중 오류가 발생했습니다.");
  };

  window.speechSynthesis.speak(utterance);

  return () => {
    finished = true;
    cancelOfflineSpeech();
  };
}
