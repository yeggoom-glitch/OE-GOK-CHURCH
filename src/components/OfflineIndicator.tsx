import { WifiOff } from "lucide-react";
import { useOnlineStatus } from "../hooks/useOnlineStatus";

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="bg-amber-50 border-b border-amber-200 text-amber-950"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2 flex items-center gap-2 text-xs sm:text-[13px]">
        <WifiOff className="w-4 h-4 text-amber-700 shrink-0" />
        <p className="leading-snug">
          <span className="font-semibold">오프라인 모드:</span> 저장된 다국어
          교재·발음 표기·캐시 음성 및 기기 오프라인 음성을 그대로 학습할 수
          있습니다.
        </p>
      </div>
    </div>
  );
}
