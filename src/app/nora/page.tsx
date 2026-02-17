"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { useNoraOS } from "@/lib/context";
import { TASK_CATEGORY_CONFIG, TaskCategory } from "@/lib/types";
import TaskCard from "@/components/child/TaskCard";
import RewardCard from "@/components/child/RewardCard";
import DeviceLimitsWidget from "@/components/child/DeviceLimitsWidget";
import ProgressRing from "@/components/shared/ProgressRing";
import StreakBadge from "@/components/shared/StreakBadge";
import MoodSelector from "@/components/shared/MoodSelector";

type Tab = "tasks" | "rewards" | "screen-time";

export default function NoraDashboard() {
  const {
    state,
    completeTask,
    redeemReward,
    availablePoints,
    dailyCompletionPercent,
  } = useNoraOS();
  const [activeTab, setActiveTab] = useState<Tab>("tasks");
  const [selectedCategory, setSelectedCategory] = useState<TaskCategory | "all">("all");
  const [mood, setMood] = useState<"great" | "good" | "okay" | "tough" | undefined>();
  const [showMoodPicker, setShowMoodPicker] = useState(true);

  const { child, tasks, rewards, deviceLimits } = state;

  // Group tasks by category
  const filteredTasks = useMemo(() => {
    if (selectedCategory === "all") return tasks;
    return tasks.filter((t) => t.category === selectedCategory);
  }, [tasks, selectedCategory]);

  const completedCount = tasks.filter((t) => t.isCompleted).length;
  const totalCount = tasks.length;

  // Encouraging messages based on progress
  const encouragement = useMemo(() => {
    const pct = dailyCompletionPercent;
    if (pct === 100) return { text: "You did it ALL! You're incredible!", emoji: "\uD83C\uDF1F" };
    if (pct >= 80) return { text: "Almost there! You're doing amazing!", emoji: "\uD83D\uDE80" };
    if (pct >= 50) return { text: "Halfway there! Keep going, superstar!", emoji: "\u2B50" };
    if (pct >= 25) return { text: "Great start! You've got this!", emoji: "\uD83D\uDCAA" };
    if (pct > 0) return { text: "You started! That's the hardest part!", emoji: "\uD83C\uDF31" };
    return { text: "Ready for an awesome day?", emoji: "\u2728" };
  }, [dailyCompletionPercent]);

  // Mood-aware greeting
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 17) return "Good afternoon";
    return "Good evening";
  };

  const getMoodResponse = () => {
    if (!mood) return null;
    switch (mood) {
      case "great":
        return "That's wonderful! Let's make today even more amazing!";
      case "good":
        return "Awesome! Let's keep that good feeling going!";
      case "okay":
        return "That's totally fine. Every feeling is okay. Let's take it one step at a time.";
      case "tough":
        return "I'm sorry you're having a tough time. You're brave for showing up. Take it easy today \u2764\uFE0F";
    }
  };

  const categories = Object.entries(TASK_CATEGORY_CONFIG);

  return (
    <div className="min-h-screen bg-gradient-to-b from-nora-cloud via-nora-cream to-nora-lavender/10">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-nora-lavender/20 px-4 py-3">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <span className="text-2xl">{"\uD83E\uDD84"}</span>
            <span className="font-display font-bold text-nora-text">
              Nora<span className="text-nora-lavender-deep">OS</span>
            </span>
          </Link>

          <div className="flex items-center gap-3">
            <StreakBadge streak={child.currentStreak} />
            <div className="flex items-center gap-1 bg-nora-lavender/30 px-3 py-1.5 rounded-bubbly">
              <span className="text-lg">{"\u2B50"}</span>
              <span className="font-display font-bold text-nora-text">
                {availablePoints}
              </span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-6 space-y-6">
        {/* Welcome section */}
        <div className="nora-card bg-gradient-to-br from-nora-lavender/30 via-nora-sky/20 to-nora-mint/20">
          <div className="flex flex-col md:flex-row items-center gap-6">
            {/* Progress ring */}
            <ProgressRing percent={dailyCompletionPercent} size={130} strokeWidth={10}>
              <div className="text-center">
                <div className="font-display font-bold text-2xl text-nora-text">
                  {dailyCompletionPercent}%
                </div>
                <div className="text-xs text-nora-text-light">done!</div>
              </div>
            </ProgressRing>

            <div className="flex-1 text-center md:text-left space-y-2">
              <h1 className="font-display text-2xl md:text-3xl font-bold text-nora-text">
                {getGreeting()}, {child.name}! {child.avatar}
              </h1>
              <p className="text-nora-text-light">
                {encouragement.emoji} {encouragement.text}
              </p>

              {/* Level & Title */}
              <div className="flex items-center gap-2 justify-center md:justify-start flex-wrap">
                <span className="bg-nora-lavender-deep text-white px-3 py-1 rounded-full text-sm font-display font-bold">
                  Level {child.level}
                </span>
                <span className="text-sm font-display text-nora-lavender-deep font-semibold">
                  {child.title}
                </span>
              </div>

              {/* Task counter */}
              <p className="text-sm text-nora-text-light">
                {completedCount} of {totalCount} tasks complete today
              </p>
            </div>
          </div>

          {/* Mood selector */}
          {showMoodPicker && !mood && (
            <div className="mt-6 pt-4 border-t border-nora-lavender/20">
              <MoodSelector
                onSelect={(m) => {
                  setMood(m);
                  setTimeout(() => setShowMoodPicker(false), 3000);
                }}
                selected={mood}
              />
            </div>
          )}
          {mood && showMoodPicker && (
            <div className="mt-4 pt-4 border-t border-nora-lavender/20">
              <p className="text-center text-sm text-nora-text-light animate-pop font-medium">
                {getMoodResponse()}
              </p>
            </div>
          )}
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          {[
            { key: "tasks" as Tab, label: "My Tasks", emoji: "\u2705" },
            { key: "rewards" as Tab, label: "Rewards", emoji: "\uD83C\uDF81" },
            { key: "screen-time" as Tab, label: "Screen Time", emoji: "\uD83D\uDCF1" },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex items-center gap-2 px-5 py-3 rounded-bubbly font-display font-semibold text-sm whitespace-nowrap transition-all duration-200 ${
                activeTab === tab.key
                  ? "bg-nora-lavender-deep text-white shadow-soft scale-105"
                  : "bg-white text-nora-text-light hover:bg-nora-lavender/30 hover:text-nora-text"
              }`}
            >
              <span>{tab.emoji}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* TASKS TAB */}
        {activeTab === "tasks" && (
          <div className="space-y-4">
            {/* Category filter pills */}
            <div className="flex gap-2 overflow-x-auto pb-2">
              <button
                onClick={() => setSelectedCategory("all")}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                  selectedCategory === "all"
                    ? "bg-nora-lavender-deep text-white"
                    : "bg-white text-nora-text-light hover:bg-nora-lavender/20"
                }`}
              >
                All
              </button>
              {categories.map(([key, config]) => (
                <button
                  key={key}
                  onClick={() => setSelectedCategory(key as TaskCategory)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                    selectedCategory === key
                      ? "bg-nora-lavender-deep text-white"
                      : `${config.bgColor} ${config.color} hover:opacity-80`
                  }`}
                >
                  {config.emoji} {config.label}
                </button>
              ))}
            </div>

            {/* Task list */}
            <div className="space-y-3">
              {/* Incomplete tasks first */}
              {filteredTasks
                .filter((t) => !t.isCompleted)
                .sort((a, b) => a.sortOrder - b.sortOrder)
                .map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onComplete={completeTask}
                  />
                ))}

              {/* Completed tasks */}
              {filteredTasks.filter((t) => t.isCompleted).length > 0 && (
                <>
                  <div className="flex items-center gap-2 pt-4">
                    <div className="h-px flex-1 bg-nora-mint-deep/30" />
                    <span className="text-sm font-display text-nora-mint-deep font-semibold">
                      {"\u2705"} Completed
                    </span>
                    <div className="h-px flex-1 bg-nora-mint-deep/30" />
                  </div>
                  {filteredTasks
                    .filter((t) => t.isCompleted)
                    .sort((a, b) => a.sortOrder - b.sortOrder)
                    .map((task) => (
                      <TaskCard
                        key={task.id}
                        task={task}
                        onComplete={completeTask}
                      />
                    ))}
                </>
              )}

              {filteredTasks.length === 0 && (
                <div className="text-center py-12">
                  <div className="text-4xl mb-3">{"\uD83C\uDF1F"}</div>
                  <p className="font-display text-nora-text-light">
                    No tasks in this category yet!
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* REWARDS TAB */}
        {activeTab === "rewards" && (
          <div className="space-y-4">
            <div className="text-center py-2">
              <p className="font-display text-nora-text-light">
                You have <span className="font-bold text-nora-lavender-deep">{"\u2B50"} {availablePoints} points</span> to spend!
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {rewards.map((reward) => (
                <RewardCard
                  key={reward.id}
                  reward={reward}
                  availablePoints={availablePoints}
                  onRedeem={redeemReward}
                />
              ))}
            </div>
          </div>
        )}

        {/* SCREEN TIME TAB */}
        {activeTab === "screen-time" && (
          <DeviceLimitsWidget limits={deviceLimits} />
        )}
      </main>

      {/* Floating encouragement for 100% completion */}
      {dailyCompletionPercent === 100 && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-gradient-to-r from-nora-lavender-deep to-purple-400 text-white px-6 py-3 rounded-cloud shadow-glow animate-breathe font-display font-bold text-center">
          {"\uD83C\uDF1F"} ALL TASKS COMPLETE! You are AMAZING! {"\uD83C\uDF1F"}
        </div>
      )}
    </div>
  );
}
