import { Download, Share, X } from "lucide-react";
import { useState } from "react";
import { usePWAInstall } from "../hooks/usePWAInstall";

interface PWAInstallButtonProps {
  compact?: boolean;
}

export function PWAInstallButton({ compact = false }: PWAInstallButtonProps) {
  const { canInstall, isInstalled, promptInstall } = usePWAInstall();
  const [showIosGuide, setShowIosGuide] = useState(false);

  if (isInstalled || !canInstall) {
    return null;
  }

  const handleClick = async () => {
    const outcome = await promptInstall();
    if (outcome === "ios_guide") {
      setShowIosGuide(true);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => void handleClick()}
        className={`inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 font-semibold text-[#1D4ED8] hover:bg-blue-100 transition-colors cursor-pointer whitespace-nowrap ${
          compact ? "min-h-[36px] px-2.5 text-xs" : "min-h-[40px] px-3 text-xs"
        }`}
        aria-label="홈 화면에 앱 설치"
      >
        <Download className="w-3.5 h-3.5 shrink-0" />
        <span>앱 설치</span>
      </button>

      {showIosGuide && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-900/50 backdrop-blur-[2px] p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label="iOS 홈 화면에 추가 안내"
        >
          <div className="w-full sm:max-w-sm rounded-t-2xl sm:rounded-2xl bg-white border border-slate-200 shadow-2xl p-5 pb-safe">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#1D4ED8]">
                  iOS 앱 설치 안내
                </p>
                <h3 className="mt-1 text-base font-bold text-slate-900">
                  홈 화면에 GraceVoice 추가
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowIosGuide(false)}
                className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
                aria-label="닫기"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <ol className="mt-4 space-y-2.5 text-sm text-slate-700">
              <li className="flex items-start gap-2.5">
                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-[#1D4ED8]">
                  1
                </span>
                <span>
                  Safari 하단의{" "}
                  <span className="inline-flex items-center gap-1 font-semibold text-slate-900">
                    <Share className="w-3.5 h-3.5 inline text-[#1D4ED8]" /> 공유
                  </span>{" "}
                  버튼을 탭하세요.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-[#1D4ED8]">
                  2
                </span>
                <span>
                  목록에서{" "}
                  <strong className="text-slate-900">홈 화면에 추가</strong>를
                  선택하세요.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-[#1D4ED8]">
                  3
                </span>
                <span>
                  오른쪽 상단 <strong className="text-slate-900">추가</strong>를
                  누르면 오프라인 학습 앱으로 바로 실행됩니다.
                </span>
              </li>
            </ol>

            <button
              type="button"
              onClick={() => setShowIosGuide(false)}
              className="mt-5 w-full min-h-[44px] rounded-xl bg-[#1D4ED8] text-sm font-semibold text-white hover:bg-[#1E40AF] transition-colors cursor-pointer"
            >
              확인했어요
            </button>
          </div>
        </div>
      )}
    </>
  );
}
