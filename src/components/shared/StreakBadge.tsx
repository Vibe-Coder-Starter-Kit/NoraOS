"use client";

interface StreakBadgeProps {
  streak: number;
}

export default function StreakBadge({ streak }: StreakBadgeProps) {
  const getStreakEmoji = () => {
    if (streak >= 30) return "\uD83D\uDD25";
    if (streak >= 14) return "\u2B50";
    if (streak >= 7) return "\uD83C\uDF1F";
    if (streak >= 3) return "\u2728";
    return "\uD83D\uDCAB";
  };

  const getStreakMessage = () => {
    if (streak >= 30) return "Unstoppable!";
    if (streak >= 14) return "Amazing streak!";
    if (streak >= 7) return "On a roll!";
    if (streak >= 3) return "Keep it up!";
    if (streak >= 1) return "Great start!";
    return "Start your streak!";
  };

  return (
    <div className="flex items-center gap-2 px-4 py-2 bg-nora-sunshine/60 rounded-bubbly">
      <span className="text-2xl">{getStreakEmoji()}</span>
      <div>
        <div className="font-display font-bold text-amber-700">
          {streak} day{streak !== 1 ? "s" : ""}
        </div>
        <div className="text-xs text-amber-600">{getStreakMessage()}</div>
      </div>
    </div>
  );
}
