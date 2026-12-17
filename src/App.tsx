/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from "react";
import {
  BookOpen,
  Layers,
  MessageSquare,
  Mic,
  NotebookPen,
} from "lucide-react";
import { DomainTrainingWorkspace } from "./components/DomainTrainingWorkspace";
import { NotebookWorkspace } from "./components/NotebookWorkspace";
import { OfflineIndicator } from "./components/OfflineIndicator";
import { PWAInstallButton } from "./components/PWAInstallButton";
import { QALibraryWorkspace } from "./components/QALibraryWorkspace";
import { QuickPracticeModal } from "./components/QuickPracticeModal";
import { SimulationWorkspace } from "./components/SimulationWorkspace";
import { VoiceControlBar } from "./components/VoiceControlBar";
import { VoiceSettingsProvider } from "./contexts/VoiceSettingsContext";
import { useStudyStore } from "./hooks/useStudyStore";
import type { AppTab, PracticeScriptContext } from "./types";

const NAV_ITEMS: Array<{
  id: AppTab;
  label: string;
  mobileLabel: string;
  icon: typeof MessageSquare;
}> = [
  {
    id: "simulation",
    label: "시뮬레이션",
    mobileLabel: "시뮬레이션",
    icon: MessageSquare,
  },
  {
    id: "qa",
    label: "Q&A 라이브러리",
    mobileLabel: "Q&A",
    icon: BookOpen,
  },
  {
    id: "training",
    label: "영역별 훈련",
    mobileLabel: "영역 훈련",
    icon: Layers,
  },
  {
    id: "notebook",
    label: "교정 노트",
    mobileLabel: "교정 노트",
    icon: NotebookPen,
  },
];

function GraceVoiceShell() {
  const [activeTab, setActiveTab] = useState<AppTab>("simulation");
  const [quickModalOpen, setQuickModalOpen] = useState(false);
  const [practiceScriptContext, setPracticeScriptContext] =
    useState<PracticeScriptContext | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const {
    savedIds,
    masteredIds,
    feedbackHistory,
    toggleSaved,
    toggleMastered,
    addFeedbackRecord,
    removeFeedbackRecord,
    restoreState,
  } = useStudyStore();

  const handleTabSelect = useCallback((tab: AppTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const openQuickPractice = useCallback((script?: PracticeScriptContext) => {
    setPracticeScriptContext(script ?? null);
    setQuickModalOpen(true);
  }, []);

  const closeQuickPractice = useCallback(() => {
    setQuickModalOpen(false);
    setPracticeScriptContext(null);
  }, []);

  const showNotice = useCallback((msg: string) => {
    setToastMsg(msg);
  }, []);

  useEffect(() => {
    if (!toastMsg) return;
    const timer = window.setTimeout(() => setToastMsg(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMsg]);

  return (
    <div className="flex min-h-dvh flex-col bg-[#F8FAFC] text-[#0F172A]">
      {/* Strict 3-Zone Top Bar Contract (52px compact on mobile, standard on desktop) */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-[52px] max-w-[1280px] items-center justify-between gap-4 px-4 sm:h-auto sm:gap-8 sm:px-6 sm:py-3.5 lg:px-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleTabSelect("simulation")}
            className="font-editorial text-lg font-semibold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] sm:text-xl"
          >
            GraceVoice
          </button>

          {/* Zone 2: 4 Clean Single-line Text Navigation Links (Desktop) */}
          <nav
            className="hidden items-center gap-7 md:flex"
            aria-label="주요 학습 메뉴"
          >
            {NAV_ITEMS.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleTabSelect(item.id)}
                  className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8] ${
                    active
                      ? "text-[#1D4ED8]"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      className="absolute right-0 -bottom-[15px] left-0 h-0.5 bg-[#1D4ED8]"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: PWA Install (auto-hides if installed) + Primary CTA */}
          <div className="flex items-center gap-2 shrink-0">
            <PWAInstallButton compact />
            <button
              type="button"
              onClick={() => openQuickPractice()}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#1D4ED8] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1E40AF] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] whitespace-nowrap shrink-0 cursor-pointer sm:min-h-0 sm:px-4"
            >
              <Mic className="h-3.5 w-3.5 sm:hidden" />
              <span className="sm:hidden">녹음 연습</span>
              <span className="hidden sm:inline">바로 녹음 연습</span>
            </button>
          </div>
        </div>
      </header>

      {/* Automatic Offline Status Banner */}
      <OfflineIndicator />

      {/* Main Content Container */}
      <main className="mx-auto w-full max-w-[1280px] flex-1 px-4 pt-5 pb-24 sm:px-6 sm:pt-7 md:pb-8 lg:px-8">
        {/* Global Native Voice & Accent Switcher */}
        <VoiceControlBar />

        {activeTab === "simulation" && (
          <SimulationWorkspace
            onSaveFeedback={addFeedbackRecord}
            onNotify={showNotice}
          />
        )}

        {activeTab === "qa" && (
          <QALibraryWorkspace
            savedIds={savedIds}
            masteredIds={masteredIds}
            onToggleSaved={toggleSaved}
            onToggleMastered={toggleMastered}
            onSaveFeedback={addFeedbackRecord}
            onNotify={showNotice}
          />
        )}

        {activeTab === "training" && (
          <DomainTrainingWorkspace
            savedIds={savedIds}
            masteredIds={masteredIds}
            onToggleSaved={toggleSaved}
            onToggleMastered={toggleMastered}
            onSaveFeedback={addFeedbackRecord}
            onNotify={showNotice}
          />
        )}

        {activeTab === "notebook" && (
          <NotebookWorkspace
            savedIds={savedIds}
            masteredIds={masteredIds}
            feedbackHistory={feedbackHistory}
            onToggleSaved={toggleSaved}
            onRemoveFeedback={removeFeedbackRecord}
            onRestoreState={restoreState}
            onPracticeScript={(ctx) => openQuickPractice(ctx)}
            onOpenQuickPractice={() => openQuickPractice()}
            onNotify={showNotice}
          />
        )}
      </main>

      {/* Quiet Editorial Footer (padded above bottom nav on smartphones) */}
      <footer className="mt-8 border-t border-slate-200 bg-white pb-20 md:mt-12 md:pb-0">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-2 px-4 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:px-6 sm:py-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-editorial font-semibold text-slate-800">
              GraceVoice
            </span>
            <span aria-hidden="true">·</span>
            <span>영어·중국어·태국어·일본어 선교 회화 및 복음 전도 훈련 PWA</span>
          </div>
          <span>기본 회화 · 전도 · 기도 · 성경공부 · 설교</span>
        </div>
      </footer>

      {/* Fixed Thumb-Friendly Mobile Bottom Navigation Bar (< md) */}
      <nav
        className="fixed right-0 bottom-0 left-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur-md pb-safe md:hidden"
        aria-label="모바일 하단 학습 메뉴"
      >
        <div className="grid h-[60px] grid-cols-4 items-center">
          {NAV_ITEMS.map((item) => {
            const active = activeTab === item.id;
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleTabSelect(item.id)}
                aria-current={active ? "page" : undefined}
                className={`relative flex h-full min-h-[44px] flex-col items-center justify-center gap-1 px-1 transition-colors active:scale-[0.97] ${
                  active ? "text-[#1D4ED8]" : "text-slate-500 hover:text-slate-800"
                }`}
              >
                {active && (
                  <span
                    className="absolute top-0 right-4 left-4 h-0.5 rounded-full bg-[#1D4ED8]"
                    aria-hidden="true"
                  />
                )}
                <Icon
                  className="h-5 w-5"
                  strokeWidth={active ? 2.25 : 1.75}
                  aria-hidden="true"
                />
                <span
                  className={`text-[11px] leading-none tracking-tight whitespace-nowrap ${
                    active ? "font-semibold" : "font-medium"
                  }`}
                >
                  {item.mobileLabel}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Quick Recording Practice Modal */}
      <QuickPracticeModal
        isOpen={quickModalOpen}
        onClose={closeQuickPractice}
        onSaveFeedback={addFeedbackRecord}
        onNotify={showNotice}
        initialScriptContext={practiceScriptContext}
      />

      {/* Subtle Toast Notice (positioned above mobile bottom tab bar) */}
      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-4 bottom-20 left-4 z-50 rounded-xl bg-slate-900 px-4 py-3 text-center text-xs font-medium text-white shadow-lg sm:right-5 sm:left-auto sm:text-left md:bottom-5"
        >
          {toastMsg}
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <VoiceSettingsProvider>
      <GraceVoiceShell />
    </VoiceSettingsProvider>
  );
}
