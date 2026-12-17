import { useCallback, useEffect, useRef, useState } from "react";

export interface RecordedAudioResult {
  audioBase64: string;
  mimeType: string;
  localUrl: string;
  durationSec: number;
}

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = typeof reader.result === "string" ? reader.result : "";
      const base64 = result.includes(",") ? result.split(",")[1] : result;
      resolve(base64);
    };
    reader.onerror = () => reject(new Error("녹음 파일을 읽는 데 실패했습니다."));
    reader.readAsDataURL(blob);
  });
}

function pickSupportedMimeType(): string {
  if (typeof MediaRecorder === "undefined") return "";
  const candidates = [
    "audio/webm;codecs=opus",
    "audio/webm",
    "audio/mp4",
    "audio/ogg;codecs=opus",
  ];
  for (const type of candidates) {
    if (MediaRecorder.isTypeSupported(type)) {
      return type;
    }
  }
  return "";
}

export function useVoiceRecorder() {
  const [isRecording, setIsRecording] = useState(false);
  const [durationSec, setDurationSec] = useState(0);
  const [audioLevels, setAudioLevels] = useState<number[]>(() => Array(16).fill(0.12));
  const [micError, setMicError] = useState<string | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const startTimeRef = useRef<number>(0);

  const cleanupResources = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    mediaRecorderRef.current = null;
    setIsRecording(false);
    setAudioLevels(Array(16).fill(0.12));
  }, []);

  useEffect(() => {
    return () => {
      cleanupResources();
    };
  }, [cleanupResources]);

  const startRecording = useCallback(async () => {
    setMicError(null);
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setMicError("이 브라우저에서는 마이크 녹음을 지원하지 않습니다. 아래 텍스트 입력 모드를 이용해 주세요.");
      return;
    }

    try {
      let stream: MediaStream;
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          audio: {
            echoCancellation: true,
            noiseSuppression: true,
            autoGainControl: true,
          },
        });
      } catch {
        stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      }
      streamRef.current = stream;
      chunksRef.current = [];

      const mimeType = pickSupportedMimeType();
      const recorder = mimeType
        ? new MediaRecorder(stream, { mimeType })
        : new MediaRecorder(stream);

      recorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      };

      mediaRecorderRef.current = recorder;
      startTimeRef.current = Date.now();
      setDurationSec(0);
      setIsRecording(true);
      recorder.start(150);

      timerRef.current = window.setInterval(() => {
        const elapsed = Math.floor((Date.now() - startTimeRef.current) / 1000);
        setDurationSec(elapsed);
      }, 250);

      // Live audio waveform visualization
      try {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        const audioCtx = new AudioCtx();
        audioCtxRef.current = audioCtx;
        const source = audioCtx.createMediaStreamSource(stream);
        const analyser = audioCtx.createAnalyser();
        analyser.fftSize = 64;
        source.connect(analyser);
        const dataArray = new Uint8Array(analyser.frequencyBinCount);

        const sample = () => {
          analyser.getByteFrequencyData(dataArray);
          const nextBars: number[] = [];
          for (let i = 0; i < 16; i++) {
            const val = dataArray[i] ?? 0;
            nextBars.push(Math.max(0.12, Math.min(1, val / 180)));
          }
          setAudioLevels(nextBars);
          rafRef.current = window.requestAnimationFrame(sample);
        };
        rafRef.current = window.requestAnimationFrame(sample);
      } catch {
        // Fallback gently if AudioContext is unavailable
      }
    } catch (err) {
      cleanupResources();
      const msg = err instanceof Error ? err.name : "";
      if (msg === "NotAllowedError" || msg === "PermissionDeniedError") {
        setMicError("마이크 접근 권한이 거부되었습니다. 브라우저 주소창에서 마이크를 허용하거나 텍스트 입력으로 연습해 주세요.");
      } else {
        setMicError("마이크를 연결할 수 없습니다. 입력 장치를 확인하거나 텍스트 입력으로 연습해 주세요.");
      }
    }
  }, [cleanupResources]);

  const stopRecording = useCallback((): Promise<RecordedAudioResult | null> => {
    return new Promise((resolve) => {
      const recorder = mediaRecorderRef.current;
      if (!recorder || recorder.state === "inactive") {
        cleanupResources();
        resolve(null);
        return;
      }

      const elapsed = Math.max(1, Math.round((Date.now() - startTimeRef.current) / 1000));
      const actualMime = recorder.mimeType || "audio/webm";

      recorder.onstop = async () => {
        try {
          const blob = new Blob(chunksRef.current, { type: actualMime });
          const audioBase64 = await blobToBase64(blob);
          const localUrl = URL.createObjectURL(blob);
          cleanupResources();
          resolve({
            audioBase64,
            mimeType: actualMime,
            localUrl,
            durationSec: elapsed,
          });
        } catch {
          cleanupResources();
          setMicError("녹음 데이터를 처리하는 중 오류가 발생했습니다.");
          resolve(null);
        }
      };

      recorder.stop();
    });
  }, [cleanupResources]);

  const cancelRecording = useCallback(() => {
    const recorder = mediaRecorderRef.current;
    if (recorder && recorder.state !== "inactive") {
      recorder.onstop = null;
      recorder.stop();
    }
    cleanupResources();
  }, [cleanupResources]);

  return {
    isRecording,
    durationSec,
    audioLevels,
    micError,
    setMicError,
    startRecording,
    stopRecording,
    cancelRecording,
  };
}
