import { useCallback, useEffect, useState } from "react";
import type { SavedFeedbackRecord } from "../types";

const STORAGE_KEY = "gracevoice_study_state_v1";

interface StudyState {
  savedIds: string[];
  masteredIds: string[];
  feedbackHistory: SavedFeedbackRecord[];
}

const DEFAULT_STATE: StudyState = {
  savedIds: [],
  masteredIds: [],
  feedbackHistory: [],
};

function loadInitialState(): StudyState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<StudyState>;
    return {
      savedIds: Array.isArray(parsed.savedIds) ? parsed.savedIds : [],
      masteredIds: Array.isArray(parsed.masteredIds) ? parsed.masteredIds : [],
      feedbackHistory: Array.isArray(parsed.feedbackHistory) ? parsed.feedbackHistory : [],
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function useStudyStore() {
  const [state, setState] = useState<StudyState>(() => loadInitialState());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors gracefully
    }
  }, [state]);

  const toggleSaved = useCallback((id: string) => {
    setState((prev) => {
      const exists = prev.savedIds.includes(id);
      return {
        ...prev,
        savedIds: exists ? prev.savedIds.filter((item) => item !== id) : [id, ...prev.savedIds],
      };
    });
  }, []);

  const toggleMastered = useCallback((id: string) => {
    setState((prev) => {
      const exists = prev.masteredIds.includes(id);
      return {
        ...prev,
        masteredIds: exists
          ? prev.masteredIds.filter((item) => item !== id)
          : [id, ...prev.masteredIds],
      };
    });
  }, []);

  const addFeedbackRecord = useCallback((record: Omit<SavedFeedbackRecord, "id" | "createdAt">) => {
    const fullRecord: SavedFeedbackRecord = {
      ...record,
      id: `fb-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      createdAt: Date.now(),
    };
    setState((prev) => ({
      ...prev,
      feedbackHistory: [fullRecord, ...prev.feedbackHistory].slice(0, 40),
    }));
    return fullRecord;
  }, []);

  const removeFeedbackRecord = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      feedbackHistory: prev.feedbackHistory.filter((item) => item.id !== id),
    }));
  }, []);

  const clearFeedbackHistory = useCallback(() => {
    setState((prev) => ({
      ...prev,
      feedbackHistory: [],
    }));
  }, []);

  const restoreState = useCallback(
    (
      incoming: {
        savedIds: string[];
        masteredIds: string[];
        feedbackHistory: SavedFeedbackRecord[];
      },
      mode: "replace" | "merge" = "replace"
    ) => {
      setState((prev) => {
        if (mode === "replace") {
          return {
            savedIds: Array.from(new Set(incoming.savedIds)),
            masteredIds: Array.from(new Set(incoming.masteredIds)),
            feedbackHistory: [...incoming.feedbackHistory]
              .sort((a, b) => b.createdAt - a.createdAt)
              .slice(0, 60),
          };
        }

        const mergedSaved = Array.from(
          new Set([...incoming.savedIds, ...prev.savedIds])
        );
        const mergedMastered = Array.from(
          new Set([...incoming.masteredIds, ...prev.masteredIds])
        );
        const existingIds = new Set(prev.feedbackHistory.map((item) => item.id));
        const combinedHistory = [
          ...prev.feedbackHistory,
          ...incoming.feedbackHistory.filter((item) => !existingIds.has(item.id)),
        ]
          .sort((a, b) => b.createdAt - a.createdAt)
          .slice(0, 60);

        return {
          savedIds: mergedSaved,
          masteredIds: mergedMastered,
          feedbackHistory: combinedHistory,
        };
      });
    },
    []
  );

  return {
    savedIds: state.savedIds,
    masteredIds: state.masteredIds,
    feedbackHistory: state.feedbackHistory,
    toggleSaved,
    toggleMastered,
    addFeedbackRecord,
    removeFeedbackRecord,
    clearFeedbackHistory,
    restoreState,
  };
}
