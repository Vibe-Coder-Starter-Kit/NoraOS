"use client";

import { useState } from "react";
import { Task, TaskCategory, TASK_CATEGORY_CONFIG } from "@/lib/types";

interface TaskManagerProps {
  tasks: Task[];
  onAdd: (task: Omit<Task, "id" | "isCompleted" | "parentVerified" | "completedAt">) => void;
  onRemove: (taskId: string) => void;
  onUpdate: (taskId: string, updates: Partial<Task>) => void;
  onVerify: (taskId: string, feedback?: { rating: 1 | 2 | 3 | 4 | 5; comment?: string; bonusPoints?: number }) => void;
  pendingVerifications: Task[];
}

export default function TaskManager({
  tasks,
  onAdd,
  onRemove,
  onUpdate,
  onVerify,
  pendingVerifications,
}: TaskManagerProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [verifyingId, setVerifyingId] = useState<string | null>(null);

  // Add form state
  const [newTitle, setNewTitle] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [newCategory, setNewCategory] = useState<TaskCategory>("chores");
  const [newEmoji, setNewEmoji] = useState("\u2B50");
  const [newPoints, setNewPoints] = useState(10);
  const [newRequiresEvidence, setNewRequiresEvidence] = useState(false);
  const [newEvidenceType, setNewEvidenceType] = useState<"photo" | "checkbox" | "timer" | "parent-verify">("parent-verify");
  const [newRecurrence, setNewRecurrence] = useState<"daily" | "weekly" | "one-time">("daily");

  // Verify form state
  const [verifyRating, setVerifyRating] = useState<1 | 2 | 3 | 4 | 5>(5);
  const [verifyComment, setVerifyComment] = useState("");
  const [verifyBonus, setVerifyBonus] = useState(0);

  const handleAdd = () => {
    if (!newTitle.trim()) return;
    onAdd({
      title: newTitle,
      description: newDescription,
      category: newCategory,
      emoji: newEmoji,
      points: newPoints,
      requiresEvidence: newRequiresEvidence,
      evidenceType: newRequiresEvidence ? newEvidenceType : undefined,
      isSillyChallenge: newCategory === "silly-challenge",
      recurrence: newRecurrence,
      sortOrder: tasks.length + 1,
    });
    resetForm();
  };

  const resetForm = () => {
    setNewTitle("");
    setNewDescription("");
    setNewCategory("chores");
    setNewEmoji("\u2B50");
    setNewPoints(10);
    setNewRequiresEvidence(false);
    setShowAddForm(false);
  };

  const handleVerify = (taskId: string) => {
    onVerify(taskId, {
      rating: verifyRating,
      comment: verifyComment || undefined,
      bonusPoints: verifyBonus,
    });
    setVerifyingId(null);
    setVerifyRating(5);
    setVerifyComment("");
    setVerifyBonus(0);
  };

  return (
    <div className="space-y-6">
      {/* Pending Verifications */}
      {pendingVerifications.length > 0 && (
        <div className="bg-nora-sunshine/30 border-2 border-amber-300 rounded-cloud p-5">
          <h3 className="font-display font-bold text-amber-800 flex items-center gap-2 mb-4">
            {"\u23F3"} Waiting for Your Review ({pendingVerifications.length})
          </h3>
          <div className="space-y-3">
            {pendingVerifications.map((task) => (
              <div
                key={task.id}
                className="bg-white rounded-bubbly p-4 flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl">{task.emoji}</span>
                  <div>
                    <p className="font-display font-semibold text-nora-text">
                      {task.title}
                    </p>
                    <p className="text-xs text-nora-text-light">
                      {task.completedAt
                        ? `Completed ${new Date(task.completedAt).toLocaleTimeString()}`
                        : "Completed"}
                    </p>
                  </div>
                </div>

                {verifyingId === task.id ? (
                  <div className="flex-1 max-w-sm space-y-3">
                    {/* Rating */}
                    <div className="flex items-center gap-1">
                      <span className="text-xs text-nora-text-light mr-2">Rating:</span>
                      {([1, 2, 3, 4, 5] as const).map((star) => (
                        <button
                          key={star}
                          onClick={() => setVerifyRating(star)}
                          className={`text-xl transition-transform ${
                            star <= verifyRating
                              ? "text-amber-400 scale-110"
                              : "text-gray-300"
                          }`}
                        >
                          {"\u2B50"}
                        </button>
                      ))}
                    </div>
                    {/* Comment */}
                    <input
                      type="text"
                      value={verifyComment}
                      onChange={(e) => setVerifyComment(e.target.value)}
                      placeholder="Leave a nice comment (optional)"
                      className="nora-input text-sm"
                    />
                    {/* Bonus points */}
                    <div className="flex items-center gap-2">
                      <label className="text-xs text-nora-text-light">Bonus pts:</label>
                      <input
                        type="number"
                        value={verifyBonus}
                        onChange={(e) => setVerifyBonus(Math.max(0, parseInt(e.target.value) || 0))}
                        className="nora-input w-20 text-sm text-center"
                        min={0}
                        max={50}
                      />
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleVerify(task.id)}
                        className="nora-btn-success text-sm"
                      >
                        Approve {"\u2705"}
                      </button>
                      <button
                        onClick={() => setVerifyingId(null)}
                        className="nora-btn-ghost text-sm"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    onClick={() => setVerifyingId(task.id)}
                    className="nora-btn-success text-sm"
                  >
                    Review {"\uD83D\uDD0D"}
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Task List */}
      <div className="space-y-3">
        {tasks.map((task) => (
          <div
            key={task.id}
            className="bg-white rounded-bubbly p-4 border border-nora-lavender/10 hover:border-nora-lavender/30 transition-colors"
          >
            {editingId === task.id ? (
              <div className="space-y-3">
                <input
                  type="text"
                  value={task.title}
                  onChange={(e) => onUpdate(task.id, { title: e.target.value })}
                  className="nora-input font-semibold"
                />
                <input
                  type="text"
                  value={task.description}
                  onChange={(e) => onUpdate(task.id, { description: e.target.value })}
                  className="nora-input text-sm"
                />
                <div className="flex gap-3 flex-wrap">
                  <div>
                    <label className="text-xs text-nora-text-light">Points</label>
                    <input
                      type="number"
                      value={task.points}
                      onChange={(e) => onUpdate(task.id, { points: parseInt(e.target.value) || 0 })}
                      className="nora-input w-20 text-center"
                      min={1}
                    />
                  </div>
                  <div>
                    <label className="text-xs text-nora-text-light">Category</label>
                    <select
                      value={task.category}
                      onChange={(e) => onUpdate(task.id, { category: e.target.value as TaskCategory })}
                      className="nora-select"
                    >
                      {Object.entries(TASK_CATEGORY_CONFIG).map(([key, cfg]) => (
                        <option key={key} value={key}>
                          {cfg.emoji} {cfg.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs text-nora-text-light">Emoji</label>
                    <input
                      type="text"
                      value={task.emoji}
                      onChange={(e) => onUpdate(task.id, { emoji: e.target.value })}
                      className="nora-input w-16 text-center text-xl"
                    />
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setEditingId(null)}
                    className="nora-btn-primary text-sm"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <span className="text-xl">{task.emoji}</span>
                  <div className="min-w-0">
                    <p className="font-display font-semibold text-nora-text truncate">
                      {task.title}
                    </p>
                    <div className="flex items-center gap-2 text-xs text-nora-text-light">
                      <span>{TASK_CATEGORY_CONFIG[task.category].emoji} {TASK_CATEGORY_CONFIG[task.category].label}</span>
                      <span>{"\u2022"}</span>
                      <span>{"\u2B50"} {task.points} pts</span>
                      <span>{"\u2022"}</span>
                      <span className="capitalize">{task.recurrence}</span>
                      {task.isCompleted && (
                        <>
                          <span>{"\u2022"}</span>
                          <span className="text-green-500">{"\u2705"} Done</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setEditingId(task.id)}
                    className="p-2 rounded-full hover:bg-nora-lavender/20 text-nora-text-light hover:text-nora-text transition-colors"
                    title="Edit"
                  >
                    {"\u270F\uFE0F"}
                  </button>
                  <button
                    onClick={() => {
                      if (confirm(`Remove "${task.title}"?`)) onRemove(task.id);
                    }}
                    className="p-2 rounded-full hover:bg-red-100 text-nora-text-light hover:text-red-500 transition-colors"
                    title="Remove"
                  >
                    {"\uD83D\uDDD1\uFE0F"}
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Add Task Form */}
      {showAddForm ? (
        <div className="bg-white rounded-cloud p-6 border-2 border-nora-lavender/30 space-y-4">
          <h3 className="font-display font-bold text-nora-text">Add New Task</h3>

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="text-xs font-semibold text-nora-text-light block mb-1">
                Task Name
              </label>
              <input
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="e.g., Pack Lunch"
                className="nora-input"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-nora-text-light block mb-1">
                Emoji
              </label>
              <input
                type="text"
                value={newEmoji}
                onChange={(e) => setNewEmoji(e.target.value)}
                className="nora-input w-20 text-center text-xl"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-nora-text-light block mb-1">
              Description
            </label>
            <input
              type="text"
              value={newDescription}
              onChange={(e) => setNewDescription(e.target.value)}
              placeholder="What does this task involve?"
              className="nora-input"
            />
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <div>
              <label className="text-xs font-semibold text-nora-text-light block mb-1">
                Category
              </label>
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value as TaskCategory)}
                className="nora-select"
              >
                {Object.entries(TASK_CATEGORY_CONFIG).map(([key, cfg]) => (
                  <option key={key} value={key}>
                    {cfg.emoji} {cfg.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-nora-text-light block mb-1">
                Points
              </label>
              <input
                type="number"
                value={newPoints}
                onChange={(e) => setNewPoints(Math.max(1, parseInt(e.target.value) || 1))}
                className="nora-input text-center"
                min={1}
                max={100}
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-nora-text-light block mb-1">
                Recurrence
              </label>
              <select
                value={newRecurrence}
                onChange={(e) => setNewRecurrence(e.target.value as "daily" | "weekly" | "one-time")}
                className="nora-select"
              >
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
                <option value="one-time">One-time</option>
              </select>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={newRequiresEvidence}
                onChange={(e) => setNewRequiresEvidence(e.target.checked)}
                className="w-4 h-4 rounded accent-purple-500"
              />
              <span className="text-sm text-nora-text">Requires evidence/verification</span>
            </label>
            {newRequiresEvidence && (
              <select
                value={newEvidenceType}
                onChange={(e) => setNewEvidenceType(e.target.value as typeof newEvidenceType)}
                className="nora-select w-auto text-sm"
              >
                <option value="parent-verify">Parent verifies</option>
                <option value="photo">Photo proof</option>
                <option value="timer">Timer-based</option>
                <option value="checkbox">Checkbox</option>
              </select>
            )}
          </div>

          <div className="flex gap-2">
            <button onClick={handleAdd} className="nora-btn-primary">
              Add Task
            </button>
            <button onClick={resetForm} className="nora-btn-ghost">
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setShowAddForm(true)}
          className="w-full nora-card text-center text-nora-text-light hover:text-nora-text hover:bg-nora-lavender/10 border-2 border-dashed border-nora-lavender/30 hover:border-nora-lavender-deep/50 transition-all"
        >
          <span className="text-2xl">{"\u2795"}</span>
          <p className="font-display font-semibold mt-1">Add New Task</p>
        </button>
      )}
    </div>
  );
}
