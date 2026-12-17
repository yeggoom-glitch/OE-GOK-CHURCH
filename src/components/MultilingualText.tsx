import { Fragment, type ReactNode } from "react";
import { useVoiceSettings } from "../contexts/VoiceSettingsContext";
import type { StudyLanguage } from "../types";

export function stripRubyMarkup(text: string): string {
  return text.replace(/\[[^\]\r\n]+\]/g, "").replace(/\s+([一-龯々ヶ])/g, "$1").trim();
}

function renderJapaneseRuby(annotated: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  // Match kanji base (with optional leading boundary space) followed by [reading]
  const regex = / ?([一-龯々ヶ]+)\[([^\]]+)\]/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyIdx = 0;

  while ((match = regex.exec(annotated)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(
        <Fragment key={`t-${keyIdx++}`}>
          {annotated.slice(lastIndex, match.index)}
        </Fragment>
      );
    }
    const base = match[1];
    const reading = match[2];
    nodes.push(
      <ruby key={`r-${keyIdx++}`}>
        {base}
        <rt>{reading}</rt>
      </ruby>
    );
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < annotated.length) {
    nodes.push(
      <Fragment key={`t-${keyIdx++}`}>{annotated.slice(lastIndex)}</Fragment>
    );
  }

  return nodes;
}

interface MultilingualTextProps {
  text: string;
  pronunciation?: string;
  language?: StudyLanguage;
  className?: string;
  pronunciationClassName?: string;
  inverted?: boolean;
  forceShowPronunciation?: boolean;
}

export function MultilingualText({
  text,
  pronunciation,
  language: overrideLanguage,
  className = "",
  pronunciationClassName = "",
  inverted = false,
  forceShowPronunciation,
}: MultilingualTextProps) {
  const { language: globalLanguage, showPronunciation: globalShow } =
    useVoiceSettings();

  const lang = overrideLanguage ?? globalLanguage;
  const shouldShow =
    forceShowPronunciation !== undefined ? forceShowPronunciation : globalShow;

  // Japanese inline Furigana (<ruby><rt>)
  if (lang === "ja") {
    const rubySource =
      pronunciation && pronunciation.includes("[")
        ? pronunciation
        : text.includes("[")
          ? text
          : null;

    if (shouldShow && rubySource) {
      return (
        <span
          className={`ruby-text block ${className}`}
          lang="ja"
        >
          {renderJapaneseRuby(rubySource)}
        </span>
      );
    }

    return (
      <span className={`block ${className}`} lang="ja">
        {stripRubyMarkup(text)}
      </span>
    );
  }

  // Chinese (Pinyin with tone marks) & Thai (Phonetic romanization)
  if ((lang === "zh" || lang === "th") && shouldShow && pronunciation) {
    return (
      <span className="block">
        <span className={`block ${className}`} lang={lang}>
          {text}
        </span>
        <span
          className={`mt-1 block text-[12.5px] sm:text-[13px] font-medium leading-relaxed tracking-normal ${
            inverted ? "text-blue-100/95" : "text-[#1D4ED8]/85"
          } ${pronunciationClassName}`}
        >
          {pronunciation}
        </span>
      </span>
    );
  }

  return (
    <span className={`block ${className}`} lang={lang}>
      {stripRubyMarkup(text)}
    </span>
  );
}
