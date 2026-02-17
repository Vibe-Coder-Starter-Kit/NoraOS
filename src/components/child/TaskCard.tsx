"use client";

import { useState } from "react";
import { Task, TASK_CATEGORY_CONFIG } from "@/lib/types";

interface TaskCardProps {
  task: Task;
  onComplete: (taskId: string) => void;
}

export default function TaskCard({ task, onComplete }: TaskCardProps) {
  const [showCelebration, setShowCelebration] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const config = TASK_CATEGORY_CONFIG[task.category];

  const handleComplete = () => {
    if (task.isCompleted || isAnimating) return;
    setIsAnimating(true);
    setShowCelebration(true);

    setTimeout(() => {
      onComplete(task.id);
      setTimeout(() => {
        setShowCelebration(false);
        setIsAnimating(false);
      }, 800);
    }, 200);
  };

  const needsVerification =
    task.isCompleted &&
    task.requiresEvidence &&
    task.evidenceType === "parent-verify" &&
    !task.parentVerified;

  return (
    <div
      className={`relative nora-card group cursor-pointer ${
        task.isCompleted
          ? "bg-gradient-to-br from-nora-mint/40 to-nora-mint/20 border-2 border-nora-mint-deep/30"
          : `${config.bgColor}/40 border-2 border-transparent hover:border-nora-lavender/30`
      } ${showCelebration ? "task-complete-celebration" : ""}`}
      onClick={handleComplete}
    >
      {/* Silly challenge sparkle */}
      {task.isSillyChallenge && !task.isCompleted && (
        <div className="absolute -top-2 -right-2 text-2xl animate-wiggle">
          {"\uD83E\uDD2A"}
        </div>
      )}

      {/* Celebration overlay */}
      {showCelebration && (
        <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
          <div className="text-5xl animate-pop">{"\uD83C\uDF89"}</div>
        </div>
      )}

      <div className="flex items-start gap-4">
        {/* Checkbox area */}
        <div
          className={`flex-shrink-0 w-10 h-10 rounded-full border-3 flex items-center justify-center transition-all duration-300 ${
            task.isCompleted
              ? "bg-nora-mint-deep border-green-400 text-white"
              : "border-nora-lavender-deep/40 group-hover:border-nora-lavender-deep group-hover:bg-nora-lavender/20"
          }`}
        >
          {task.isCompleted ? (
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={3}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
              />
            </svg>
          ) : (
            <span className="text-lg">{task.emoji}</span>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3
              className={`font-display font-semibold text-lg ${
                task.isCompleted
                  ? "text-green-700 line-through opacity-75"
                  : "text-nora-text"
              }`}
            >
              {task.title}
            </h3>
            {needsVerification && (
              <span className="text-xs bg-nora-sunshine px-2 py-0.5 rounded-full text-amber-700 font-medium">
                {"\u23F3"} Waiting for check
              </span>
            )}
          </div>
          <p
            className={`text-sm mt-1 ${
              task.isCompleted ? "text-green-600/60" : "text-nora-text-light"
            }`}
          >
            {task.description}
          </p>

          {/* Points badge */}
          <div className="flex items-center gap-2 mt-2">
            <span
              className={`inline-flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full ${
                task.isCompleted
                  ? "bg-green-100 text-green-600"
                  : `${config.bgColor} ${config.color}`
              }`}
            >
              {"\u2B50"} {task.points} pts
            </span>
            {task.requiresEvidence && !task.isCompleted && (
              <span className="text-xs text-nora-text-light">
                {task.evidenceType === "parent-verify"
                  ? "\uD83D\uDC40 Parent checks this"
                  : task.evidenceType === "timer"
                  ? "\u23F1\uFE0F Timed"
                  : "\uD83D\uDCF8 Show proof"}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
