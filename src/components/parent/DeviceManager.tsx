"use client";

import { useState } from "react";
import { DeviceLimit } from "@/lib/types";

interface DeviceManagerProps {
  devices: DeviceLimit[];
  onUpdate: (deviceId: string, updates: Partial<DeviceLimit>) => void;
  onAdd: (device: Omit<DeviceLimit, "id">) => void;
  onRemove: (deviceId: string) => void;
}

export default function DeviceManager({
  devices,
  onUpdate,
  onAdd,
  onRemove,
}: DeviceManagerProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [newAppName, setNewAppName] = useState("");
  const [newEmoji, setNewEmoji] = useState("\uD83D\uDCF1");
  const [newDailyLimit, setNewDailyLimit] = useState(60);
  const [newScheduleStart, setNewScheduleStart] = useState("08:00");
  const [newScheduleEnd, setNewScheduleEnd] = useState("20:00");

  const handleAdd = () => {
    if (!newAppName.trim()) return;
    onAdd({
      appName: newAppName,
      emoji: newEmoji,
      dailyLimitMinutes: newDailyLimit,
      usedMinutes: 0,
      isLocked: false,
      isRestricted: false,
      schedule: { allowedStart: newScheduleStart, allowedEnd: newScheduleEnd },
    });
    setNewAppName("");
    setNewEmoji("\uD83D\uDCF1");
    setNewDailyLimit(60);
    setShowAddForm(false);
  };

  return (
    <div className="space-y-4">
      {/* Android integration notice */}
      <div className="bg-nora-sky/30 rounded-cloud p-4 border border-nora-sky-deep/30">
        <div className="flex items-start gap-3">
          <span className="text-2xl">{"\uD83D\uDCF2"}</span>
          <div>
            <h4 className="font-display font-bold text-blue-800">Android App Integration</h4>
            <p className="text-sm text-blue-700 mt-1">
              Device controls will sync with the NoraOS Android companion app installed on each device.
              The companion app manages app locking, time tracking, and schedule enforcement.
            </p>
            <p className="text-xs text-blue-600 mt-2 bg-blue-50 inline-block px-2 py-1 rounded">
              {"\uD83D\uDEA7"} Android app coming soon - controls shown here for planning
            </p>
          </div>
        </div>
      </div>

      {/* Device list */}
      <div className="space-y-3">
        {devices.map((device) => {
          const percentUsed =
            device.dailyLimitMinutes > 0
              ? Math.round((device.usedMinutes / device.dailyLimitMinutes) * 100)
              : 0;

          return (
            <div
              key={device.id}
              className="bg-white rounded-bubbly p-5 border border-nora-lavender/10 hover:border-nora-lavender/30 transition-colors"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{device.emoji}</span>
                  <div>
                    <h4 className="font-display font-semibold text-nora-text">
                      {device.appName}
                    </h4>
                    <p className="text-xs text-nora-text-light">
                      {device.usedMinutes}m used / {device.dailyLimitMinutes}m limit ({percentUsed}%)
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => {
                    if (confirm(`Remove "${device.appName}"?`)) onRemove(device.id);
                  }}
                  className="p-2 rounded-full hover:bg-red-100 text-nora-text-light hover:text-red-500 transition-colors"
                >
                  {"\uD83D\uDDD1\uFE0F"}
                </button>
              </div>

              <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {/* Daily Limit */}
                <div>
                  <label className="text-xs font-semibold text-nora-text-light block mb-1">
                    Daily Limit (min)
                  </label>
                  <input
                    type="number"
                    value={device.dailyLimitMinutes}
                    onChange={(e) =>
                      onUpdate(device.id, {
                        dailyLimitMinutes: Math.max(0, parseInt(e.target.value) || 0),
                      })
                    }
                    className="nora-input text-center"
                    min={0}
                    step={15}
                  />
                </div>

                {/* Schedule Start */}
                <div>
                  <label className="text-xs font-semibold text-nora-text-light block mb-1">
                    Available From
                  </label>
                  <input
                    type="time"
                    value={device.schedule?.allowedStart || "08:00"}
                    onChange={(e) =>
                      onUpdate(device.id, {
                        schedule: {
                          allowedStart: e.target.value,
                          allowedEnd: device.schedule?.allowedEnd || "20:00",
                        },
                      })
                    }
                    className="nora-input"
                  />
                </div>

                {/* Schedule End */}
                <div>
                  <label className="text-xs font-semibold text-nora-text-light block mb-1">
                    Available Until
                  </label>
                  <input
                    type="time"
                    value={device.schedule?.allowedEnd || "20:00"}
                    onChange={(e) =>
                      onUpdate(device.id, {
                        schedule: {
                          allowedStart: device.schedule?.allowedStart || "08:00",
                          allowedEnd: e.target.value,
                        },
                      })
                    }
                    className="nora-input"
                  />
                </div>

                {/* Controls */}
                <div className="space-y-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={device.isLocked}
                      onChange={(e) => onUpdate(device.id, { isLocked: e.target.checked })}
                      className="w-4 h-4 rounded accent-red-500"
                    />
                    <span className="text-sm text-nora-text">
                      {"\uD83D\uDD12"} Locked
                    </span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={device.isRestricted}
                      onChange={(e) => onUpdate(device.id, { isRestricted: e.target.checked })}
                      className="w-4 h-4 rounded accent-amber-500"
                    />
                    <span className="text-sm text-nora-text">
                      {"\u26A0\uFE0F"} Restricted
                    </span>
                  </label>
                </div>
              </div>

              {/* Usage bar */}
              <div className="mt-3 h-2 bg-gray-200/60 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    percentUsed >= 100
                      ? "bg-red-400"
                      : percentUsed >= 80
                      ? "bg-amber-400"
                      : "bg-nora-sky-deep"
                  }`}
                  style={{ width: `${Math.min(100, percentUsed)}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Device Form */}
      {showAddForm ? (
        <div className="bg-white rounded-cloud p-6 border-2 border-nora-lavender/30 space-y-4">
          <h3 className="font-display font-bold text-nora-text">Add App / Device</h3>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="text-xs font-semibold text-nora-text-light block mb-1">App Name</label>
              <input
                type="text"
                value={newAppName}
                onChange={(e) => setNewAppName(e.target.value)}
                placeholder="e.g., Minecraft"
                className="nora-input"
              />
            </div>
            <div className="flex gap-4">
              <div>
                <label className="text-xs font-semibold text-nora-text-light block mb-1">Emoji</label>
                <input
                  type="text"
                  value={newEmoji}
                  onChange={(e) => setNewEmoji(e.target.value)}
                  className="nora-input w-16 text-center text-xl"
                />
              </div>
              <div className="flex-1">
                <label className="text-xs font-semibold text-nora-text-light block mb-1">
                  Daily Limit (min)
                </label>
                <input
                  type="number"
                  value={newDailyLimit}
                  onChange={(e) => setNewDailyLimit(Math.max(0, parseInt(e.target.value) || 0))}
                  className="nora-input text-center"
                  min={0}
                  step={15}
                />
              </div>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="text-xs font-semibold text-nora-text-light block mb-1">Available From</label>
              <input
                type="time"
                value={newScheduleStart}
                onChange={(e) => setNewScheduleStart(e.target.value)}
                className="nora-input"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-nora-text-light block mb-1">Available Until</label>
              <input
                type="time"
                value={newScheduleEnd}
                onChange={(e) => setNewScheduleEnd(e.target.value)}
                className="nora-input"
              />
            </div>
          </div>
          <div className="flex gap-2">
            <button onClick={handleAdd} className="nora-btn-primary">Add App</button>
            <button onClick={() => setShowAddForm(false)} className="nora-btn-ghost">Cancel</button>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setShowAddForm(true)}
          className="w-full nora-card text-center text-nora-text-light hover:text-nora-text hover:bg-nora-lavender/10 border-2 border-dashed border-nora-lavender/30 hover:border-nora-lavender-deep/50 transition-all"
        >
          <span className="text-2xl">{"\u2795"}</span>
          <p className="font-display font-semibold mt-1">Add App / Device</p>
        </button>
      )}
    </div>
  );
}
