"use client";

import { useState } from "react";

interface MoodSelectorProps {
  onSelect: (mood: "great" | "good" | "okay" | "tough") => void;
  selected?: "great" | "good" | "okay" | "tough";
}

const MOODS = [
  { key: "great" as const, emoji: "\uD83D\uDE04", label: "Great!" },
  { key: "good" as const, emoji: "\uD83D\uDE0A", label: "Good" },
  { key: "okay" as const, emoji: "\uD83D\uDE10", label: "Okay" },
  { key: "tough" as const, emoji: "\uD83D\uDE14", label: "Tough" },
];

export default function MoodSelector({ onSelect, selected }: MoodSelectorProps) {
  const [hoveredMood, setHoveredMood] = useState<string | null>(null);

  return (
    <div className="text-center space-y-2">
      <p className="font-display text-sm text-nora-text-light">
        How are you feeling today?
      </p>
      <div className="flex justify-center gap-3">
        {MOODS.map((mood) => (
          <button
            key={mood.key}
            onClick={() => onSelect(mood.key)}
            onMouseEnter={() => setHoveredMood(mood.key)}
            onMouseLeave={() => setHoveredMood(null)}
            className={`flex flex-col items-center gap-1 p-3 rounded-bubbly transition-all duration-200 ${
              selected === mood.key
                ? "bg-nora-lavender scale-110 shadow-soft"
                : "hover:bg-nora-lavender/30 hover:scale-105"
            }`}
          >
            <span className="text-3xl">{mood.emoji}</span>
            <span
              className={`text-xs font-medium ${
                selected === mood.key || hoveredMood === mood.key
                  ? "text-nora-text"
                  : "text-nora-text-light"
              }`}
            >
              {mood.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
