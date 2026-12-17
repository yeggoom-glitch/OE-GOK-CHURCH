import type {
  AvailableTtsEngines,
  CoachingFeedback,
  SimulationHint,
  SimulationScenario,
  StudyLanguage,
  TtsEngine,
  VoiceAccent,
  VoiceGender,
} from "../types";
import { getCachedAudioBlob, setCachedAudioBlob } from "./offlineAudioCache";

const memoryBlobUrlCache = new Map<string, { url: string; engineUsed: string }>();

function base64ToBlob(base64: string, mimeType: string): Blob {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new Blob([bytes], { type: mimeType });
}

export function stripRubyMarkupClient(text: string): string {
  return text.replace(/\[[^\]\r\n]+\]/g, "").trim();
}

export async function fetchAvailableTtsEngines(): Promise<AvailableTtsEngines> {
  try {
    const res = await fetch("/api/tts/engines");
    if (!res.ok) {
      return { gemini: true, google_cloud: false, elevenlabs: false };
    }
    const data = (await res.json()) as Partial<AvailableTtsEngines>;
    return {
      gemini: data.gemini !== false,
      google_cloud: Boolean(data.google_cloud),
      elevenlabs: Boolean(data.elevenlabs),
    };
  } catch {
    return { gemini: true, google_cloud: false, elevenlabs: false };
  }
}

export interface FetchTtsParams {
  text: string;
  language: StudyLanguage;
  gender: VoiceGender;
  voiceName: string;
  accent?: VoiceAccent;
  engine?: TtsEngine;
  style?: string;
}

export interface FetchTtsResult {
  url: string;
  engineUsed: string;
  fromCache: boolean;
}

export async function fetchTtsAudioUrl(
  params: FetchTtsParams
): Promise<FetchTtsResult> {
  const cleanText = stripRubyMarkupClient(params.text);
  const accent = params.accent ?? "us";
  const engine = params.engine ?? "auto";
  const cacheKey = `${engine}::${params.language}::${params.gender}::${params.voiceName}::${accent}::${params.style || ""}::${cleanText}`;

  // Tier 1: In-memory object URL cache
  const memCached = memoryBlobUrlCache.get(cacheKey);
  if (memCached) {
    return {
      url: memCached.url,
      engineUsed: memCached.engineUsed,
      fromCache: true,
    };
  }

  // Tier 2: Persistent IndexedDB offline audio cache
  const idbCached = await getCachedAudioBlob(cacheKey);
  if (idbCached) {
    const url = URL.createObjectURL(idbCached.blob);
    memoryBlobUrlCache.set(cacheKey, {
      url,
      engineUsed: idbCached.engineUsed,
    });
    return {
      url,
      engineUsed: idbCached.engineUsed,
      fromCache: true,
    };
  }

  // If offline and not in cache, immediately throw so caller triggers device offline TTS
  if (typeof navigator !== "undefined" && !navigator.onLine) {
    throw new Error("OFFLINE_CACHE_MISS");
  }

  // Tier 3: Fetch from Neural TTS server endpoint
  const res = await fetch("/api/tts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      text: cleanText,
      language: params.language,
      gender: params.gender,
      voiceName: params.voiceName,
      accent,
      engine,
      style: params.style,
    }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || "음성을 불러오는 중 문제가 발생했습니다.");
  }

  if (!data.audioBase64) {
    throw new Error("음성 데이터가 비어 있습니다.");
  }

  const mimeType = data.mimeType || "audio/wav";
  const engineUsed = data.engineUsed || "gemini";
  const blob = base64ToBlob(data.audioBase64, mimeType);
  const url = URL.createObjectURL(blob);

  memoryBlobUrlCache.set(cacheKey, { url, engineUsed });
  void setCachedAudioBlob(cacheKey, blob, engineUsed);

  return {
    url,
    engineUsed,
    fromCache: false,
  };
}

export interface SpeechCoachRequest {
  audioBase64?: string;
  mimeType?: string;
  textInput?: string;
  targetEnglish?: string;
  targetKorean?: string;
  contextLabel?: string;
  domain?: string;
  language?: StudyLanguage;
}

export interface SpeechCoachResponse {
  transcript: string;
  feedback: CoachingFeedback;
}

export async function requestSpeechCoach(
  payload: SpeechCoachRequest
): Promise<SpeechCoachResponse> {
  if (typeof navigator !== "undefined" && !navigator.onLine) {
    throw new Error(
      "현재 오프라인 상태입니다. AI 발화 교정은 인터넷 연결 시 이용할 수 있습니다."
    );
  }

  const res = await fetch("/api/speech/coach", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || "발화 교정 분석에 실패했습니다.");
  }

  return data as SpeechCoachResponse;
}

export interface SimulationTurnRequest {
  scenario: Pick<
    SimulationScenario,
    "title" | "personaName" | "personaRole" | "personaBackground" | "missionGoal"
  > & { difficulty: string };
  history: Array<{ role: "partner" | "user"; text: string }>;
  audioBase64?: string;
  mimeType?: string;
  textInput?: string;
  language?: StudyLanguage;
}

export interface SimulationTurnResponse {
  userTranscript: string;
  partnerReplyEn: string;
  partnerReplyPronunciation?: string;
  partnerReplyKo: string;
  partnerMoodLabelKo: string;
  coaching: CoachingFeedback;
  nextHints: SimulationHint[];
}

export async function requestSimulationTurn(
  payload: SimulationTurnRequest
): Promise<SimulationTurnResponse> {
  if (typeof navigator !== "undefined" && !navigator.onLine) {
    throw new Error(
      "현재 오프라인 상태입니다. 실시간 AI 시뮬레이션 대화는 인터넷 연결 시 이용할 수 있습니다."
    );
  }

  const res = await fetch("/api/simulation/turn", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || "시뮬레이션 응답을 생성하지 못했습니다.");
  }

  return data as SimulationTurnResponse;
}
