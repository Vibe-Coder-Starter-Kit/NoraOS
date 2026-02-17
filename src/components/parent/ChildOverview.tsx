"use client";

import { ChildProfile, DailyProgress, Task } from "@/lib/types";
import ProgressRing from "@/components/shared/ProgressRing";

interface ChildOverviewProps {
  child: ChildProfile;
  tasks: Task[];
  dailyProgress: DailyProgress[];
  availablePoints: number;
  dailyCompletionPercent: number;
}

export default function ChildOverview({
  child,
  tasks,
  dailyProgress,
  availablePoints,
  dailyCompletionPercent,
}: ChildOverviewProps) {
  const completedToday = tasks.filter((t) => t.isCompleted).length;
  const totalTasks = tasks.length;

  // Get recent week of progress
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - i));
    return date.toISOString().split("T")[0];
  });

  const weekProgress = last7Days.map((dateKey) => {
    const progress = dailyProgress.find((d) => d.date === dateKey);
    return {
      date: dateKey,
      dayLabel: new Date(dateKey + "T12:00:00").toLocaleDateString("en-US", { weekday: "short" }),
      percent: progress
        ? progress.totalTasks > 0
          ? Math.round((progress.tasksCompleted / progress.totalTasks) * 100)
          : 0
        : 0,
    };
  });

  return (
    <div className="space-y-6">
      {/* Stats overview */}
      <div className="grid gap-4 md:grid-cols-4">
        <StatCard
          emoji={"\u2B50"}
          label="Available Points"
          value={availablePoints.toString()}
          sublabel={`${child.totalPoints} earned total`}
          color="bg-nora-sunshine/40"
        />
        <StatCard
          emoji={"\uD83D\uDD25"}
          label="Current Streak"
          value={`${child.currentStreak} days`}
          sublabel={`Best: ${child.longestStreak} days`}
          color="bg-nora-peach/40"
        />
        <StatCard
          emoji={"\uD83C\uDFC6"}
          label="Level"
          value={`${child.level}`}
          sublabel={child.title}
          color="bg-nora-lavender/40"
        />
        <StatCard
          emoji={"\u2705"}
          label="Today"
          value={`${completedToday}/${totalTasks}`}
          sublabel={`${dailyCompletionPercent}% complete`}
          color="bg-nora-mint/40"
        />
      </div>

      {/* Today's progress */}
      <div className="nora-card">
        <h3 className="font-display font-bold text-lg text-nora-text mb-4">
          {"\uD83D\uDCC5"} {"Today's"} Progress
        </h3>
        <div className="flex items-center gap-6">
          <ProgressRing percent={dailyCompletionPercent} size={100} strokeWidth={8}>
            <span className="font-display font-bold text-lg text-nora-text">
              {dailyCompletionPercent}%
            </span>
          </ProgressRing>
          <div className="flex-1 space-y-2">
            {tasks.slice(0, 6).map((task) => (
              <div key={task.id} className="flex items-center gap-2 text-sm">
                <span className={task.isCompleted ? "opacity-50" : ""}>
                  {task.isCompleted ? "\u2705" : "\u2B1C"}
                </span>
                <span
                  className={`${
                    task.isCompleted
                      ? "text-nora-text-light line-through"
                      : "text-nora-text"
                  }`}
                >
                  {task.title}
                </span>
                {task.isCompleted &&
                  task.requiresEvidence &&
                  task.evidenceType === "parent-verify" &&
                  !task.parentVerified && (
                    <span className="text-xs bg-amber-100 text-amber-700 px-1.5 py-0.5 rounded-full">
                      needs review
                    </span>
                  )}
              </div>
            ))}
            {tasks.length > 6 && (
              <p className="text-xs text-nora-text-light">
                +{tasks.length - 6} more tasks
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Week view */}
      <div className="nora-card">
        <h3 className="font-display font-bold text-lg text-nora-text mb-4">
          {"\uD83D\uDCCA"} This Week
        </h3>
        <div className="flex items-end justify-between gap-2 h-32">
          {weekProgress.map((day) => (
            <div key={day.date} className="flex-1 flex flex-col items-center gap-1">
              <span className="text-xs font-bold text-nora-text">
                {day.percent > 0 ? `${day.percent}%` : ""}
              </span>
              <div className="w-full bg-gray-100 rounded-t-lg relative" style={{ height: "80px" }}>
                <div
                  className={`absolute bottom-0 w-full rounded-t-lg transition-all duration-500 ${
                    day.percent >= 100
                      ? "bg-nora-mint-deep"
                      : day.percent >= 50
                      ? "bg-nora-sky-deep"
                      : day.percent > 0
                      ? "bg-nora-lavender"
                      : "bg-gray-200"
                  }`}
                  style={{ height: `${Math.max(day.percent > 0 ? 4 : 0, (day.percent / 100) * 80)}px` }}
                />
              </div>
              <span className="text-xs text-nora-text-light">{day.dayLabel}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function StatCard({
  emoji,
  label,
  value,
  sublabel,
  color,
}: {
  emoji: string;
  label: string;
  value: string;
  sublabel: string;
  color: string;
}) {
  return (
    <div className={`${color} rounded-cloud p-4 text-center`}>
      <div className="text-2xl mb-1">{emoji}</div>
      <div className="font-display font-bold text-xl text-nora-text">{value}</div>
      <div className="text-xs font-semibold text-nora-text-light">{label}</div>
      <div className="text-xs text-nora-text-light/70">{sublabel}</div>
    </div>
  );
}
