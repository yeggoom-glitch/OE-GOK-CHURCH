import { useEffect, useMemo, useRef, useState } from "react";
import {
  BookOpen,
  Eye,
  EyeOff,
  Lightbulb,
  MessageSquare,
  RotateCcw,
  Target,
} from "lucide-react";
import { useVoiceSettings } from "../contexts/VoiceSettingsContext";
import { DOMAIN_META } from "../data/curriculum";
import {
  getLanguageMeta,
  getScenariosByLanguage,
} from "../data/multilingualCurriculum";
import type { RecordedAudioResult } from "../hooks/useVoiceRecorder";
import { requestSimulationTurn } from "../services/api";
import type {
  CoachingFeedback,
  SavedFeedbackRecord,
  SimulationHint,
  SimulationScenario,
  SimulationTurnMessage,
} from "../types";
import { AudioListenButton } from "./AudioListenButton";
import { CoachingFeedbackPanel } from "./CoachingFeedbackPanel";
import { MultilingualText } from "./MultilingualText";
import { VoiceInputBar } from "./VoiceInputBar";

interface SimulationWorkspaceProps {
  onSaveFeedback: (
    record: Omit<SavedFeedbackRecord, "id" | "createdAt">
  ) => void;
  onNotify: (msg: string) => void;
}

interface SessionState {
  messages: SimulationTurnMessage[];
  hints: SimulationHint[];
  latestCoaching: {
    transcript: string;
    feedback: CoachingFeedback;
    localAudioUrl?: string | null;
  } | null;
}

function createInitialSession(scenario: SimulationScenario): SessionState {
  return {
    messages: [
      {
        id: `open-${scenario.id}`,
        role: "partner",
        textEn: scenario.openingEn,
        pronunciation: scenario.openingPronunciation,
        textKo: scenario.openingKo,
        moodLabelKo: scenario.initialMoodKo,
        timestamp: Date.now(),
      },
    ],
    hints: scenario.initialHints,
    latestCoaching: null,
  };
}

export function SimulationWorkspace({
  onSaveFeedback,
  onNotify,
}: SimulationWorkspaceProps) {
  const { language } = useVoiceSettings();
  const langMeta = getLanguageMeta(language);
  const scenarios = useMemo(
    () => getScenariosByLanguage(language),
    [language]
  );

  const [activeScenarioId, setActiveScenarioId] = useState<string>(
    scenarios[0].id
  );
  const [sessions, setSessions] = useState<Record<string, SessionState>>(() => {
    const initial: Record<string, SessionState> = {};
    for (const s of scenarios) {
      initial[s.id] = createInitialSession(s);
    }
    return initial;
  });

  const [showTranslations, setShowTranslations] = useState(true);
  const [rightTab, setRightTab] = useState<"coaching" | "hints">("hints");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [imgFailed, setImgFailed] = useState<Record<string, boolean>>({});
  const scrollRef = useRef<HTMLDivElement | null>(null);

  // Sync active scenario when switching language
  useEffect(() => {
    setActiveScenarioId(scenarios[0].id);
    setSessions((prev) => {
      const next = { ...prev };
      for (const s of scenarios) {
        if (!next[s.id]) {
          next[s.id] = createInitialSession(s);
        }
      }
      return next;
    });
    setErrorMsg(null);
    setRightTab("hints");
  }, [scenarios]);

  const scenario =
    scenarios.find((s) => s.id === activeScenarioId) || scenarios[0];
  const session = sessions[scenario.id] || createInitialSession(scenario);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [session.messages.length, activeScenarioId]);

  const handleResetScenario = () => {
    setSessions((prev) => ({
      ...prev,
      [scenario.id]: createInitialSession(scenario),
    }));
    setRightTab("hints");
    setErrorMsg(null);
    onNotify("시뮬레이션 대화를 처음부터 다시 시작합니다.");
  };

  const runTurn = async (payload: {
    audioBase64?: string;
    mimeType?: string;
    textInput?: string;
    localAudioUrl?: string;
  }) => {
    setIsSubmitting(true);
    setErrorMsg(null);

    try {
      const history = session.messages.map((m) => ({
        role: m.role,
        text: m.textEn,
      }));

      const res = await requestSimulationTurn({
        scenario: {
          title: scenario.title,
          personaName: scenario.personaName,
          personaRole: scenario.personaRole,
          personaBackground: scenario.personaBackground,
          missionGoal: scenario.missionGoal,
          difficulty: scenario.levelLabelKo,
        },
        history,
        audioBase64: payload.audioBase64,
        mimeType: payload.mimeType,
        textInput: payload.textInput,
        language,
      });

      const userMsg: SimulationTurnMessage = {
        id: `u-${Date.now()}`,
        role: "user",
        textEn: res.userTranscript,
        coaching: res.coaching,
        timestamp: Date.now(),
      };

      const partnerMsg: SimulationTurnMessage = {
        id: `p-${Date.now() + 1}`,
        role: "partner",
        textEn: res.partnerReplyEn,
        pronunciation: res.partnerReplyPronunciation || undefined,
        textKo: res.partnerReplyKo,
        moodLabelKo: res.partnerMoodLabelKo,
        timestamp: Date.now() + 1,
      };

      setSessions((prev) => ({
        ...prev,
        [scenario.id]: {
          messages: [
            ...(prev[scenario.id]?.messages || createInitialSession(scenario).messages),
            userMsg,
            partnerMsg,
          ],
          hints: res.nextHints?.length ? res.nextHints : scenario.initialHints,
          latestCoaching: {
            transcript: res.userTranscript,
            feedback: res.coaching,
            localAudioUrl: payload.localAudioUrl || null,
          },
        },
      }));

      setRightTab("coaching");
      onSaveFeedback({
        language,
        sourceType: "simulation",
        contextTitle: `${scenario.title} (${scenario.personaName})`,
        domainLabelKo: `${langMeta.labelKo} · ${DOMAIN_META[scenario.domain].labelKo}`,
        transcript: res.userTranscript,
        feedback: res.coaching,
      });
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "응답 처리 중 오류가 발생했습니다."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAudioSubmit = async (recording: RecordedAudioResult) => {
    await runTurn({
      audioBase64: recording.audioBase64,
      mimeType: recording.mimeType,
      localAudioUrl: recording.localUrl,
    });
  };

  const handleTextSubmit = async (text: string) => {
    await runTurn({ textInput: text });
  };

  const selectHistoricalCoaching = (msg: SimulationTurnMessage) => {
    if (!msg.coaching) return;
    setSessions((prev) => ({
      ...prev,
      [scenario.id]: {
        ...(prev[scenario.id] || createInitialSession(scenario)),
        latestCoaching: {
          transcript: msg.textEn,
          feedback: msg.coaching!,
          localAudioUrl: null,
        },
      },
    }));
    setRightTab("coaching");
  };

  return (
    <div className="space-y-8">
      {/* Intro & Scenario Selector Strip */}
      <section className="space-y-4">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-[#1D4ED8]">
              실전 {langMeta.labelKo} 복음 전도 시뮬레이션 · 음성 녹음 및 실시간 AI 교정
            </p>
            <h1 className="font-editorial text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
              {langMeta.labelKo}권 현지인과의 복음 대화를 미리 연습하세요
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-slate-600">
              실제 선교 현장에서 자주 만나는 질문과 대화 상황을 선택하고{" "}
              {langMeta.labelKo}로 직접 말해 보세요. 상대방의 자연스러운 반응과
              함께 어조·문법·현지 표현 교정을 즉시 받을 수 있습니다.
            </p>
          </div>
        </div>

        {/* Scenario Selector Tabs */}
        <div
          className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-1 no-scrollbar sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3"
          role="tablist"
          aria-label="시뮬레이션 시나리오 선택"
        >
          {scenarios.map((item) => {
            const active = item.id === scenario.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveScenarioId(item.id);
                  setErrorMsg(null);
                  const existing = sessions[item.id];
                  setRightTab(existing?.latestCoaching ? "coaching" : "hints");
                }}
                className={`group flex w-[82vw] max-w-[300px] shrink-0 snap-start flex-col justify-between rounded-xl border p-4 text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] sm:w-auto sm:max-w-none sm:shrink ${
                  active
                    ? "border-[#1D4ED8] bg-white shadow-xs"
                    : "border-slate-200 bg-white/70 hover:border-slate-300 hover:bg-white"
                }`}
              >
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span
                      className={active ? "font-semibold text-[#1D4ED8]" : ""}
                    >
                      {DOMAIN_META[item.domain].labelKo}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{item.levelLabelKo}</span>
                  </div>
                  <h2 className="font-sans text-sm font-semibold text-slate-900">
                    {item.title}
                  </h2>
                  <p className="line-clamp-2 text-xs leading-relaxed text-slate-600">
                    {item.subtitleKo}
                  </p>
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2.5 text-xs text-slate-500">
                  <span>대화 상대: {item.personaName}</span>
                  <span>{item.locationKo}</span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Two-Zone Sandbox Layout */}
      <section className="grid items-start gap-6 lg:grid-cols-12">
        {/* LEFT ZONE: Interactive Dialogue Stage */}
        <div className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white lg:col-span-7">
          {/* Scenario Context Banner */}
          <div className="grid items-stretch border-b border-slate-200 sm:grid-cols-12">
            <div className="flex flex-col justify-between space-y-3 p-5 sm:col-span-8">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="font-medium text-slate-700">
                    {scenario.personaName}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{scenario.personaRole}</span>
                  <span aria-hidden="true">·</span>
                  <span>{scenario.locationKo}</span>
                </div>
                <h2 className="font-editorial text-xl font-semibold text-slate-900">
                  {scenario.title}
                </h2>
              </div>

              <div className="flex items-start gap-2 text-xs leading-relaxed text-slate-600">
                <Target className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1D4ED8]" />
                <span>
                  <strong className="font-semibold text-slate-800">
                    훈련 목표:
                  </strong>{" "}
                  {scenario.missionGoal}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setShowTranslations((v) => !v)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-medium text-slate-600 transition-colors hover:text-slate-900 whitespace-nowrap cursor-pointer sm:min-h-0"
                >
                  {showTranslations ? (
                    <EyeOff className="h-3.5 w-3.5" />
                  ) : (
                    <Eye className="h-3.5 w-3.5" />
                  )}
                  <span>
                    {showTranslations ? "한국어 해석 숨기기" : "한국어 해석 보기"}
                  </span>
                </button>
                <span className="text-slate-300" aria-hidden="true">
                  |
                </span>
                <button
                  type="button"
                  onClick={handleResetScenario}
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-medium text-slate-600 transition-colors hover:text-slate-900 whitespace-nowrap cursor-pointer sm:min-h-0"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>대화 초기화</span>
                </button>
              </div>
            </div>

            <div className="relative min-h-[150px] bg-slate-100 sm:col-span-4">
              {!imgFailed[scenario.id] ? (
                <img
                  src={scenario.imageUrl}
                  alt={`${scenario.locationKo} 시뮬레이션 배경`}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setImgFailed((prev) => ({ ...prev, [scenario.id]: true }))
                  }
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 p-4 text-center text-xs text-slate-500">
                  <BookOpen className="mb-1.5 h-5 w-5 text-slate-400" />
                  <span>{scenario.locationKo}</span>
                </div>
              )}
            </div>
          </div>

          {/* Conversation Timeline */}
          <div
            ref={scrollRef}
            className="max-h-[440px] min-h-[280px] space-y-5 overflow-y-auto bg-[#F8FAFC]/60 p-4 sm:max-h-[470px] sm:min-h-[320px] sm:p-5"
          >
            {session.messages.map((msg) => {
              const isPartner = msg.role === "partner";
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isPartner ? "items-start" : "items-end"}`}
                >
                  <div className="mb-1.5 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-slate-700">
                      {isPartner ? scenario.personaName : "나 (선교사·학습자)"}
                    </span>
                    {isPartner && msg.moodLabelKo && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{msg.moodLabelKo}</span>
                      </>
                    )}
                    {!isPartner && msg.coaching && (
                      <>
                        <span aria-hidden="true">·</span>
                        <button
                          type="button"
                          onClick={() => selectHistoricalCoaching(msg)}
                          className="font-medium text-[#1D4ED8] hover:underline cursor-pointer"
                        >
                          교정 결과 보기 (자연스러움{" "}
                          {msg.coaching.naturalnessScore}점)
                        </button>
                      </>
                    )}
                  </div>

                  <div
                    className={`max-w-[94%] rounded-2xl px-4 py-3.5 sm:max-w-[90%] ${
                      isPartner
                        ? "border border-slate-200 bg-white text-slate-900"
                        : "bg-[#0F172A] text-white"
                    }`}
                  >
                    <MultilingualText
                      text={msg.textEn}
                      pronunciation={msg.pronunciation}
                      language={language}
                      inverted={!isPartner}
                      className="text-[15px] leading-relaxed"
                    />
                    {isPartner && showTranslations && msg.textKo && (
                      <p className="mt-2.5 border-t border-slate-100 pt-2.5 text-xs leading-relaxed text-slate-500">
                        {msg.textKo}
                      </p>
                    )}

                    {isPartner && (
                      <div className="mt-3 flex items-center justify-between gap-2 pt-1">
                        <AudioListenButton
                          text={msg.textEn}
                          language={language}
                          voiceName={scenario.voiceName}
                          style={scenario.voiceStyle}
                          label={`${scenario.personaName} 음성 듣기`}
                          showSlowOption
                          compact
                        />
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {isSubmitting && (
              <div className="flex items-start">
                <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-xs text-slate-600">
                  음성을 전사하고 {scenario.personaName}의 {langMeta.labelKo}{" "}
                  응답과 교정 피드백을 생성하고 있습니다...
                </div>
              </div>
            )}
          </div>

          {/* Input & Recording Dock */}
          <div className="border-t border-slate-200 bg-white p-4 sm:p-5">
            {errorMsg && (
              <div className="mb-3 rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-3.5 py-2.5 text-xs text-[#B91C1C]">
                {errorMsg}
              </div>
            )}
            <VoiceInputBar
              onSubmitAudio={handleAudioSubmit}
              onSubmitText={handleTextSubmit}
              isSubmitting={isSubmitting}
              recordLabel={`내 ${langMeta.labelKo} 답변 녹음`}
              submitTextLabel="답변 보내기"
              placeholder={`${scenario.personaName}에게 건넬 ${langMeta.labelKo} 문장을 입력해 보세요...`}
            />
          </div>
        </div>

        {/* RIGHT ZONE: Real-Time Coaching & Progressive Hints Deck */}
        <aside className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 lg:col-span-5">
          {/* Segmented Control */}
          <div className="mb-5 flex items-center gap-1 rounded-xl bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => setRightTab("coaching")}
              className={`flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer sm:min-h-0 ${
                rightTab === "coaching"
                  ? "bg-white text-slate-900 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <MessageSquare className="h-3.5 w-3.5" />
              <span>실시간 발화 교정</span>
            </button>
            <button
              type="button"
              onClick={() => setRightTab("hints")}
              className={`flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer sm:min-h-0 ${
                rightTab === "hints"
                  ? "bg-white text-slate-900 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Lightbulb className="h-3.5 w-3.5" />
              <span>추천 응답 힌트</span>
            </button>
          </div>

          {rightTab === "coaching" ? (
            session.latestCoaching ? (
              <CoachingFeedbackPanel
                transcript={session.latestCoaching.transcript}
                feedback={session.latestCoaching.feedback}
                language={language}
                localAudioUrl={session.latestCoaching.localAudioUrl}
                compact
              />
            ) : (
              <div className="space-y-3 py-10 text-center">
                <p className="text-sm font-semibold text-slate-800">
                  아직 녹음된 답변이 없습니다
                </p>
                <p className="mx-auto max-w-xs text-xs leading-relaxed text-slate-500">
                  좌측 대화창에서 <strong>내 {langMeta.labelKo} 답변 녹음</strong>
                  을 눌러 말하면 자연스러움·어조·문법 교정과 현지 선교 추천
                  표현이 여기에 표시됩니다.
                </p>
                <button
                  type="button"
                  onClick={() => setRightTab("hints")}
                  className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8] hover:underline cursor-pointer"
                >
                  먼저 추천 응답 힌트 살펴보기
                </button>
              </div>
            )
          ) : (
            <div className="space-y-4">
              <div className="space-y-1">
                <h3 className="text-sm font-semibold text-slate-900">
                  이 상황에서 이렇게 이어가 보세요
                </h3>
                <p className="text-xs leading-relaxed text-slate-500">
                  원어민 음성을 먼저 듣고 억양과 발음 표기를 익힌 뒤, 자신만의
                  언어로 조금 바꿔 녹음해 보셔도 좋습니다.
                </p>
              </div>

              <div className="divide-y divide-slate-200 rounded-xl border border-slate-200">
                {session.hints.map((hint, idx) => (
                  <div key={idx} className="space-y-2.5 p-4">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-[#1D4ED8]">
                        0{idx + 1}. {hint.strategyKo}
                      </span>
                      <AudioListenButton
                        text={hint.english}
                        language={language}
                        label="듣기"
                        compact
                      />
                    </div>
                    <MultilingualText
                      text={hint.english}
                      pronunciation={hint.pronunciation}
                      language={language}
                      className="font-editorial text-[15px] leading-relaxed text-slate-900"
                    />
                    <p className="text-xs leading-relaxed text-slate-600">
                      {hint.korean}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </aside>
      </section>
    </div>
  );
}
