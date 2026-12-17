import "dotenv/config";
import express from "express";
import fs from "fs";
import http from "http";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type, ThinkingLevel } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

type StudyLanguage = "en" | "zh" | "th" | "ja";
type TtsEngine = "auto" | "gemini" | "google_cloud" | "elevenlabs";

const LANGUAGE_META: Record<
  StudyLanguage,
  {
    nameEn: string;
    nameKo: string;
    transcribeHint: string;
    pronunciationInstruction: string;
    culturalGuide: string;
  }
> = {
  en: {
    nameEn: "English",
    nameKo: "영어",
    transcribeHint:
      "Transcribe the spoken English accurately. Preserve exact words spoken by the learner, including minor grammar slips or hesitations, so a language coach can give accurate feedback. If the audio is silent or unintelligible, return an empty string.",
    pronunciationInstruction:
      "Leave correctedPronunciation and nativeAlternativePronunciation as empty strings for English.",
    culturalGuide:
      "Avoid awkward Konglish or overly literal Korean-Christian phrases (e.g., 'receive grace', 'do evangelism', 'believe Jesus' -> 'trust in Jesus'). Keep the tone warm, respectful, and non-pushy.",
  },
  zh: {
    nameEn: "Mandarin Chinese",
    nameKo: "중국어",
    transcribeHint:
      "Transcribe the spoken Mandarin Chinese accurately in Simplified Chinese characters (简体中文). Preserve the learner's exact phrasing so a language coach can give accurate feedback. If the audio is silent or unintelligible, return an empty string.",
    pronunciationInstruction:
      "Provide accurate Hanyu Pinyin WITH tone marks (e.g., Shàngdì ài nǐ) in correctedPronunciation and nativeAlternativePronunciation.",
    culturalGuide:
      "Use warm, respectful, everyday Mandarin Chinese (普通话) suitable for cross-cultural friendships and sharing faith with Chinese speakers. Avoid stiff word-for-word Korean translations and highlight important tone clarity.",
  },
  th: {
    nameEn: "Thai",
    nameKo: "태국어",
    transcribeHint:
      "Transcribe the spoken Thai accurately in standard Thai script (ภาษาไทย). Preserve the learner's exact phrasing so a language coach can give accurate feedback. If the audio is silent or unintelligible, return an empty string.",
    pronunciationInstruction:
      "Provide clear, natural Thai phonetic romanization with tone/syllable cues (e.g., Phrá-châo rák khun khráp/khâ) in correctedPronunciation and nativeAlternativePronunciation.",
    culturalGuide:
      "Honor Thai politeness (ครับ/ค่ะ, soft respectful register, non-confrontational warmth suited to Buddhist-background listeners). Explain tone and politeness nuances gently in Korean.",
  },
  ja: {
    nameEn: "Japanese",
    nameKo: "일본어",
    transcribeHint:
      "Transcribe the spoken Japanese accurately in natural Japanese (kanji and kana). Preserve the learner's exact phrasing so a language coach can give accurate feedback. If the audio is silent or unintelligible, return an empty string.",
    pronunciationInstruction:
      "In correctedPronunciation and nativeAlternativePronunciation, rewrite the full Japanese sentence using inline bracket Furigana immediately after every kanji compound or character, like 神[かみ]さまはあなたを愛[あい]しています。",
    culturalGuide:
      "Use warm, polite contemporary Japanese (丁寧語 / です・ます) that feels gentle, humble, and culturally respectful in Japan—avoiding pushy or unnatural translationese.",
  },
};

function normalizeLanguage(lang?: string): StudyLanguage {
  if (lang === "zh" || lang === "th" || lang === "ja") return lang;
  return "en";
}

function stripRubyMarkup(text: string): string {
  return text.replace(/\[[^\]\r\n]+\]/g, "").trim();
}

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error(
      "GEMINI_API_KEY가 설정되어 있지 않습니다. Settings > Secrets에서 API 키를 확인해 주세요."
    );
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// Dedicated v1beta client for Gemini 3.8 TTS (speechMetadata / speechConfig require v1beta)
let cachedTtsAi: GoogleGenAI | null = null;
function getTtsClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error(
      "GEMINI_API_KEY가 설정되어 있지 않습니다. Settings > Secrets에서 API 키를 확인해 주세요."
    );
  }
  if (!cachedTtsAi) {
    cachedTtsAi = new GoogleGenAI({
      apiKey,
      apiVersion: "v1beta",
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return cachedTtsAi;
}

async function synthesizeGoogleCloudTts(params: {
  text: string;
  language: StudyLanguage;
  gender: "female" | "male";
  accent: "us" | "uk";
}): Promise<{ audioBase64: string; mimeType: string }> {
  const apiKey = process.env.GOOGLE_CLOUD_TTS_API_KEY;
  if (!apiKey) {
    throw new Error("GOOGLE_CLOUD_TTS_API_KEY not configured");
  }

  let languageCode = "en-US";
  let voiceName: string | undefined;
  const ssmlGender = params.gender === "male" ? "MALE" : "FEMALE";

  if (params.language === "en") {
    if (params.accent === "uk") {
      languageCode = "en-GB";
      voiceName = params.gender === "male" ? "en-GB-Neural2-B" : "en-GB-Neural2-A";
    } else {
      languageCode = "en-US";
      voiceName = params.gender === "male" ? "en-US-Neural2-D" : "en-US-Neural2-F";
    }
  } else if (params.language === "zh") {
    languageCode = "cmn-CN";
    voiceName = params.gender === "male" ? "cmn-CN-Wavenet-B" : "cmn-CN-Wavenet-A";
  } else if (params.language === "ja") {
    languageCode = "ja-JP";
    voiceName = params.gender === "male" ? "ja-JP-Neural2-C" : "ja-JP-Neural2-B";
  } else if (params.language === "th") {
    languageCode = "th-TH";
    voiceName = params.gender === "female" ? "th-TH-Neural2-C" : undefined;
  }

  const response = await fetch(
    `https://texttospeech.googleapis.com/v1/text:synthesize?key=${encodeURIComponent(apiKey)}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        input: { text: params.text },
        voice: {
          languageCode,
          ...(voiceName ? { name: voiceName } : {}),
          ssmlGender,
        },
        audioConfig: {
          audioEncoding: "MP3",
          speakingRate: 0.96,
        },
      }),
    }
  );

  if (!response.ok) {
    const errText = await response.text().catch(() => "");
    throw new Error(`Google Cloud TTS failed (${response.status}): ${errText}`);
  }

  const data = (await response.json()) as { audioContent?: string };
  if (!data.audioContent) {
    throw new Error("Google Cloud TTS returned empty audio");
  }

  return {
    audioBase64: data.audioContent,
    mimeType: "audio/mpeg",
  };
}

async function synthesizeElevenLabsTts(params: {
  text: string;
  gender: "female" | "male";
}): Promise<{ audioBase64: string; mimeType: string }> {
  const apiKey = process.env.ELEVENLABS_API_KEY;
  if (!apiKey) {
    throw new Error("ELEVENLABS_API_KEY not configured");
  }

  // Natural Multilingual v2 prebuilt voices
  const voiceId =
    params.gender === "male"
      ? "pNInz6obpgDQGcFmaJgB" // Adam (warm articulate male)
      : "21m00Tcm4TlvDq8ikWAM"; // Rachel (warm clear female)

  const response = await fetch(
    `https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "audio/mpeg",
        "xi-api-key": apiKey,
      },
      body: JSON.stringify({
        text: params.text,
        model_id: "eleven_multilingual_v2",
        voice_settings: {
          stability: 0.55,
          similarity_boost: 0.78,
        },
      }),
    }
  );

  if (!response.ok) {
    const errText = await response.text().catch(() => "");
    throw new Error(`ElevenLabs TTS failed (${response.status}): ${errText}`);
  }

  const arrayBuffer = await response.arrayBuffer();
  return {
    audioBase64: Buffer.from(arrayBuffer).toString("base64"),
    mimeType: "audio/mpeg",
  };
}

async function synthesizeGeminiTts(params: {
  text: string;
  language: StudyLanguage;
  voiceName?: string;
  gender: "female" | "male";
  accent: "us" | "uk";
  style?: string;
}): Promise<{ audioBase64: string; mimeType: string }> {
  const ttsAi = getTtsClient();
  const allowedVoices = ["Kore", "Zephyr", "Charon", "Fenrir", "Puck"];
  const fallbackVoice = params.gender === "male" ? "Charon" : "Kore";
  const chosenVoice =
    params.voiceName && allowedVoices.includes(params.voiceName)
      ? params.voiceName
      : fallbackVoice;

  let languageDirection = "";
  if (params.language === "en") {
    languageDirection =
      params.accent === "uk"
        ? "Speak in authentic native Modern British English (Southern British / RP accent) with crisp consonants, natural British vowel quality, smooth connected speech, and organic phrasing."
        : "Speak in authentic native General American English with natural American vowel quality, relaxed rhotic R pronunciation, smooth connected speech, and organic conversational rhythm.";
  } else if (params.language === "zh") {
    languageDirection =
      "Speak in authentic, natural native Standard Mandarin Chinese (普通话) with crystal-clear four tones, smooth neutral tones, warm conversational cadence, and natural everyday phrasing.";
  } else if (params.language === "th") {
    languageDirection =
      "Speak in authentic, natural native Standard Central Thai (ภาษาไทยกลาง) with accurate five lexical tones, clear vowel-length distinction, gentle polite cadence, and organic phrasing.";
  } else if (params.language === "ja") {
    languageDirection =
      "Speak in authentic, natural native Standard Tokyo Japanese (標準語) with accurate pitch accent, warm polite tone, and smooth natural conversational rhythm.";
  }

  const voiceToneDefaults: Record<string, string> = {
    Kore: "Warm, poised, articulate native female speaker with gentle pastoral clarity.",
    Zephyr: "Bright, friendly, approachable native female speaker with natural conversational energy.",
    Charon: "Warm, grounded, reassuring native male speaker with steady pastoral depth.",
    Fenrir: "Clear, resonant, confident native male speaker with expressive natural cadence.",
    Puck: "Friendly, relaxed, conversational native male speaker with genuine everyday warmth.",
  };

  const chosenStyle = params.style
    ? `${languageDirection} ${params.style} Maintain completely natural native pronunciation and unforced phrasing.`
    : `${languageDirection} ${voiceToneDefaults[chosenVoice] || voiceToneDefaults.Kore} Maintain completely natural native pronunciation and unforced phrasing.`;

  const response = await ttsAi.models.generateContent({
    model: "gemini-3.8-flash-lite-tts",
    contents: [
      {
        role: "user",
        parts: [
          {
            text: params.text.slice(0, 1200),
            speechMetadata: {
              style: chosenStyle,
            },
          },
        ],
      },
    ],
    config: {
      responseModalities: ["AUDIO"],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: {
            voiceName: chosenVoice,
          },
        },
      },
    },
  });

  const base64Audio =
    response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;

  if (!base64Audio) {
    throw new Error("음성 데이터를 생성하지 못했습니다. 다시 시도해 주세요.");
  }

  return {
    audioBase64: base64Audio,
    mimeType: "audio/wav",
  };
}

async function transcribeAudioBase64(
  ai: GoogleGenAI,
  audioBase64: string,
  mimeType: string,
  language: StudyLanguage
): Promise<string> {
  const cleanMime = mimeType.split(";")[0].trim() || "audio/webm";
  const response = await ai.models.generateContent({
    model: "gemini-3.5-transcribe",
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: cleanMime,
            data: audioBase64,
          },
        },
        {
          text: LANGUAGE_META[language].transcribeHint,
        },
      ],
    },
  });
  return (response.text ?? "").trim();
}

const coachingSchema = {
  type: Type.OBJECT,
  properties: {
    overallSummaryKo: {
      type: Type.STRING,
      description: "Warm, encouraging, concise 1-2 sentence overall evaluation in Korean.",
    },
    correctedVersion: {
      type: Type.STRING,
      description: "Grammatically clean and natural version in the target language staying close to the user's original intent.",
    },
    correctedPronunciation: {
      type: Type.STRING,
      description:
        "Pronunciation guide for correctedVersion: Pinyin with tone marks for zh, inline bracket Furigana (漢[かん]字[じ]) for ja, phonetic romanization for th, or empty string for en.",
    },
    nativeMissionAlternative: {
      type: Type.STRING,
      description:
        "An elevated, warm, culturally natural native phrasing in the target language ideal for sharing faith or ministering.",
    },
    nativeAlternativePronunciation: {
      type: Type.STRING,
      description:
        "Pronunciation guide for nativeMissionAlternative: Pinyin with tone marks for zh, inline bracket Furigana (漢[かん]字[じ]) for ja, phonetic romanization for th, or empty string for en.",
    },
    naturalnessScore: {
      type: Type.INTEGER,
      description: "Score from 0 to 100 for how natural the phrasing sounds to a native speaker.",
    },
    clarityScore: {
      type: Type.INTEGER,
      description: "Score from 0 to 100 for message clarity and comprehensibility.",
    },
    warmthScore: {
      type: Type.INTEGER,
      description: "Score from 0 to 100 for pastoral warmth, empathy, and non-pushy tone.",
    },
    grammarAccuracyScore: {
      type: Type.INTEGER,
      description: "Score from 0 to 100 for grammatical and lexical accuracy.",
    },
    corrections: {
      type: Type.ARRAY,
      description: "Up to 4 specific phrase-level corrections or upgrades.",
      items: {
        type: Type.OBJECT,
        properties: {
          original: { type: Type.STRING, description: "Original phrase or word from user's speech." },
          improved: { type: Type.STRING, description: "Improved natural phrase in the target language." },
          reasonKo: { type: Type.STRING, description: "Clear explanation in Korean of why the change sounds better." },
        },
        required: ["original", "improved", "reasonKo"],
      },
    },
    pronunciationAndDeliveryTipsKo: {
      type: Type.ARRAY,
      description:
        "2-3 practical pronunciation, tone/pitch, stress, pausing, or intonation tips in Korean tailored to this target-language sentence.",
      items: { type: Type.STRING },
    },
    culturalNuanceKo: {
      type: Type.STRING,
      description:
        "Insightful Korean explanation of cultural/evangelistic nuance in the target-language context.",
    },
  },
  required: [
    "overallSummaryKo",
    "correctedVersion",
    "correctedPronunciation",
    "nativeMissionAlternative",
    "nativeAlternativePronunciation",
    "naturalnessScore",
    "clarityScore",
    "warmthScore",
    "grammarAccuracyScore",
    "corrections",
    "pronunciationAndDeliveryTipsKo",
    "culturalNuanceKo",
  ],
};

function formatApiError(err: unknown): { status: number; message: string } {
  const raw = err instanceof Error ? err.message : String(err);
  if (raw.includes("GEMINI_API_KEY")) {
    return { status: 500, message: raw };
  }
  if (raw.includes("403") || raw.includes("PERMISSION_DENIED") || raw.includes("API_KEY_INVALID")) {
    return {
      status: 403,
      message: "Gemini API 키 인증에 실패했습니다. Settings > Secrets에서 유효한 API 키를 확인해 주세요.",
    };
  }
  if (raw.includes("429") || raw.includes("RESOURCE_EXHAUSTED")) {
    return {
      status: 429,
      message: "요청 한도에 도달했습니다. 잠시 후 다시 시도해 주세요.",
    };
  }
  return {
    status: 500,
    message: `AI 응답 처리 중 오류가 발생했습니다: ${raw}`,
  };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "15mb" }));

  // 0. Report available server-side neural TTS engines (never expose secrets)
  app.get("/api/tts/engines", (_req, res) => {
    res.json({
      gemini: Boolean(process.env.GEMINI_API_KEY),
      google_cloud: Boolean(process.env.GOOGLE_CLOUD_TTS_API_KEY),
      elevenlabs: Boolean(process.env.ELEVENLABS_API_KEY),
    });
  });

  // 1. Multi-Engine Native Neural TTS (Gemini 3.8 default + Google Cloud TTS + ElevenLabs)
  app.post("/api/tts", async (req, res) => {
    try {
      const { text, language, gender, voiceName, accent, engine, style } = req.body as {
        text?: string;
        language?: StudyLanguage;
        gender?: "female" | "male";
        voiceName?: string;
        accent?: "us" | "uk";
        engine?: TtsEngine;
        style?: string;
      };

      const cleanedText = stripRubyMarkup(text ?? "");
      if (!cleanedText) {
        return res.status(400).json({ error: "음성으로 변환할 문장이 필요합니다." });
      }

      const lang = normalizeLanguage(language);
      const chosenAccent: "us" | "uk" = accent === "uk" ? "uk" : "us";
      const inferredGender: "female" | "male" =
        gender === "male" ||
        gender === "female"
          ? gender
          : voiceName === "Charon" || voiceName === "Fenrir" || voiceName === "Puck"
            ? "male"
            : "female";
      const requestedEngine: TtsEngine = engine || "auto";

      // Resolve preferred neural engine with graceful fallback to Gemini Neural TTS
      if (requestedEngine === "elevenlabs" && process.env.ELEVENLABS_API_KEY) {
        try {
          const result = await synthesizeElevenLabsTts({
            text: cleanedText,
            gender: inferredGender,
          });
          return res.json({ ...result, engineUsed: "elevenlabs" });
        } catch (err) {
          console.warn("ElevenLabs fallback to Gemini TTS:", err);
        }
      }

      if (requestedEngine === "google_cloud" && process.env.GOOGLE_CLOUD_TTS_API_KEY) {
        try {
          const result = await synthesizeGoogleCloudTts({
            text: cleanedText,
            language: lang,
            gender: inferredGender,
            accent: chosenAccent,
          });
          return res.json({ ...result, engineUsed: "google_cloud" });
        } catch (err) {
          console.warn("Google Cloud TTS fallback to Gemini TTS:", err);
        }
      }

      const geminiResult = await synthesizeGeminiTts({
        text: cleanedText,
        language: lang,
        voiceName,
        gender: inferredGender,
        accent: chosenAccent,
        style,
      });

      return res.json({
        ...geminiResult,
        engineUsed: "gemini",
      });
    } catch (err) {
      const formatted = formatApiError(err);
      return res.status(formatted.status).json({ error: formatted.message });
    }
  });

  // 2. Multilingual Voice Recording / Speech Correction Coach
  app.post("/api/speech/coach", async (req, res) => {
    try {
      const {
        audioBase64,
        mimeType,
        textInput,
        targetEnglish,
        targetKorean,
        contextLabel,
        domain,
        language,
      } = req.body as {
        audioBase64?: string;
        mimeType?: string;
        textInput?: string;
        targetEnglish?: string;
        targetKorean?: string;
        contextLabel?: string;
        domain?: string;
        language?: StudyLanguage;
      };

      const lang = normalizeLanguage(language);
      const langMeta = LANGUAGE_META[lang];
      const ai = getAiClient();
      let spokenText = (textInput ?? "").trim();

      if (audioBase64) {
        spokenText = await transcribeAudioBase64(
          ai,
          audioBase64,
          mimeType || "audio/webm",
          lang
        );
        if (!spokenText) {
          return res.status(400).json({
            error: `녹음된 음성이 너무 작거나 인식되지 않았습니다. 마이크 가까이에서 ${langMeta.nameKo}로 또박또박 말씀해 주세요.`,
          });
        }
      }

      if (!spokenText) {
        return res.status(400).json({
          error: `교정할 음성 녹음 또는 ${langMeta.nameKo} 문장을 입력해 주세요.`,
        });
      }

      const cleanTarget = targetEnglish ? stripRubyMarkup(targetEnglish) : "";

      const prompt = [
        `Target Language: ${langMeta.nameEn} (${langMeta.nameKo})`,
        `Ministry Domain: ${domain || "Evangelism & Mission Conversation"}`,
        contextLabel ? `Situation / Context: ${contextLabel}` : "",
        cleanTarget ? `Reference Model Expression (${langMeta.nameEn}): "${cleanTarget}"` : "",
        targetKorean ? `Intended Meaning (Korean): "${targetKorean}"` : "",
        `Learner's Actual Spoken/Typed ${langMeta.nameEn}: "${spokenText}"`,
        "",
        `Evaluate the learner's ${langMeta.nameEn} with warmth, theological clarity, and native-level coaching.`,
        langMeta.culturalGuide,
        langMeta.pronunciationInstruction,
        "If the learner practiced the reference sentence directly, evaluate accuracy, naturalness, and delivery tips, and still provide a slightly varied warm native alternative.",
      ]
        .filter(Boolean)
        .join("\n");

      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: prompt,
        config: {
          systemInstruction: `You are GraceVoice Coach, an experienced multilingual Korean-${langMeta.nameEn} missionary communication trainer and native ${langMeta.nameEn} speaking coach. Help Korean missionaries, pastors, short-term mission members, and youth speak warm, clear, culturally authentic ${langMeta.nameEn} in conversation, evangelism, prayer, Bible study, and preaching. Always write explanations in polite, clear Korean (존댓말) and target examples in natural contemporary ${langMeta.nameEn}.`,
          responseMimeType: "application/json",
          responseSchema: coachingSchema,
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      });

      const rawJson = (response.text ?? "{}").trim();
      const parsed = JSON.parse(rawJson);

      return res.json({
        transcript: spokenText,
        feedback: parsed,
      });
    } catch (err) {
      const formatted = formatApiError(err);
      return res.status(formatted.status).json({ error: formatted.message });
    }
  });

  // 3. Interactive Multilingual Evangelism & Mission Dialogue Simulation Turn
  app.post("/api/simulation/turn", async (req, res) => {
    try {
      const {
        scenario,
        history,
        audioBase64,
        mimeType,
        textInput,
        language,
      } = req.body as {
        scenario: {
          title: string;
          personaName: string;
          personaRole: string;
          personaBackground: string;
          missionGoal: string;
          difficulty: string;
        };
        history: Array<{ role: "partner" | "user"; text: string }>;
        audioBase64?: string;
        mimeType?: string;
        textInput?: string;
        language?: StudyLanguage;
      };

      if (!scenario) {
        return res.status(400).json({ error: "시뮬레이션 시나리오 정보가 필요합니다." });
      }

      const lang = normalizeLanguage(language);
      const langMeta = LANGUAGE_META[lang];
      const ai = getAiClient();
      let userSpeech = (textInput ?? "").trim();

      if (audioBase64) {
        userSpeech = await transcribeAudioBase64(
          ai,
          audioBase64,
          mimeType || "audio/webm",
          lang
        );
        if (!userSpeech) {
          return res.status(400).json({
            error: "음성이 인식되지 않았습니다. 주변 소음을 줄이고 다시 녹음하거나 텍스트로 입력해 주세요.",
          });
        }
      }

      if (!userSpeech) {
        return res.status(400).json({ error: "응답할 음성이나 문장을 입력해 주세요." });
      }

      const transcriptLog = (history || [])
        .map(
          (m) =>
            `${m.role === "partner" ? scenario.personaName : "Learner (Missionary/Believer)"}: ${stripRubyMarkup(m.text)}`
        )
        .join("\n");

      const prompt = `
Target Language: ${langMeta.nameEn} (${langMeta.nameKo})
Scenario: ${scenario.title}
Local Partner Persona: ${scenario.personaName} (${scenario.personaRole})
Background & Attitude: ${scenario.personaBackground}
Learner's Mission Goal: ${scenario.missionGoal}
Difficulty Level: ${scenario.difficulty}

Conversation So Far:
${transcriptLog}

Learner's Latest Response (Spoken/Typed in ${langMeta.nameEn}):
"${userSpeech}"

Perform TWO tasks in one structured JSON response:
1. Stay completely in character as ${scenario.personaName} and give a realistic, human, culturally authentic ${langMeta.nameEn} reply (2-4 sentences) in partnerReplyEn. Do not instantly convert or become artificially agreeable; react naturally to the warmth, clarity, or awkwardness of what the learner actually said, and keep the conversation moving with a thoughtful follow-up question or honest reflection.
   Also populate partnerReplyPronunciation:
   - If zh: accurate Hanyu Pinyin with tone marks for partnerReplyEn.
   - If ja: full partnerReplyEn rewritten with inline bracket Furigana after every kanji (e.g., 神[かみ]さま).
   - If th: clear phonetic romanization with tone/syllable cues for partnerReplyEn.
   - If en: empty string "".
2. As GraceVoice Coach, carefully evaluate the learner's latest ${langMeta.nameEn} response with constructive Korean feedback, phrase corrections, a more natural native missionary expression, and 2-3 short next-turn ${langMeta.nameEn} hint options (with matching pronunciation guide for zh/ja/th).
${langMeta.pronunciationInstruction}
`.trim();

      const simulationTurnSchema = {
        type: Type.OBJECT,
        properties: {
          partnerReplyEn: {
            type: Type.STRING,
            description: `Natural in-character ${langMeta.nameEn} response from the local persona (2-4 sentences).`,
          },
          partnerReplyPronunciation: {
            type: Type.STRING,
            description:
              "Pronunciation guide for partnerReplyEn: Pinyin with tone marks for zh, inline bracket Furigana for ja, Thai romanization for th, or empty string for en.",
          },
          partnerReplyKo: {
            type: Type.STRING,
            description: "Natural Korean translation of partnerReplyEn.",
          },
          partnerMoodLabelKo: {
            type: Type.STRING,
            description:
              "Short 2-5 word Korean label describing the partner's emotional state/openness right now.",
          },
          coaching: coachingSchema,
          nextHints: {
            type: Type.ARRAY,
            description: `2-3 natural ${langMeta.nameEn} response hints the learner could use in the next turn.`,
            items: {
              type: Type.OBJECT,
              properties: {
                english: { type: Type.STRING, description: `Suggested response in ${langMeta.nameEn}.` },
                pronunciation: {
                  type: Type.STRING,
                  description:
                    "Pinyin with tone marks (zh), inline bracket Furigana (ja), Thai romanization (th), or empty string (en).",
                },
                korean: { type: Type.STRING },
                strategyKo: { type: Type.STRING, description: "Short label like '공감하며 되묻기' or '복음 핵심 연결'." },
              },
              required: ["english", "pronunciation", "korean", "strategyKo"],
            },
          },
        },
        required: [
          "partnerReplyEn",
          "partnerReplyPronunciation",
          "partnerReplyKo",
          "partnerMoodLabelKo",
          "coaching",
          "nextHints",
        ],
      };

      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: prompt,
        config: {
          systemInstruction: `You power a ${langMeta.nameEn} evangelism & mission dialogue simulator for Korean Christians, pastors, and missionaries. Balance authentic, respectful real-world roleplay in ${langMeta.nameEn} with expert bilingual coaching in polite Korean (존댓말). ${langMeta.culturalGuide}`,
          responseMimeType: "application/json",
          responseSchema: simulationTurnSchema,
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      });

      const parsed = JSON.parse((response.text ?? "{}").trim());

      return res.json({
        userTranscript: userSpeech,
        ...parsed,
      });
    } catch (err) {
      const formatted = formatApiError(err);
      return res.status(formatted.status).json({ error: formatted.message });
    }
  });

  const httpServer = http.createServer(app);

  // Vite dev middleware or production static assets
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: { server: httpServer },
      },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("/{*splat}", (_req, res) => {
      const indexFile = path.join(distPath, "index.html");
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send("Build output not found.");
      }
    });
  }

  httpServer.listen(PORT, "0.0.0.0", () => {
    console.log(`GraceVoice server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start GraceVoice server:", err);
  process.exit(1);
});
