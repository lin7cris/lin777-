"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Moon,
  Pause,
  Play,
  Square,
  Sun,
  Type,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";

type ReaderPanelProps = {
  novelTitle: string;
  chapterTitle: string;
  paragraphs: string[];
  speechText: string;
  backHref: string;
  previousHref: string | null;
  nextHref: string | null;
};

export function ReaderPanel({
  novelTitle,
  chapterTitle,
  paragraphs,
  speechText,
  backHref,
  previousHref,
  nextHref,
}: ReaderPanelProps) {
  const [fontSize, setFontSize] = useState(19);
  const [nightMode, setNightMode] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [paused, setPaused] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(true);

  const articleStyle = useMemo(
    () => ({ fontSize: `${fontSize}px` }),
    [fontSize],
  );

  useEffect(() => {
    setSpeechSupported("speechSynthesis" in window);
    return () => {
      window.speechSynthesis?.cancel();
    };
  }, []);

  function startOrStopSpeech() {
    if (!speechSupported) return;

    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      setPaused(false);
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(speechText);
    utterance.lang = "zh-CN";
    utterance.rate = 0.92;
    utterance.pitch = 1;
    utterance.onend = () => {
      setSpeaking(false);
      setPaused(false);
    };
    utterance.onerror = () => {
      setSpeaking(false);
      setPaused(false);
    };

    window.speechSynthesis.speak(utterance);
    setSpeaking(true);
    setPaused(false);
  }

  function togglePause() {
    if (!speechSupported || !speaking) return;

    if (paused) {
      window.speechSynthesis.resume();
      setPaused(false);
    } else {
      window.speechSynthesis.pause();
      setPaused(true);
    }
  }

  return (
    <main
      className={[
        "min-h-screen transition-colors",
        nightMode
          ? "bg-[#111512] text-[#ece7dc]"
          : "bg-[var(--paper)] text-[var(--ink)]",
      ].join(" ")}
    >
      <div className="mx-auto flex w-full max-w-[1180px] flex-col px-5 py-4 sm:px-8 lg:px-10">
        <header
          className={[
            "sticky top-0 z-10 -mx-5 border-b px-5 py-3 backdrop-blur sm:-mx-8 sm:px-8 lg:-mx-10 lg:px-10",
            nightMode
              ? "border-[#2c352e] bg-[#111512]/90"
              : "border-[var(--line)] bg-[var(--paper)]/90",
          ].join(" ")}
        >
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <Link
              href={backHref}
              className="inline-flex items-center gap-2 text-sm opacity-80 hover:opacity-100"
            >
              <ArrowLeft aria-hidden="true" size={16} />
              返回目录
            </Link>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setFontSize((size) => Math.max(16, size - 1))}
                className="reader-control"
                title="减小字体"
              >
                <Type aria-hidden="true" size={16} />
                A-
              </button>
              <button
                type="button"
                onClick={() => setFontSize((size) => Math.min(26, size + 1))}
                className="reader-control"
                title="增大字体"
              >
                <Type aria-hidden="true" size={18} />
                A+
              </button>
              <button
                type="button"
                onClick={() => setNightMode((value) => !value)}
                className="reader-control"
                title={nightMode ? "切换日间模式" : "切换夜间模式"}
              >
                {nightMode ? (
                  <Sun aria-hidden="true" size={17} />
                ) : (
                  <Moon aria-hidden="true" size={17} />
                )}
                {nightMode ? "日间" : "夜间"}
              </button>
              <button
                type="button"
                onClick={startOrStopSpeech}
                disabled={!speechSupported}
                className="reader-control disabled:cursor-not-allowed disabled:opacity-50"
                title="语音朗读"
              >
                {speaking ? (
                  <Square aria-hidden="true" size={16} />
                ) : (
                  <Play aria-hidden="true" size={16} />
                )}
                {speaking ? "停止" : "朗读"}
              </button>
              <button
                type="button"
                onClick={togglePause}
                disabled={!speaking}
                className="reader-control disabled:cursor-not-allowed disabled:opacity-50"
                title={paused ? "继续朗读" : "暂停朗读"}
              >
                {paused ? (
                  <Play aria-hidden="true" size={16} />
                ) : (
                  <Pause aria-hidden="true" size={16} />
                )}
                {paused ? "继续" : "暂停"}
              </button>
            </div>
          </div>
        </header>

        <article className="mx-auto w-full max-w-[820px] py-10 sm:py-14">
          <p className="text-center text-sm opacity-70">{novelTitle}</p>
          <h1 className="mt-3 text-center text-3xl font-semibold leading-tight sm:text-4xl">
            {chapterTitle}
          </h1>

          <div
            className="reader-content mt-10 leading-[2.05]"
            style={articleStyle}
          >
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </article>

        <nav className="mx-auto mb-10 grid w-full max-w-[820px] grid-cols-3 gap-3 text-sm">
          {previousHref ? (
            <Link className="reader-nav" href={previousHref}>
              <ChevronLeft aria-hidden="true" size={16} />
              上一章
            </Link>
          ) : (
            <span className="reader-nav-disabled">上一章</span>
          )}
          <Link className="reader-nav justify-center" href={backHref}>
            返回目录
          </Link>
          {nextHref ? (
            <Link className="reader-nav justify-end" href={nextHref}>
              下一章
              <ChevronRight aria-hidden="true" size={16} />
            </Link>
          ) : (
            <span className="reader-nav-disabled justify-end">下一章</span>
          )}
        </nav>
      </div>
    </main>
  );
}
