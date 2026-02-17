"use client";

import { DeviceLimit } from "@/lib/types";

interface DeviceLimitsWidgetProps {
  limits: DeviceLimit[];
}

export default function DeviceLimitsWidget({ limits }: DeviceLimitsWidgetProps) {
  return (
    <div className="nora-card bg-gradient-to-br from-nora-sky/30 to-nora-cloud/30">
      <h3 className="font-display font-bold text-lg text-nora-text flex items-center gap-2 mb-4">
        {"\uD83D\uDCF1"} My Screen Time
      </h3>

      <div className="space-y-3">
        {limits.map((device) => {
          const remainingMinutes = Math.max(
            0,
            device.dailyLimitMinutes - device.usedMinutes
          );
          const percentUsed =
            device.dailyLimitMinutes > 0
              ? (device.usedMinutes / device.dailyLimitMinutes) * 100
              : 0;
          const isAlmostDone = percentUsed >= 80;
          const isDone = percentUsed >= 100;

          return (
            <div
              key={device.id}
              className={`flex items-center gap-3 p-3 rounded-bubbly transition-colors ${
                device.isLocked
                  ? "bg-red-50 border border-red-200"
                  : isDone
                  ? "bg-gray-100 border border-gray-200"
                  : isAlmostDone
                  ? "bg-amber-50 border border-amber-200"
                  : "bg-white/60 border border-transparent"
              }`}
            >
              <span className="text-xl">{device.emoji}</span>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <span className="font-display font-medium text-sm text-nora-text truncate">
                    {device.appName}
                  </span>
                  <span
                    className={`text-xs font-bold ${
                      device.isLocked
                        ? "text-red-500"
                        : isDone
                        ? "text-gray-400"
                        : isAlmostDone
                        ? "text-amber-600"
                        : "text-green-600"
                    }`}
                  >
                    {device.isLocked
                      ? "\uD83D\uDD12 Locked"
                      : isDone
                      ? "All used up!"
                      : `${remainingMinutes}m left`}
                  </span>
                </div>

                {/* Progress bar */}
                <div className="mt-1.5 h-2 bg-gray-200/60 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      device.isLocked
                        ? "bg-red-300"
                        : isDone
                        ? "bg-gray-400"
                        : isAlmostDone
                        ? "bg-amber-400"
                        : "bg-nora-sky-deep"
                    }`}
                    style={{ width: `${Math.min(100, percentUsed)}%` }}
                  />
                </div>

                {/* Schedule hint */}
                {device.schedule && !device.isLocked && (
                  <p className="text-xs text-nora-text-light mt-1">
                    {"\u23F0"} {device.schedule.allowedStart} - {device.schedule.allowedEnd}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Android integration notice */}
      <div className="mt-4 p-3 bg-nora-lavender/20 rounded-bubbly">
        <p className="text-xs text-nora-text-light text-center">
          {"\uD83D\uDCF2"} App controls sync with your devices
        </p>
      </div>
    </div>
  );
}
