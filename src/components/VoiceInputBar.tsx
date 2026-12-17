import { useState } from "react";
import { Keyboard, Loader2, Mic, Send, Square, X } from "lucide-react";
import { useVoiceRecorder, type RecordedAudioResult } from "../hooks/useVoiceRecorder";

interface VoiceInputBarProps {
  onSubmitAudio: (recording: RecordedAudioResult) => Promise<void> | void;
  onSubmitText: (text: string) => Promise<void> | void;
  isSubmitting: boolean;
  placeholder?: string;
  recordLabel?: string;
  submitTextLabel?: string;
}

function formatDuration(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function VoiceInputBar({
  onSubmitAudio,
  onSubmitText,
  isSubmitting,
  placeholder = "영어로 말할 문장을 직접 입력해도 교정받을 수 있습니다...",
  recordLabel = "마이크 녹음 시작",
  submitTextLabel = "전송 및 교정",
}: VoiceInputBarProps) {
  const {
    isRecording,
    durationSec,
    audioLevels,
    micError,
    setMicError,
    startRecording,
    stopRecording,
    cancelRecording,
  } = useVoiceRecorder();

  const [showTextMode, setShowTextMode] = useState(false);
  const [textValue, setTextValue] = useState("");

  const handleFinishRecording = async () => {
    const result = await stopRecording();
    if (result) {
      await onSubmitAudio(result);
    }
  };

  const handleTextSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = textValue.trim();
    if (!trimmed || isSubmitting) return;
    setTextValue("");
    await onSubmitText(trimmed);
  };

  return (
    <div className="space-y-3">
      {isRecording ? (
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-4 py-3">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#DC2626] whitespace-nowrap">
              <Mic className="h-4 w-4" />
              녹음 중
            </span>
            <span className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
              {formatDuration(durationSec)}
            </span>
            <div className="flex h-6 items-center gap-0.5" aria-hidden="true">
              {audioLevels.map((lvl, idx) => (
                <span
                  key={idx}
                  className="w-1 rounded-full bg-[#DC2626]/80 transition-transform duration-75"
                  style={{
                    height: "100%",
                    transform: `scaleY(${lvl})`,
                  }}
                />
              ))}
            </div>
          </div>

          <div className="flex w-full items-center gap-2 sm:w-auto">
            <button
              type="button"
              onClick={cancelRecording}
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-50 active:scale-[0.98] whitespace-nowrap shrink-0 sm:min-h-0"
            >
              <X className="h-3.5 w-3.5" />
              취소
            </button>
            <button
              type="button"
              onClick={handleFinishRecording}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#DC2626] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#B91C1C] active:scale-[0.98] whitespace-nowrap shrink-0 sm:min-h-0 sm:flex-none"
            >
              <Square className="h-3.5 w-3.5 fill-current" />
              녹음 완료 및 교정받기
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
            <button
              type="button"
              disabled={isSubmitting}
              onClick={startRecording}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#1D4ED8] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1E40AF] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] disabled:opacity-60 whitespace-nowrap shrink-0 sm:min-h-0 sm:w-auto sm:rounded-lg"
            >
              {isSubmitting ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Mic className="h-4 w-4" />
              )}
              <span>{isSubmitting ? "음성 분석 및 교정 중..." : recordLabel}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setMicError(null);
                setShowTextMode((v) => !v);
              }}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 active:scale-[0.98] whitespace-nowrap shrink-0 sm:min-h-0 sm:w-auto sm:rounded-lg"
            >
              <Keyboard className="h-3.5 w-3.5 text-slate-500" />
              <span>{showTextMode ? "텍스트 입력 닫기" : "텍스트로 입력"}</span>
            </button>
          </div>

          <span className="text-xs leading-relaxed text-slate-500">
            영어로 말씀하시면 AI가 문법·어조·현지 표현을 즉시 교정합니다
          </span>
        </div>
      )}

      {micError && (
        <div className="flex items-start justify-between gap-3 rounded-lg border border-[#FDE68A] bg-[#FFFBEB] px-3.5 py-2.5 text-xs text-[#92400E]">
          <span>{micError}</span>
          <button
            type="button"
            onClick={() => {
              setMicError(null);
              setShowTextMode(true);
            }}
            className="font-semibold underline whitespace-nowrap shrink-0"
          >
            텍스트 입력 열기
          </button>
        </div>
      )}

      {showTextMode && !isRecording && (
        <form onSubmit={handleTextSubmit} className="flex flex-col gap-2 sm:flex-row">
          <input
            type="text"
            value={textValue}
            onChange={(e) => setTextValue(e.target.value)}
            disabled={isSubmitting}
            placeholder={placeholder}
            className="min-h-[44px] flex-1 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15 sm:min-h-0 sm:rounded-lg sm:text-sm"
          />
          <button
            type="submit"
            disabled={isSubmitting || !textValue.trim()}
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-slate-800 active:scale-[0.98] disabled:opacity-50 whitespace-nowrap shrink-0 sm:min-h-0 sm:rounded-lg"
          >
            {isSubmitting ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Send className="h-3.5 w-3.5" />
            )}
            <span>{submitTextLabel}</span>
          </button>
        </form>
      )}
    </div>
  );
}
