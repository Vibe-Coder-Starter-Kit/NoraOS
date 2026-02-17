// ============================================================
// NoraOS Type Definitions
// ============================================================

export interface Task {
  id: string;
  title: string;
  description: string;
  category: TaskCategory;
  emoji: string;
  points: number;
  requiresEvidence: boolean;
  evidenceType?: "photo" | "checkbox" | "timer" | "parent-verify";
  isCompleted: boolean;
  completedAt?: string;
  evidenceUrl?: string;
  parentVerified: boolean;
  isSillyChallenge: boolean;
  sillyPrompt?: string;
  recurrence: "daily" | "weekly" | "one-time";
  sortOrder: number;
}

export type TaskCategory =
  | "morning-routine"
  | "school"
  | "chores"
  | "self-care"
  | "kindness"
  | "creative"
  | "silly-challenge"
  | "bonus";

export const TASK_CATEGORY_CONFIG: Record<
  TaskCategory,
  { label: string; emoji: string; color: string; bgColor: string }
> = {
  "morning-routine": {
    label: "Morning Routine",
    emoji: "\u2600\uFE0F",
    color: "text-amber-600",
    bgColor: "bg-nora-sunshine",
  },
  school: {
    label: "School",
    emoji: "\uD83D\uDCDA",
    color: "text-blue-600",
    bgColor: "bg-nora-sky",
  },
  chores: {
    label: "Chores",
    emoji: "\u2728",
    color: "text-green-600",
    bgColor: "bg-nora-mint",
  },
  "self-care": {
    label: "Self Care",
    emoji: "\uD83E\uDDF8",
    color: "text-pink-600",
    bgColor: "bg-nora-blush",
  },
  kindness: {
    label: "Kindness",
    emoji: "\uD83D\uDC9C",
    color: "text-purple-600",
    bgColor: "bg-nora-lavender",
  },
  creative: {
    label: "Creative Time",
    emoji: "\uD83C\uDFA8",
    color: "text-orange-600",
    bgColor: "bg-nora-peach",
  },
  "silly-challenge": {
    label: "Silly Challenge",
    emoji: "\uD83E\uDD2A",
    color: "text-violet-600",
    bgColor: "bg-nora-cloud",
  },
  bonus: {
    label: "Bonus",
    emoji: "\u2B50",
    color: "text-yellow-600",
    bgColor: "bg-nora-sunshine",
  },
};

export interface Reward {
  id: string;
  title: string;
  description: string;
  emoji: string;
  pointsCost: number;
  category: RewardCategory;
  isUnlocked: boolean;
  requiresParentApproval: boolean;
  timeLimitMinutes?: number;
  cooldownHours?: number;
  lastRedeemedAt?: string;
}

export type RewardCategory =
  | "screen-time"
  | "activity"
  | "treat"
  | "privilege"
  | "special";

export const REWARD_CATEGORY_CONFIG: Record<
  RewardCategory,
  { label: string; emoji: string; color: string }
> = {
  "screen-time": {
    label: "Screen Time",
    emoji: "\uD83D\uDCF1",
    color: "bg-nora-sky",
  },
  activity: {
    label: "Fun Activity",
    emoji: "\uD83C\uDFAE",
    color: "bg-nora-mint",
  },
  treat: { label: "Treat", emoji: "\uD83C\uDF6D", color: "bg-nora-peach" },
  privilege: {
    label: "Privilege",
    emoji: "\uD83D\uDC51",
    color: "bg-nora-sunshine",
  },
  special: {
    label: "Special Reward",
    emoji: "\uD83C\uDF1F",
    color: "bg-nora-lavender",
  },
};

export interface DeviceLimit {
  id: string;
  appName: string;
  emoji: string;
  dailyLimitMinutes: number;
  usedMinutes: number;
  isLocked: boolean;
  isRestricted: boolean;
  schedule?: {
    allowedStart: string; // HH:MM
    allowedEnd: string;
  };
}

export interface ParentFeedback {
  id: string;
  taskId: string;
  rating: 1 | 2 | 3 | 4 | 5;
  comment?: string;
  bonusPoints: number;
  createdAt: string;
}

export interface DailyProgress {
  date: string;
  totalPoints: number;
  tasksCompleted: number;
  totalTasks: number;
  streak: number;
  mood?: "great" | "good" | "okay" | "tough";
}

export interface ChildProfile {
  id: string;
  name: string;
  avatar: string;
  totalPoints: number;
  spentPoints: number;
  currentStreak: number;
  longestStreak: number;
  level: number;
  title: string;
}

// Future: Multi-child support
export interface FamilyProfile {
  id: string;
  familyName: string;
  children: ChildProfile[];
  parentPin: string;
}

// Future: Smart home integration
export interface SmartHomeDevice {
  id: string;
  name: string;
  type: "light" | "speaker" | "display" | "lock";
  isConnected: boolean;
  platform: "google-home" | "alexa" | "homekit" | "smartthings";
}

export interface NoraOSState {
  child: ChildProfile;
  tasks: Task[];
  rewards: Reward[];
  deviceLimits: DeviceLimit[];
  feedback: ParentFeedback[];
  dailyProgress: DailyProgress[];
}

// Silly challenge prompts for engagement
export const SILLY_CHALLENGES: string[] = [
  "Do 5 jumping jacks while making a silly face!",
  "Tell someone 3 things you like about them!",
  "Draw a picture of your pet as a superhero!",
  "Make up a silly song about your favorite food!",
  "Do your best robot dance for 30 seconds!",
  "Give someone a compliment sandwich!",
  "Try to balance a book on your head for 10 seconds!",
  "Make the funniest face you can and hold it for 5 seconds!",
  "Invent a new handshake with someone!",
  "Tell a joke to someone and make them laugh!",
  "Pretend to be a penguin for 20 seconds!",
  "Write a tiny thank-you note for someone!",
  "Do a silly walk across the room!",
  "Make up a story about a cloud!",
  "Give yourself a high-five and say something nice!",
];

// Level titles that make Nora feel accomplished
export const LEVEL_TITLES: Record<number, string> = {
  1: "Star Starter",
  2: "Bright Spark",
  3: "Wonder Worker",
  4: "Kindness Keeper",
  5: "Super Organizer",
  6: "Champion Helper",
  7: "Amazing Achiever",
  8: "Brilliant Buddy",
  9: "Magnificent Manager",
  10: "NoraOS Master",
};
