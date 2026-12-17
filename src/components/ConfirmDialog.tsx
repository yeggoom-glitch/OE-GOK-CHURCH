import { useEffect } from "react";
import { AlertTriangle, X } from "lucide-react";

export interface ConfirmDialogAction {
  label: string;
  tone?: "primary" | "danger" | "secondary";
  onClick: () => void | Promise<void>;
}

interface ConfirmDialogProps {
  isOpen: boolean;
  title: string;
  description: string;
  details?: string[];
  tone?: "primary" | "danger";
  confirmLabel?: string;
  cancelLabel?: string;
  extraAction?: ConfirmDialogAction;
  isBusy?: boolean;
  onConfirm: () => void | Promise<void>;
  onCancel: () => void;
}

export function ConfirmDialog({
  isOpen,
  title,
  description,
  details,
  tone = "primary",
  confirmLabel = "확인",
  cancelLabel = "취소",
  extraAction,
  isBusy = false,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !isBusy) {
        onCancel();
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, isBusy, onCancel]);

  if (!isOpen) return null;

  const isDanger = tone === "danger";

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/50 p-0 backdrop-blur-xs sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-dialog-title"
      aria-describedby="confirm-dialog-desc"
    >
      <div className="w-full max-w-md rounded-t-3xl border border-slate-200 bg-white px-5 pt-3 pb-6 shadow-xl pb-safe sm:rounded-2xl sm:p-6">
        <div
          className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-slate-300 sm:hidden"
          aria-hidden="true"
        />

        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            {isDanger && (
              <div
                className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FEF2F2] text-[#DC2626]"
                aria-hidden="true"
              >
                <AlertTriangle className="h-4.5 w-4.5" />
              </div>
            )}
            <div className="space-y-1">
              <h3
                id="confirm-dialog-title"
                className="font-editorial text-lg font-semibold text-slate-900"
              >
                {title}
              </h3>
              <p
                id="confirm-dialog-desc"
                className="text-sm leading-relaxed text-slate-600"
              >
                {description}
              </p>
            </div>
          </div>
          <button
            type="button"
            disabled={isBusy}
            onClick={onCancel}
            className="flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 disabled:opacity-50 sm:min-h-0 sm:min-w-0 sm:p-1.5"
            aria-label="대화상자 닫기"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {details && details.length > 0 && (
          <ul className="mt-4 space-y-1.5 rounded-xl bg-[#F8FAFC] px-4 py-3 text-xs text-slate-700">
            {details.map((line, idx) => (
              <li key={idx} className="leading-relaxed">
                {line}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:justify-end sm:gap-2.5">
          <button
            type="button"
            disabled={isBusy}
            onClick={onCancel}
            className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-50 whitespace-nowrap sm:min-h-0 sm:w-auto sm:rounded-lg"
          >
            {cancelLabel}
          </button>

          {extraAction && (
            <button
              type="button"
              disabled={isBusy}
              onClick={extraAction.onClick}
              className={`min-h-[44px] w-full rounded-xl px-4 py-2 text-xs font-semibold transition-colors disabled:opacity-50 whitespace-nowrap sm:min-h-0 sm:w-auto sm:rounded-lg ${
                extraAction.tone === "danger"
                  ? "bg-[#DC2626] text-white hover:bg-[#B91C1C]"
                  : extraAction.tone === "primary"
                    ? "bg-[#1D4ED8] text-white hover:bg-[#1E40AF]"
                    : "border border-[#1D4ED8] bg-white text-[#1D4ED8] hover:bg-[#EFF6FF]"
              }`}
            >
              {isBusy ? "처리 중..." : extraAction.label}
            </button>
          )}

          <button
            type="button"
            disabled={isBusy}
            onClick={onConfirm}
            className={`min-h-[44px] w-full rounded-xl px-4 py-2 text-xs font-semibold text-white transition-colors disabled:opacity-50 whitespace-nowrap sm:min-h-0 sm:w-auto sm:rounded-lg ${
              isDanger
                ? "bg-[#DC2626] hover:bg-[#B91C1C]"
                : "bg-[#1D4ED8] hover:bg-[#1E40AF]"
            }`}
          >
            {isBusy ? "처리 중..." : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
