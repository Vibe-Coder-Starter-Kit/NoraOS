"use client";

import {
  NoraOSState,
  Task,
  Reward,
  DeviceLimit,
  ParentFeedback,
  ChildProfile,
  DailyProgress,
  LEVEL_TITLES,
  SILLY_CHALLENGES,
} from "./types";

// ============================================================
// NoraOS Data Store
// Uses localStorage for persistence, designed to be replaced
// with a proper backend/database in production.
// ============================================================

const STORAGE_KEY = "nora-os-state";

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
}

function getTodayKey(): string {
  return new Date().toISOString().split("T")[0];
}

// Calculate level from total points earned (not spent)
function calculateLevel(totalPoints: number): number {
  if (totalPoints >= 500) return 10;
  if (totalPoints >= 400) return 9;
  if (totalPoints >= 320) return 8;
  if (totalPoints >= 250) return 7;
  if (totalPoints >= 190) return 6;
  if (totalPoints >= 140) return 5;
  if (totalPoints >= 100) return 4;
  if (totalPoints >= 65) return 3;
  if (totalPoints >= 35) return 2;
  return 1;
}

// ============================================================
// Default Data
// ============================================================

const DEFAULT_CHILD: ChildProfile = {
  id: "nora-1",
  name: "Nora",
  avatar: "\uD83E\uDD84",
  totalPoints: 0,
  spentPoints: 0,
  currentStreak: 0,
  longestStreak: 0,
  level: 1,
  title: LEVEL_TITLES[1],
};

const DEFAULT_TASKS: Task[] = [
  {
    id: "t1",
    title: "Make My Bed",
    description: "Pull up the covers and arrange pillows nicely",
    category: "morning-routine",
    emoji: "\uD83D\uDECF\uFE0F",
    points: 5,
    requiresEvidence: false,
    isCompleted: false,
    parentVerified: false,
    isSillyChallenge: false,
    recurrence: "daily",
    sortOrder: 1,
  },
  {
    id: "t2",
    title: "Brush Teeth (Morning)",
    description: "Brush for 2 full minutes with timer",
    category: "morning-routine",
    emoji: "\uD83E\uDEB7",
    points: 5,
    requiresEvidence: false,
    evidenceType: "timer",
    isCompleted: false,
    parentVerified: false,
    isSillyChallenge: false,
    recurrence: "daily",
    sortOrder: 2,
  },
  {
    id: "t3",
    title: "Get Dressed",
    description: "Put on clothes for the day all by myself",
    category: "morning-routine",
    emoji: "\uD83D\uDC57",
    points: 5,
    requiresEvidence: false,
    isCompleted: false,
    parentVerified: false,
    isSillyChallenge: false,
    recurrence: "daily",
    sortOrder: 3,
  },
  {
    id: "t4",
    title: "Eat Breakfast",
    description: "Eat a healthy breakfast and put dishes in the sink",
    category: "morning-routine",
    emoji: "\uD83E\uDD5E",
    points: 5,
    requiresEvidence: false,
    isCompleted: false,
    parentVerified: false,
    isSillyChallenge: false,
    recurrence: "daily",
    sortOrder: 4,
  },
  {
    id: "t5",
    title: "Reading Time",
    description: "Read for 20 minutes",
    category: "school",
    emoji: "\uD83D\uDCD6",
    points: 10,
    requiresEvidence: true,
    evidenceType: "timer",
    isCompleted: false,
    parentVerified: false,
    isSillyChallenge: false,
    recurrence: "daily",
    sortOrder: 5,
  },
  {
    id: "t6",
    title: "Homework Helper",
    description: "Complete today's homework assignment",
    category: "school",
    emoji: "\u270D\uFE0F",
    points: 15,
    requiresEvidence: true,
    evidenceType: "parent-verify",
    isCompleted: false,
    parentVerified: false,
    isSillyChallenge: false,
    recurrence: "daily",
    sortOrder: 6,
  },
  {
    id: "t7",
    title: "Tidy My Room",
    description: "Put things back where they belong",
    category: "chores",
    emoji: "\uD83E\uDDF9",
    points: 10,
    requiresEvidence: true,
    evidenceType: "parent-verify",
    isCompleted: false,
    parentVerified: false,
    isSillyChallenge: false,
    recurrence: "daily",
    sortOrder: 7,
  },
  {
    id: "t8",
    title: "Help with Dishes",
    description: "Help load or unload the dishwasher",
    category: "chores",
    emoji: "\uD83E\uDD44",
    points: 10,
    requiresEvidence: false,
    isCompleted: false,
    parentVerified: false,
    isSillyChallenge: false,
    recurrence: "daily",
    sortOrder: 8,
  },
  {
    id: "t9",
    title: "Brush Teeth (Night)",
    description: "Brush for 2 full minutes before bed",
    category: "self-care",
    emoji: "\u2728",
    points: 5,
    requiresEvidence: false,
    evidenceType: "timer",
    isCompleted: false,
    parentVerified: false,
    isSillyChallenge: false,
    recurrence: "daily",
    sortOrder: 9,
  },
  {
    id: "t10",
    title: "Shower / Bath",
    description: "Take a shower or bath",
    category: "self-care",
    emoji: "\uD83D\uDEC1",
    points: 5,
    requiresEvidence: false,
    isCompleted: false,
    parentVerified: false,
    isSillyChallenge: false,
    recurrence: "daily",
    sortOrder: 10,
  },
  {
    id: "t11",
    title: "Do Something Kind",
    description: "Do something nice for someone without being asked",
    category: "kindness",
    emoji: "\uD83D\uDC9D",
    points: 15,
    requiresEvidence: true,
    evidenceType: "parent-verify",
    isCompleted: false,
    parentVerified: false,
    isSillyChallenge: false,
    recurrence: "daily",
    sortOrder: 11,
  },
  {
    id: "t12",
    title: "Silly Challenge!",
    description: SILLY_CHALLENGES[0],
    category: "silly-challenge",
    emoji: "\uD83E\uDD2A",
    points: 10,
    requiresEvidence: false,
    isCompleted: false,
    parentVerified: false,
    isSillyChallenge: true,
    sillyPrompt: SILLY_CHALLENGES[0],
    recurrence: "daily",
    sortOrder: 12,
  },
];

const DEFAULT_REWARDS: Reward[] = [
  {
    id: "r1",
    title: "30 Min Tablet Time",
    description: "Enjoy 30 minutes on the tablet",
    emoji: "\uD83D\uDCF1",
    pointsCost: 20,
    category: "screen-time",
    isUnlocked: true,
    requiresParentApproval: false,
    timeLimitMinutes: 30,
  },
  {
    id: "r2",
    title: "Watch a Show",
    description: "Watch one episode of a show",
    emoji: "\uD83D\uDCFA",
    pointsCost: 25,
    category: "screen-time",
    isUnlocked: true,
    requiresParentApproval: false,
    timeLimitMinutes: 30,
  },
  {
    id: "r3",
    title: "Game Time",
    description: "Play a video game for 30 minutes",
    emoji: "\uD83C\uDFAE",
    pointsCost: 30,
    category: "screen-time",
    isUnlocked: true,
    requiresParentApproval: false,
    timeLimitMinutes: 30,
  },
  {
    id: "r4",
    title: "Art Supplies",
    description: "Pick a new art supply from the craft box",
    emoji: "\uD83C\uDFA8",
    pointsCost: 40,
    category: "activity",
    isUnlocked: true,
    requiresParentApproval: true,
  },
  {
    id: "r5",
    title: "Extra Story at Bedtime",
    description: "One extra story before bed tonight",
    emoji: "\uD83D\uDCD6",
    pointsCost: 15,
    category: "privilege",
    isUnlocked: true,
    requiresParentApproval: false,
  },
  {
    id: "r6",
    title: "Stay Up 15 Min Late",
    description: "Bedtime extended by 15 minutes",
    emoji: "\uD83C\uDF19",
    pointsCost: 35,
    category: "privilege",
    isUnlocked: true,
    requiresParentApproval: true,
  },
  {
    id: "r7",
    title: "Pick a Treat",
    description: "Choose a small treat from the treat jar",
    emoji: "\uD83C\uDF6C",
    pointsCost: 25,
    category: "treat",
    isUnlocked: true,
    requiresParentApproval: true,
  },
  {
    id: "r8",
    title: "Movie Night Pick",
    description: "You get to pick the family movie!",
    emoji: "\uD83C\uDF7F",
    pointsCost: 50,
    category: "special",
    isUnlocked: true,
    requiresParentApproval: true,
    cooldownHours: 168, // once per week
  },
  {
    id: "r9",
    title: "Friend Playdate",
    description: "Schedule a playdate with a friend",
    emoji: "\uD83D\uDC6F",
    pointsCost: 60,
    category: "special",
    isUnlocked: true,
    requiresParentApproval: true,
    cooldownHours: 168,
  },
];

const DEFAULT_DEVICE_LIMITS: DeviceLimit[] = [
  {
    id: "d1",
    appName: "YouTube Kids",
    emoji: "\u25B6\uFE0F",
    dailyLimitMinutes: 60,
    usedMinutes: 0,
    isLocked: false,
    isRestricted: false,
    schedule: { allowedStart: "08:00", allowedEnd: "19:00" },
  },
  {
    id: "d2",
    appName: "Roblox",
    emoji: "\uD83C\uDFAE",
    dailyLimitMinutes: 45,
    usedMinutes: 0,
    isLocked: true,
    isRestricted: false,
    schedule: { allowedStart: "15:00", allowedEnd: "19:00" },
  },
  {
    id: "d3",
    appName: "Tablet Games",
    emoji: "\uD83D\uDCF1",
    dailyLimitMinutes: 30,
    usedMinutes: 0,
    isLocked: false,
    isRestricted: false,
    schedule: { allowedStart: "08:00", allowedEnd: "20:00" },
  },
  {
    id: "d4",
    appName: "Netflix",
    emoji: "\uD83C\uDFAC",
    dailyLimitMinutes: 60,
    usedMinutes: 0,
    isLocked: false,
    isRestricted: false,
    schedule: { allowedStart: "08:00", allowedEnd: "20:00" },
  },
];

// ============================================================
// Store Functions
// ============================================================

function getDefaultState(): NoraOSState {
  return {
    child: { ...DEFAULT_CHILD },
    tasks: DEFAULT_TASKS.map((t) => ({ ...t })),
    rewards: DEFAULT_REWARDS.map((r) => ({ ...r })),
    deviceLimits: DEFAULT_DEVICE_LIMITS.map((d) => ({ ...d })),
    feedback: [],
    dailyProgress: [],
  };
}

export function loadState(): NoraOSState {
  if (typeof window === "undefined") return getDefaultState();
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch {
    // Fall through to default
  }
  const state = getDefaultState();
  saveState(state);
  return state;
}

export function saveState(state: NoraOSState): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage full or unavailable
  }
}

export function resetState(): NoraOSState {
  const state = getDefaultState();
  saveState(state);
  return state;
}

// ============================================================
// Task Operations
// ============================================================

export function completeTask(state: NoraOSState, taskId: string): NoraOSState {
  const task = state.tasks.find((t) => t.id === taskId);
  if (!task || task.isCompleted) return state;

  task.isCompleted = true;
  task.completedAt = new Date().toISOString();

  // If no evidence required or no parent verification needed, award points
  if (!task.requiresEvidence || task.evidenceType !== "parent-verify") {
    state.child.totalPoints += task.points;
  }

  updateLevel(state);
  updateDailyProgress(state);
  saveState(state);
  return { ...state };
}

export function verifyTask(
  state: NoraOSState,
  taskId: string,
  feedback?: { rating: 1 | 2 | 3 | 4 | 5; comment?: string; bonusPoints?: number }
): NoraOSState {
  const task = state.tasks.find((t) => t.id === taskId);
  if (!task) return state;

  task.parentVerified = true;

  // Award base points if they weren't awarded already
  if (task.evidenceType === "parent-verify") {
    state.child.totalPoints += task.points;
  }

  // Add parent feedback
  if (feedback) {
    const fb: ParentFeedback = {
      id: generateId(),
      taskId,
      rating: feedback.rating,
      comment: feedback.comment,
      bonusPoints: feedback.bonusPoints || 0,
      createdAt: new Date().toISOString(),
    };
    state.feedback.push(fb);
    state.child.totalPoints += fb.bonusPoints;
  }

  updateLevel(state);
  updateDailyProgress(state);
  saveState(state);
  return { ...state };
}

export function addTask(state: NoraOSState, task: Omit<Task, "id" | "isCompleted" | "parentVerified" | "completedAt">): NoraOSState {
  state.tasks.push({
    ...task,
    id: generateId(),
    isCompleted: false,
    parentVerified: false,
  });
  saveState(state);
  return { ...state };
}

export function removeTask(state: NoraOSState, taskId: string): NoraOSState {
  state.tasks = state.tasks.filter((t) => t.id !== taskId);
  saveState(state);
  return { ...state };
}

export function updateTask(state: NoraOSState, taskId: string, updates: Partial<Task>): NoraOSState {
  const task = state.tasks.find((t) => t.id === taskId);
  if (task) {
    Object.assign(task, updates);
    saveState(state);
  }
  return { ...state };
}

export function resetDailyTasks(state: NoraOSState): NoraOSState {
  // Reset daily tasks and assign a new silly challenge
  const sillyIdx = Math.floor(Math.random() * SILLY_CHALLENGES.length);
  state.tasks.forEach((t) => {
    if (t.recurrence === "daily") {
      t.isCompleted = false;
      t.completedAt = undefined;
      t.parentVerified = false;
      t.evidenceUrl = undefined;
    }
    if (t.isSillyChallenge) {
      t.description = SILLY_CHALLENGES[sillyIdx];
      t.sillyPrompt = SILLY_CHALLENGES[sillyIdx];
    }
  });

  // Reset device usage
  state.deviceLimits.forEach((d) => {
    d.usedMinutes = 0;
  });

  // Update streak
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayKey = yesterday.toISOString().split("T")[0];
  const yesterdayProgress = state.dailyProgress.find((d) => d.date === yesterdayKey);
  if (yesterdayProgress && yesterdayProgress.tasksCompleted >= Math.floor(yesterdayProgress.totalTasks * 0.7)) {
    state.child.currentStreak += 1;
    if (state.child.currentStreak > state.child.longestStreak) {
      state.child.longestStreak = state.child.currentStreak;
    }
  } else {
    state.child.currentStreak = 0;
  }

  saveState(state);
  return { ...state };
}

// ============================================================
// Reward Operations
// ============================================================

export function redeemReward(state: NoraOSState, rewardId: string): NoraOSState {
  const reward = state.rewards.find((r) => r.id === rewardId);
  if (!reward || !reward.isUnlocked) return state;

  const availablePoints = state.child.totalPoints - state.child.spentPoints;
  if (availablePoints < reward.pointsCost) return state;

  // Check cooldown
  if (reward.cooldownHours && reward.lastRedeemedAt) {
    const cooldownEnd = new Date(reward.lastRedeemedAt).getTime() + reward.cooldownHours * 60 * 60 * 1000;
    if (Date.now() < cooldownEnd) return state;
  }

  state.child.spentPoints += reward.pointsCost;
  reward.lastRedeemedAt = new Date().toISOString();
  saveState(state);
  return { ...state };
}

export function addReward(state: NoraOSState, reward: Omit<Reward, "id" | "isUnlocked" | "lastRedeemedAt">): NoraOSState {
  state.rewards.push({
    ...reward,
    id: generateId(),
    isUnlocked: true,
  });
  saveState(state);
  return { ...state };
}

export function removeReward(state: NoraOSState, rewardId: string): NoraOSState {
  state.rewards = state.rewards.filter((r) => r.id !== rewardId);
  saveState(state);
  return { ...state };
}

export function updateReward(state: NoraOSState, rewardId: string, updates: Partial<Reward>): NoraOSState {
  const reward = state.rewards.find((r) => r.id === rewardId);
  if (reward) {
    Object.assign(reward, updates);
    saveState(state);
  }
  return { ...state };
}

// ============================================================
// Device Limit Operations
// ============================================================

export function updateDeviceLimit(state: NoraOSState, deviceId: string, updates: Partial<DeviceLimit>): NoraOSState {
  const device = state.deviceLimits.find((d) => d.id === deviceId);
  if (device) {
    Object.assign(device, updates);
    saveState(state);
  }
  return { ...state };
}

export function addDeviceLimit(state: NoraOSState, device: Omit<DeviceLimit, "id">): NoraOSState {
  state.deviceLimits.push({
    ...device,
    id: generateId(),
  });
  saveState(state);
  return { ...state };
}

export function removeDeviceLimit(state: NoraOSState, deviceId: string): NoraOSState {
  state.deviceLimits = state.deviceLimits.filter((d) => d.id !== deviceId);
  saveState(state);
  return { ...state };
}

// ============================================================
// Helpers
// ============================================================

function updateLevel(state: NoraOSState): void {
  const newLevel = calculateLevel(state.child.totalPoints);
  state.child.level = newLevel;
  state.child.title = LEVEL_TITLES[newLevel] || LEVEL_TITLES[10];
}

function updateDailyProgress(state: NoraOSState): void {
  const today = getTodayKey();
  const dailyTasks = state.tasks.filter((t) => t.recurrence === "daily");
  const completed = dailyTasks.filter((t) => t.isCompleted).length;

  let progress = state.dailyProgress.find((d) => d.date === today);
  if (!progress) {
    progress = {
      date: today,
      totalPoints: 0,
      tasksCompleted: 0,
      totalTasks: dailyTasks.length,
      streak: state.child.currentStreak,
    };
    state.dailyProgress.push(progress);
  }

  progress.tasksCompleted = completed;
  progress.totalTasks = dailyTasks.length;
  progress.totalPoints = state.child.totalPoints;
  progress.streak = state.child.currentStreak;
}

export function getAvailablePoints(state: NoraOSState): number {
  return state.child.totalPoints - state.child.spentPoints;
}

export function getDailyCompletionPercent(state: NoraOSState): number {
  const dailyTasks = state.tasks.filter((t) => t.recurrence === "daily");
  if (dailyTasks.length === 0) return 0;
  const completed = dailyTasks.filter((t) => t.isCompleted).length;
  return Math.round((completed / dailyTasks.length) * 100);
}

export function getPendingVerifications(state: NoraOSState): Task[] {
  return state.tasks.filter(
    (t) => t.isCompleted && t.requiresEvidence && t.evidenceType === "parent-verify" && !t.parentVerified
  );
}

export function getRandomSillyChallenge(): string {
  return SILLY_CHALLENGES[Math.floor(Math.random() * SILLY_CHALLENGES.length)];
}
