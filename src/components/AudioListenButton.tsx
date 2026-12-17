import { useCallback, useEffect, useRef, useState } from "react";
import { Loader2, Square, Volume2 } from "lucide-react";
import {
  claimActiveAudio,
  releaseActiveAudio,
  useVoiceSettings,
} from "../contexts/VoiceSettingsContext";
import { fetchTtsAudioUrl, stripRubyMarkupClient } from "../services/api";
import {
  cancelOfflineSpeech,
  isOfflineSpeechSupported,
  speakWithOfflineDeviceTts,
} from "../services/offlineTts";
import type { StudyLanguage, TtsVoiceName, VoiceAccent } from "../types";

interface AudioListenButtonProps {
  text: string;
  language?: StudyLanguage;
  voiceName?: TtsVoiceName | string;
  accent?: VoiceAccent;
  style?: string;
  label?: string;
  showSlowOption?: boolean;
  compact?: boolean;
}

export function AudioListenButton({
  text,
  language,
  voiceName,
  accent,
  style,
  label = "원어민 듣기",
  showSlowOption = false,
  compact = false,
}: AudioListenButtonProps) {
  const voiceSettings = useVoiceSettings();
  const effectiveLanguage = language || voiceSettings.language;
  const effectiveVoice = voiceName || voiceSettings.voiceName;
  const effectiveAccent = accent || voiceSettings.accent;

  const [status, setStatus] = useState<"idle" | "loading" | "playing">("idle");
  const [speed, setSpeed] = useState<1 | 0.8>(1);
  const [playbackNotice, setPlaybackNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const offlineStopRef = useRef<(() => void) | null>(null);

  const stopPlayback = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }
    if (offlineStopRef.current) {
      offlineStopRef.current();
      offlineStopRef.current = null;
    } else {
      cancelOfflineSpeech();
    }
    setStatus("idle");
    setPlaybackNotice(null);
  }, []);

  useEffect(() => {
    return () => {
      releaseActiveAudio(stopPlayback);
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (offlineStopRef.current) {
        offlineStopRef.current();
        offlineStopRef.current = null;
      }
    };
  }, [stopPlayback]);

  const playOfflineFallback = useCallback(
    (cleanText: string, playbackRate: 1 | 0.8) => {
      if (!isOfflineSpeechSupported()) {
        releaseActiveAudio(stopPlayback);
        setStatus("idle");
        setError("오프라인 상태이며 기기 음성 합성을 지원하지 않는 브라우저입니다.");
        return;
      }
      setPlaybackNotice("오프라인 기기 음성");
      setStatus("playing");
      offlineStopRef.current = speakWithOfflineDeviceTts({
        text: cleanText,
        language: effectiveLanguage,
        accent: effectiveAccent,
        gender: voiceSettings.gender,
        rate: playbackRate === 0.8 ? 0.78 : 0.96,
        onEnd: () => {
          offlineStopRef.current = null;
          releaseActiveAudio(stopPlayback);
          setStatus("idle");
          setPlaybackNotice(null);
        },
        onError: (msg) => {
          offlineStopRef.current = null;
          releaseActiveAudio(stopPlayback);
          setStatus("idle");
          setPlaybackNotice(null);
          setError(msg);
        },
      });
    },
    [effectiveAccent, effectiveLanguage, stopPlayback, voiceSettings.gender]
  );

  const handlePlay = async (playbackRate: 1 | 0.8) => {
    setError(null);
    setPlaybackNotice(null);

    if (status === "playing") {
      stopPlayback();
      releaseActiveAudio(stopPlayback);
      if (playbackRate === speed) {
        return;
      }
    }

    const cleanText = stripRubyMarkupClient(text);
    if (!cleanText) return;

    setSpeed(playbackRate);
    setStatus("loading");
    claimActiveAudio(stopPlayback);

    try {
      const { url, fromCache } = await fetchTtsAudioUrl({
        text: cleanText,
        language: effectiveLanguage,
        gender: voiceSettings.gender,
        voiceName: effectiveVoice,
        accent: effectiveAccent,
        engine: voiceSettings.ttsEngine,
        style,
      });

      const audio = new Audio(url);
      audio.preload = "auto";
      audio.playbackRate = playbackRate;
      if ("preservesPitch" in audio) {
        audio.preservesPitch = true;
      }
      if ("webkitPreservesPitch" in audio) {
        (
          audio as HTMLAudioElement & { webkitPreservesPitch: boolean }
        ).webkitPreservesPitch = true;
      }
      audioRef.current = audio;

      audio.onended = () => {
        releaseActiveAudio(stopPlayback);
        setStatus("idle");
        setPlaybackNotice(null);
      };
      audio.onerror = () => {
        audioRef.current = null;
        playOfflineFallback(cleanText, playbackRate);
      };

      await audio.play();
      setStatus("playing");
      if (fromCache && typeof navigator !== "undefined" && !navigator.onLine) {
        setPlaybackNotice("오프라인 캐시 재생");
      }
    } catch {
      // Automatically fall back to device built-in offline TTS on offline cache miss or network error
      playOfflineFallback(cleanText, playbackRate);
    }
  };

  return (
    <div className="inline-flex flex-col items-start gap-1">
      <div className="inline-flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => void handlePlay(1)}
          disabled={status === "loading"}
          className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer sm:min-h-0 ${
            compact
              ? "px-3 py-2 text-xs sm:px-2.5 sm:py-1.5"
              : "px-3.5 py-2 text-xs"
          }`}
        >
          {status === "loading" && speed === 1 ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin text-[#1D4ED8]" />
          ) : status === "playing" && speed === 1 ? (
            <Square className="h-3.5 w-3.5 fill-current text-[#1D4ED8]" />
          ) : (
            <Volume2 className="h-3.5 w-3.5 text-[#1D4ED8]" />
          )}
          <span>{status === "playing" && speed === 1 ? "정지" : label}</span>
        </button>

        {showSlowOption && (
          <button
            type="button"
            onClick={() => void handlePlay(0.8)}
            disabled={status === "loading"}
            className={`inline-flex min-h-[44px] items-center gap-1 rounded-lg border border-slate-200 bg-white font-mono text-xs font-medium text-slate-600 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] disabled:opacity-60 whitespace-nowrap shrink-0 tabular-nums cursor-pointer sm:min-h-0 ${
              compact ? "px-2.5 py-2 sm:px-2 sm:py-1.5" : "px-3 py-2 sm:px-2.5"
            }`}
            title="0.8배속으로 천천히 듣기"
          >
            {status === "loading" && speed === 0.8 ? (
              <Loader2 className="h-3 w-3 animate-spin text-[#1D4ED8]" />
            ) : status === "playing" && speed === 0.8 ? (
              <Square className="h-3 w-3 fill-current text-[#1D4ED8]" />
            ) : null}
            <span>0.8x</span>
          </button>
        )}
      </div>

      {playbackNotice && (
        <p className="text-[11px] font-medium text-slate-500">
          {playbackNotice}
        </p>
      )}
      {error && <p className="text-xs text-[#DC2626]">{error}</p>}
    </div>
  );
}
