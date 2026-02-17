"use client";

import { useState } from "react";
import Link from "next/link";
import { useNoraOS } from "@/lib/context";
import TaskManager from "@/components/parent/TaskManager";
import RewardManager from "@/components/parent/RewardManager";
import DeviceManager from "@/components/parent/DeviceManager";
import ChildOverview from "@/components/parent/ChildOverview";

type ParentTab = "overview" | "tasks" | "rewards" | "devices" | "settings";

export default function ParentDashboard() {
  const {
    state,
    addTask,
    removeTask,
    updateTask,
    verifyTask,
    resetDailyTasks,
    addReward,
    removeReward,
    updateReward,
    updateDeviceLimit,
    addDeviceLimit,
    removeDeviceLimit,
    availablePoints,
    dailyCompletionPercent,
    pendingVerifications,
    resetAll,
  } = useNoraOS();
  const [activeTab, setActiveTab] = useState<ParentTab>("overview");
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const { child, tasks, rewards, deviceLimits, dailyProgress } = state;

  const tabs: { key: ParentTab; label: string; emoji: string; badge?: number }[] = [
    { key: "overview", label: "Overview", emoji: "\uD83D\uDCCA" },
    {
      key: "tasks",
      label: "Tasks",
      emoji: "\u2705",
      badge: pendingVerifications.length || undefined,
    },
    { key: "rewards", label: "Rewards", emoji: "\uD83C\uDF81" },
    { key: "devices", label: "Devices", emoji: "\uD83D\uDCF1" },
    { key: "settings", label: "Settings", emoji: "\u2699\uFE0F" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-nora-cream/50">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-gray-200 px-4 py-3">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="flex items-center gap-2 hover:opacity-80 transition-opacity"
            >
              <span className="text-2xl">{"\uD83E\uDD84"}</span>
              <span className="font-display font-bold text-nora-text">
                Nora<span className="text-nora-lavender-deep">OS</span>
              </span>
            </Link>
            <span className="text-xs bg-nora-lavender/30 px-2 py-1 rounded-full text-nora-text-light font-semibold">
              Parent Mode
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-2 text-sm text-nora-text-light">
              <span>{child.avatar} {child.name}</span>
              <span>{"\u2022"}</span>
              <span>Level {child.level} {child.title}</span>
              <span>{"\u2022"}</span>
              <span>{"\u2B50"} {availablePoints} pts</span>
            </div>
            <Link
              href="/nora"
              className="text-sm bg-nora-lavender/20 hover:bg-nora-lavender/40 px-3 py-1.5 rounded-bubbly text-nora-text font-medium transition-colors"
            >
              {"\uD83D\uDC41\uFE0F"} View as Nora
            </Link>
          </div>
        </div>
      </header>

      {/* Tab nav */}
      <div className="bg-white border-b border-gray-100 px-4">
        <div className="max-w-5xl mx-auto flex gap-1 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex items-center gap-2 px-4 py-3 text-sm font-display font-semibold border-b-2 whitespace-nowrap transition-all ${
                activeTab === tab.key
                  ? "border-nora-lavender-deep text-nora-text"
                  : "border-transparent text-nora-text-light hover:text-nora-text hover:border-gray-200"
              }`}
            >
              <span>{tab.emoji}</span>
              <span>{tab.label}</span>
              {tab.badge && (
                <span className="bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {tab.badge}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <main className="max-w-5xl mx-auto px-4 py-6">
        {activeTab === "overview" && (
          <ChildOverview
            child={child}
            tasks={tasks}
            dailyProgress={dailyProgress}
            availablePoints={availablePoints}
            dailyCompletionPercent={dailyCompletionPercent}
          />
        )}

        {activeTab === "tasks" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display font-bold text-xl text-nora-text">
                Manage Tasks
              </h2>
              <button
                onClick={resetDailyTasks}
                className="text-sm bg-nora-sky/50 hover:bg-nora-sky px-4 py-2 rounded-bubbly text-blue-700 font-medium transition-colors"
              >
                {"\uD83D\uDD04"} Reset Daily Tasks
              </button>
            </div>
            <TaskManager
              tasks={tasks}
              onAdd={addTask}
              onRemove={removeTask}
              onUpdate={updateTask}
              onVerify={verifyTask}
              pendingVerifications={pendingVerifications}
            />
          </div>
        )}

        {activeTab === "rewards" && (
          <div className="space-y-4">
            <h2 className="font-display font-bold text-xl text-nora-text">
              Manage Rewards
            </h2>
            <RewardManager
              rewards={rewards}
              onAdd={addReward}
              onRemove={removeReward}
              onUpdate={updateReward}
            />
          </div>
        )}

        {activeTab === "devices" && (
          <div className="space-y-4">
            <h2 className="font-display font-bold text-xl text-nora-text">
              Device & App Controls
            </h2>
            <DeviceManager
              devices={deviceLimits}
              onUpdate={updateDeviceLimit}
              onAdd={addDeviceLimit}
              onRemove={removeDeviceLimit}
            />
          </div>
        )}

        {activeTab === "settings" && (
          <div className="space-y-6">
            <h2 className="font-display font-bold text-xl text-nora-text">
              Settings
            </h2>

            {/* Child profile */}
            <div className="nora-card">
              <h3 className="font-display font-bold text-nora-text mb-4">
                {"\uD83D\uDC67"} Child Profile
              </h3>
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-nora-text-light block mb-1">Name</label>
                  <p className="nora-input bg-gray-50">{child.name}</p>
                </div>
                <div>
                  <label className="text-xs font-semibold text-nora-text-light block mb-1">Avatar</label>
                  <p className="nora-input bg-gray-50 text-2xl">{child.avatar}</p>
                </div>
                <div>
                  <label className="text-xs font-semibold text-nora-text-light block mb-1">Total Points Earned</label>
                  <p className="nora-input bg-gray-50">{child.totalPoints}</p>
                </div>
                <div>
                  <label className="text-xs font-semibold text-nora-text-light block mb-1">Points Spent</label>
                  <p className="nora-input bg-gray-50">{child.spentPoints}</p>
                </div>
              </div>
            </div>

            {/* Future features scaffold */}
            <div className="nora-card border-2 border-dashed border-nora-lavender/30">
              <h3 className="font-display font-bold text-nora-text mb-4">
                {"\uD83D\uDE80"} Coming Soon
              </h3>
              <div className="grid gap-4 md:grid-cols-2">
                <ComingSoonCard
                  emoji={"\uD83D\uDC68\u200D\uD83D\uDC69\u200D\uD83D\uDC67\u200D\uD83D\uDC66"}
                  title="Multi-Child Support"
                  description="Add multiple children with individual dashboards, tasks, and rewards"
                />
                <ComingSoonCard
                  emoji={"\uD83C\uDFE0"}
                  title="Smart Home Integration"
                  description="Connect to Google Home, Alexa, HomeKit for automated rewards and routines"
                />
                <ComingSoonCard
                  emoji={"\uD83D\uDCF2"}
                  title="Android Companion App"
                  description="Native app for device management, app locking, and time tracking"
                />
                <ComingSoonCard
                  emoji={"\uD83D\uDCCA"}
                  title="Advanced Analytics"
                  description="Detailed progress reports, behavior trends, and celebration milestones"
                />
                <ComingSoonCard
                  emoji={"\uD83D\uDD14"}
                  title="Push Notifications"
                  description="Reminders for tasks, encouragement messages, and parent alerts"
                />
                <ComingSoonCard
                  emoji={"\uD83C\uDFA8"}
                  title="Theme Customization"
                  description="Let Nora pick her favorite colors and avatar for the dashboard"
                />
              </div>
            </div>

            {/* PIN Settings */}
            <div className="nora-card">
              <h3 className="font-display font-bold text-nora-text mb-4">
                {"\uD83D\uDD10"} Security
              </h3>
              <p className="text-sm text-nora-text-light mb-2">
                Parent PIN is used to access this dashboard. Default: 1234
              </p>
              <p className="text-xs text-nora-text-light bg-nora-lavender/10 p-3 rounded-bubbly">
                {"\uD83D\uDEA7"} PIN customization will be available with the user accounts feature.
                For now, the default PIN is used.
              </p>
            </div>

            {/* Danger zone */}
            <div className="nora-card border-2 border-red-200">
              <h3 className="font-display font-bold text-red-600 mb-4">
                {"\u26A0\uFE0F"} Danger Zone
              </h3>
              {!showResetConfirm ? (
                <button
                  onClick={() => setShowResetConfirm(true)}
                  className="nora-btn-danger"
                >
                  Reset All Data
                </button>
              ) : (
                <div className="space-y-3">
                  <p className="text-sm text-red-600 font-medium">
                    This will delete all tasks, rewards, progress, and points. This cannot be undone.
                  </p>
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        resetAll();
                        setShowResetConfirm(false);
                      }}
                      className="nora-btn-danger"
                    >
                      Yes, Reset Everything
                    </button>
                    <button
                      onClick={() => setShowResetConfirm(false)}
                      className="nora-btn-ghost"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

function ComingSoonCard({
  emoji,
  title,
  description,
}: {
  emoji: string;
  title: string;
  description: string;
}) {
  return (
    <div className="bg-nora-cloud/30 rounded-bubbly p-4 border border-nora-lavender/10">
      <div className="flex items-start gap-3">
        <span className="text-2xl">{emoji}</span>
        <div>
          <h4 className="font-display font-semibold text-nora-text">{title}</h4>
          <p className="text-xs text-nora-text-light mt-1">{description}</p>
        </div>
      </div>
    </div>
  );
}
