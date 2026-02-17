"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import {
  NoraOSState,
  Task,
  Reward,
  DeviceLimit,
} from "./types";
import {
  loadState,
  saveState,
  completeTask,
  verifyTask,
  addTask,
  removeTask,
  updateTask,
  resetDailyTasks,
  redeemReward,
  addReward,
  removeReward,
  updateReward,
  updateDeviceLimit,
  addDeviceLimit,
  removeDeviceLimit,
  getAvailablePoints,
  getDailyCompletionPercent,
  getPendingVerifications,
  resetState,
} from "./store";

interface NoraOSContextValue {
  state: NoraOSState;
  isLoaded: boolean;

  // Task actions
  completeTask: (taskId: string) => void;
  verifyTask: (taskId: string, feedback?: { rating: 1 | 2 | 3 | 4 | 5; comment?: string; bonusPoints?: number }) => void;
  addTask: (task: Omit<Task, "id" | "isCompleted" | "parentVerified" | "completedAt">) => void;
  removeTask: (taskId: string) => void;
  updateTask: (taskId: string, updates: Partial<Task>) => void;
  resetDailyTasks: () => void;

  // Reward actions
  redeemReward: (rewardId: string) => void;
  addReward: (reward: Omit<Reward, "id" | "isUnlocked" | "lastRedeemedAt">) => void;
  removeReward: (rewardId: string) => void;
  updateReward: (rewardId: string, updates: Partial<Reward>) => void;

  // Device actions
  updateDeviceLimit: (deviceId: string, updates: Partial<DeviceLimit>) => void;
  addDeviceLimit: (device: Omit<DeviceLimit, "id">) => void;
  removeDeviceLimit: (deviceId: string) => void;

  // Computed
  availablePoints: number;
  dailyCompletionPercent: number;
  pendingVerifications: Task[];

  // Reset
  resetAll: () => void;
}

const NoraOSContext = createContext<NoraOSContextValue | null>(null);

export function NoraOSProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<NoraOSState | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const loaded = loadState();
    setState(loaded);
    setIsLoaded(true);
  }, []);

  const wrap = useCallback(
    (fn: (s: NoraOSState, ...args: unknown[]) => NoraOSState) =>
      (...args: unknown[]) => {
        setState((prev) => {
          if (!prev) return prev;
          return fn(prev, ...args);
        });
      },
    []
  );

  if (!state) {
    return (
      <div className="min-h-screen bg-nora-cream flex items-center justify-center">
        <div className="animate-breathe text-6xl">{"\uD83E\uDD84"}</div>
      </div>
    );
  }

  const value: NoraOSContextValue = {
    state,
    isLoaded,
    completeTask: (taskId: string) =>
      setState((prev) => (prev ? completeTask(prev, taskId) : prev)),
    verifyTask: (taskId: string, feedback?) =>
      setState((prev) => (prev ? verifyTask(prev, taskId, feedback) : prev)),
    addTask: (task) =>
      setState((prev) => (prev ? addTask(prev, task as Parameters<typeof addTask>[1]) : prev)),
    removeTask: (taskId: string) =>
      setState((prev) => (prev ? removeTask(prev, taskId) : prev)),
    updateTask: (taskId: string, updates: Partial<Task>) =>
      setState((prev) => (prev ? updateTask(prev, taskId, updates) : prev)),
    resetDailyTasks: () =>
      setState((prev) => (prev ? resetDailyTasks(prev) : prev)),
    redeemReward: (rewardId: string) =>
      setState((prev) => (prev ? redeemReward(prev, rewardId) : prev)),
    addReward: (reward) =>
      setState((prev) => (prev ? addReward(prev, reward as Parameters<typeof addReward>[1]) : prev)),
    removeReward: (rewardId: string) =>
      setState((prev) => (prev ? removeReward(prev, rewardId) : prev)),
    updateReward: (rewardId: string, updates: Partial<Reward>) =>
      setState((prev) => (prev ? updateReward(prev, rewardId, updates) : prev)),
    updateDeviceLimit: (deviceId: string, updates: Partial<DeviceLimit>) =>
      setState((prev) => (prev ? updateDeviceLimit(prev, deviceId, updates) : prev)),
    addDeviceLimit: (device) =>
      setState((prev) => (prev ? addDeviceLimit(prev, device as Parameters<typeof addDeviceLimit>[1]) : prev)),
    removeDeviceLimit: (deviceId: string) =>
      setState((prev) => (prev ? removeDeviceLimit(prev, deviceId) : prev)),
    availablePoints: getAvailablePoints(state),
    dailyCompletionPercent: getDailyCompletionPercent(state),
    pendingVerifications: getPendingVerifications(state),
    resetAll: () => {
      const fresh = resetState();
      setState(fresh);
    },
  };

  return (
    <NoraOSContext.Provider value={value}>{children}</NoraOSContext.Provider>
  );
}

export function useNoraOS(): NoraOSContextValue {
  const ctx = useContext(NoraOSContext);
  if (!ctx) throw new Error("useNoraOS must be used within NoraOSProvider");
  return ctx;
}
