"use client";

import { useState } from "react";
import { Reward, REWARD_CATEGORY_CONFIG } from "@/lib/types";

interface RewardCardProps {
  reward: Reward;
  availablePoints: number;
  onRedeem: (rewardId: string) => void;
}

export default function RewardCard({
  reward,
  availablePoints,
  onRedeem,
}: RewardCardProps) {
  const [showConfirm, setShowConfirm] = useState(false);
  const [redeemed, setRedeemed] = useState(false);
  const config = REWARD_CATEGORY_CONFIG[reward.category];
  const canAfford = availablePoints >= reward.pointsCost;

  // Check cooldown
  let onCooldown = false;
  let cooldownRemaining = "";
  if (reward.cooldownHours && reward.lastRedeemedAt) {
    const cooldownEnd =
      new Date(reward.lastRedeemedAt).getTime() +
      reward.cooldownHours * 60 * 60 * 1000;
    if (Date.now() < cooldownEnd) {
      onCooldown = true;
      const hoursLeft = Math.ceil((cooldownEnd - Date.now()) / (60 * 60 * 1000));
      cooldownRemaining =
        hoursLeft > 24
          ? `${Math.ceil(hoursLeft / 24)}d`
          : `${hoursLeft}h`;
    }
  }

  const handleRedeem = () => {
    if (!canAfford || onCooldown) return;
    if (!showConfirm) {
      setShowConfirm(true);
      return;
    }
    setRedeemed(true);
    onRedeem(reward.id);
    setTimeout(() => {
      setRedeemed(false);
      setShowConfirm(false);
    }, 2000);
  };

  return (
    <div
      className={`nora-card relative overflow-hidden ${
        !canAfford && !redeemed ? "opacity-60" : ""
      } ${redeemed ? "bg-gradient-to-br from-nora-mint/50 to-nora-sunshine/50" : ""}`}
    >
      {redeemed && (
        <div className="absolute inset-0 flex items-center justify-center z-10">
          <div className="text-center animate-pop">
            <div className="text-4xl">{"\uD83C\uDF89"}</div>
            <p className="font-display font-bold text-green-600 mt-1">
              Redeemed!
            </p>
          </div>
        </div>
      )}

      <div className={redeemed ? "opacity-20" : ""}>
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div
              className={`w-12 h-12 ${config.color} rounded-bubbly flex items-center justify-center text-2xl`}
            >
              {reward.emoji}
            </div>
            <div>
              <h3 className="font-display font-semibold text-nora-text">
                {reward.title}
              </h3>
              <p className="text-sm text-nora-text-light">
                {reward.description}
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center gap-2">
            <span className="font-display font-bold text-nora-lavender-deep">
              {"\u2B50"} {reward.pointsCost}
            </span>
            {reward.timeLimitMinutes && (
              <span className="text-xs bg-nora-sky/50 px-2 py-0.5 rounded-full text-blue-600">
                {"\u23F0"} {reward.timeLimitMinutes}min
              </span>
            )}
            {reward.requiresParentApproval && (
              <span className="text-xs bg-nora-peach/50 px-2 py-0.5 rounded-full text-orange-600">
                {"\uD83D\uDC68\u200D\uD83D\uDC69\u200D\uD83D\uDC67"} Parent OK
              </span>
            )}
          </div>

          {onCooldown ? (
            <span className="text-xs font-medium text-nora-text-light bg-gray-100 px-3 py-1.5 rounded-bubbly">
              {"\u23F3"} {cooldownRemaining}
            </span>
          ) : showConfirm ? (
            <div className="flex gap-2">
              <button
                onClick={() => setShowConfirm(false)}
                className="text-xs px-3 py-1.5 rounded-bubbly bg-gray-100 text-nora-text-light hover:bg-gray-200 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleRedeem}
                className="text-xs px-3 py-1.5 rounded-bubbly bg-nora-mint-deep text-green-800 font-bold hover:bg-green-300 transition-colors"
              >
                Yes, redeem!
              </button>
            </div>
          ) : (
            <button
              onClick={handleRedeem}
              disabled={!canAfford}
              className={`text-sm font-display font-semibold px-4 py-2 rounded-bubbly transition-all duration-200 ${
                canAfford
                  ? "bg-nora-lavender-deep text-white hover:bg-purple-400 hover:scale-105 active:scale-95"
                  : "bg-gray-200 text-gray-400 cursor-not-allowed"
              }`}
            >
              {canAfford ? "Get it!" : "Need more \u2B50"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
