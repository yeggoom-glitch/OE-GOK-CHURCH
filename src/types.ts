export type AppTab = "simulation" | "qa" | "training" | "notebook";

export type StudyLanguage = "en" | "zh" | "th" | "ja";

export type TtsEngine = "auto" | "gemini" | "google_cloud" | "elevenlabs";

export interface AvailableTtsEngines {
  gemini: boolean;
  google_cloud: boolean;
  elevenlabs: boolean;
}

export type MinistryDomain =
  | "conversation"
  | "evangelism"
  | "prayer"
  | "bible_study"
  | "preaching";

export type RoleLevel = "short_term" | "youth" | "pastor";

export type QACategory =
  | "hard_questions"
  | "gospel_core"
  | "invitation"
  | "prayer_care"
  | "bible_study";

export interface CorrectionItem {
  original: string;
  improved: string;
  reasonKo: string;
}

export interface CoachingFeedback {
  overallSummaryKo: string;
  correctedVersion: string;
  correctedPronunciation?: string;
  nativeMissionAlternative: string;
  nativeAlternativePronunciation?: string;
  naturalnessScore: number;
  clarityScore: number;
  warmthScore: number;
  grammarAccuracyScore: number;
  corrections: CorrectionItem[];
  pronunciationAndDeliveryTipsKo: string[];
  culturalNuanceKo: string;
}

export interface SimulationHint {
  english: string;
  pronunciation?: string;
  korean: string;
  strategyKo: string;
}

export interface SimulationScenario {
  id: string;
  language?: StudyLanguage;
  title: string;
  subtitleKo: string;
  domain: MinistryDomain;
  level: RoleLevel;
  levelLabelKo: string;
  locationKo: string;
  personaName: string;
  personaRole: string;
  personaBackground: string;
  voiceName: "Kore" | "Puck" | "Charon" | "Fenrir" | "Zephyr";
  voiceStyle: string;
  missionGoal: string;
  openingEn: string;
  openingPronunciation?: string;
  openingKo: string;
  initialMoodKo: string;
  initialHints: SimulationHint[];
  imageUrl: string;
}

export interface SimulationTurnMessage {
  id: string;
  role: "partner" | "user";
  textEn: string;
  pronunciation?: string;
  textKo?: string;
  moodLabelKo?: string;
  coaching?: CoachingFeedback;
  timestamp: number;
}

export interface QAStep {
  labelKo: string;
  english: string;
  pronunciation?: string;
  korean: string;
}

export interface GospelQAItem {
  id: string;
  language?: StudyLanguage;
  category: QACategory;
  categoryLabelKo: string;
  level: RoleLevel;
  levelLabelKo: string;
  questionEn: string;
  questionPronunciation?: string;
  questionKo: string;
  situationKo: string;
  steps: {
    empathize: QAStep;
    shareTruth: QAStep;
    inviteQuestion: QAStep;
  };
  fullNaturalResponseEn: string;
  fullNaturalResponsePronunciation?: string;
  avoidLiteralNoteKo: string;
  scriptureRef: string;
  keyExpressions: Array<{
    phrase: string;
    pronunciation?: string;
    meaningKo: string;
  }>;
}

export interface MinistryPhrase {
  id: string;
  language?: StudyLanguage;
  domain: MinistryDomain;
  level: RoleLevel;
  titleKo: string;
  english: string;
  pronunciation?: string;
  korean: string;
  blankWord: string;
  fieldContextKo: string;
  phoneticStressTipKo: string;
  scriptureRef?: string;
}

export interface SavedFeedbackRecord {
  id: string;
  createdAt: number;
  language?: StudyLanguage;
  sourceType: "simulation" | "qa" | "training" | "free_practice";
  contextTitle: string;
  domainLabelKo: string;
  transcript: string;
  feedback: CoachingFeedback;
}

export type DriveFileKind = "backup" | "doc" | "script" | "text";

export interface DriveFileItem {
  id: string;
  name: string;
  mimeType: string;
  modifiedTime: string;
  sizeBytes?: number;
  webViewLink?: string;
  kind: DriveFileKind;
  scriptDomain?: MinistryDomain;
  scriptTitle?: string;
}

export interface StudyBackupSnapshot {
  version: number;
  appName: "GraceVoice";
  exportedAt: string;
  savedIds: string[];
  masteredIds: string[];
  feedbackHistory: SavedFeedbackRecord[];
}

export interface PracticeScriptContext {
  domain: MinistryDomain;
  title: string;
  scriptText: string;
}

export type VoiceGender = "female" | "male";

export type VoiceAccent = "us" | "uk";

export type TtsVoiceName = "Kore" | "Zephyr" | "Charon" | "Fenrir" | "Puck";

export interface VoicePreset {
  voiceName: TtsVoiceName;
  gender: VoiceGender;
  labelKo: string;
  toneKo: string;
}
