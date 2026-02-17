"use client";

import { useState } from "react";
import { Reward, RewardCategory, REWARD_CATEGORY_CONFIG } from "@/lib/types";

interface RewardManagerProps {
  rewards: Reward[];
  onAdd: (reward: Omit<Reward, "id" | "isUnlocked" | "lastRedeemedAt">) => void;
  onRemove: (rewardId: string) => void;
  onUpdate: (rewardId: string, updates: Partial<Reward>) => void;
}

export default function RewardManager({
  rewards,
  onAdd,
  onRemove,
  onUpdate,
}: RewardManagerProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [newEmoji, setNewEmoji] = useState("\uD83C\uDF81");
  const [newPointsCost, setNewPointsCost] = useState(20);
  const [newCategory, setNewCategory] = useState<RewardCategory>("activity");
  const [newRequiresApproval, setNewRequiresApproval] = useState(true);
  const [newTimeLimit, setNewTimeLimit] = useState<number | undefined>(undefined);
  const [newCooldown, setNewCooldown] = useState<number | undefined>(undefined);

  const handleAdd = () => {
    if (!newTitle.trim()) return;
    onAdd({
      title: newTitle,
      description: newDescription,
      emoji: newEmoji,
      pointsCost: newPointsCost,
      category: newCategory,
      requiresParentApproval: newRequiresApproval,
      timeLimitMinutes: newTimeLimit,
      cooldownHours: newCooldown,
    });
    resetForm();
  };

  const resetForm = () => {
    setNewTitle("");
    setNewDescription("");
    setNewEmoji("\uD83C\uDF81");
    setNewPointsCost(20);
    setNewCategory("activity");
    setNewRequiresApproval(true);
    setNewTimeLimit(undefined);
    setNewCooldown(undefined);
    setShowAddForm(false);
  };

  return (
    <div className="space-y-4">
      {/* Reward list */}
      <div className="space-y-3">
        {rewards.map((reward) => {
          const config = REWARD_CATEGORY_CONFIG[reward.category];
          return (
            <div
              key={reward.id}
              className="bg-white rounded-bubbly p-4 border border-nora-lavender/10 hover:border-nora-lavender/30 transition-colors"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <div className={`w-10 h-10 ${config.color} rounded-xl flex items-center justify-center text-xl`}>
                    {reward.emoji}
                  </div>
                  <div className="min-w-0">
                    <p className="font-display font-semibold text-nora-text truncate">
                      {reward.title}
                    </p>
                    <div className="flex items-center gap-2 text-xs text-nora-text-light flex-wrap">
                      <span>{"\u2B50"} {reward.pointsCost} pts</span>
                      <span>{"\u2022"}</span>
                      <span>{config.emoji} {config.label}</span>
                      {reward.timeLimitMinutes && (
                        <>
                          <span>{"\u2022"}</span>
                          <span>{"\u23F0"} {reward.timeLimitMinutes}min</span>
                        </>
                      )}
                      {reward.requiresParentApproval && (
                        <>
                          <span>{"\u2022"}</span>
                          <span>{"\uD83D\uDD12"} Requires approval</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <label className="flex items-center gap-1 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={reward.isUnlocked}
                      onChange={(e) => onUpdate(reward.id, { isUnlocked: e.target.checked })}
                      className="w-4 h-4 rounded accent-purple-500"
                    />
                    <span className="text-xs text-nora-text-light">Active</span>
                  </label>
                  <button
                    onClick={() => {
                      if (confirm(`Remove "${reward.title}"?`)) onRemove(reward.id);
                    }}
                    className="p-2 rounded-full hover:bg-red-100 text-nora-text-light hover:text-red-500 transition-colors"
                  >
                    {"\uD83D\uDDD1\uFE0F"}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Reward Form */}
      {showAddForm ? (
        <div className="bg-white rounded-cloud p-6 border-2 border-nora-lavender/30 space-y-4">
          <h3 className="font-display font-bold text-nora-text">Add New Reward</h3>

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="text-xs font-semibold text-nora-text-light block mb-1">Reward Name</label>
              <input
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="e.g., Extra Dessert"
                className="nora-input"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-nora-text-light block mb-1">Emoji</label>
              <input
                type="text"
                value={newEmoji}
                onChange={(e) => setNewEmoji(e.target.value)}
                className="nora-input w-20 text-center text-xl"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-nora-text-light block mb-1">Description</label>
            <input
              type="text"
              value={newDescription}
              onChange={(e) => setNewDescription(e.target.value)}
              placeholder="What does this reward include?"
              className="nora-input"
            />
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <div>
              <label className="text-xs font-semibold text-nora-text-light block mb-1">Category</label>
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value as RewardCategory)}
                className="nora-select"
              >
                {Object.entries(REWARD_CATEGORY_CONFIG).map(([key, cfg]) => (
                  <option key={key} value={key}>
                    {cfg.emoji} {cfg.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-nora-text-light block mb-1">Point Cost</label>
              <input
                type="number"
                value={newPointsCost}
                onChange={(e) => setNewPointsCost(Math.max(1, parseInt(e.target.value) || 1))}
                className="nora-input text-center"
                min={1}
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-nora-text-light block mb-1">Time Limit (min)</label>
              <input
                type="number"
                value={newTimeLimit || ""}
                onChange={(e) => setNewTimeLimit(e.target.value ? parseInt(e.target.value) : undefined)}
                placeholder="None"
                className="nora-input text-center"
                min={1}
              />
            </div>
          </div>

          <div className="flex items-center gap-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={newRequiresApproval}
                onChange={(e) => setNewRequiresApproval(e.target.checked)}
                className="w-4 h-4 rounded accent-purple-500"
              />
              <span className="text-sm text-nora-text">Requires parent approval</span>
            </label>
            <div className="flex items-center gap-2">
              <label className="text-xs text-nora-text-light">Cooldown (hours):</label>
              <input
                type="number"
                value={newCooldown || ""}
                onChange={(e) => setNewCooldown(e.target.value ? parseInt(e.target.value) : undefined)}
                placeholder="None"
                className="nora-input w-24 text-center text-sm"
                min={1}
              />
            </div>
          </div>

          <div className="flex gap-2">
            <button onClick={handleAdd} className="nora-btn-primary">Add Reward</button>
            <button onClick={resetForm} className="nora-btn-ghost">Cancel</button>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setShowAddForm(true)}
          className="w-full nora-card text-center text-nora-text-light hover:text-nora-text hover:bg-nora-lavender/10 border-2 border-dashed border-nora-lavender/30 hover:border-nora-lavender-deep/50 transition-all"
        >
          <span className="text-2xl">{"\u2795"}</span>
          <p className="font-display font-semibold mt-1">Add New Reward</p>
        </button>
      )}
    </div>
  );
}
