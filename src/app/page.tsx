"use client";

import { useState } from "react";
import Link from "next/link";

export default function HomePage() {
  const [showParentEntry, setShowParentEntry] = useState(false);
  const [pin, setPin] = useState("");
  const [pinError, setPinError] = useState(false);

  const handleParentAccess = () => {
    // Default PIN is 1234 - parent can change this later
    if (pin === "1234") {
      window.location.href = "/parent";
    } else {
      setPinError(true);
      setTimeout(() => setPinError(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-nora-cloud via-nora-cream to-nora-lavender/20 flex flex-col items-center justify-center p-4">
      {/* Floating decorations */}
      <div className="fixed top-10 left-10 text-4xl animate-float opacity-30 select-none">
        {"\u2B50"}
      </div>
      <div className="fixed top-20 right-16 text-3xl animate-float-slow opacity-30 select-none">
        {"\uD83C\uDF1F"}
      </div>
      <div className="fixed bottom-20 left-20 text-3xl animate-float opacity-30 select-none">
        {"\uD83D\uDC9C"}
      </div>
      <div className="fixed bottom-10 right-10 text-4xl animate-float-slow opacity-30 select-none">
        {"\u2728"}
      </div>

      {/* Main content */}
      <div className="text-center space-y-8 max-w-lg mx-auto">
        {/* Logo area */}
        <div className="animate-breathe">
          <div className="text-8xl mb-4 select-none">{"\uD83E\uDD84"}</div>
          <h1 className="font-display text-5xl md:text-6xl font-bold text-nora-text">
            Nora<span className="text-nora-lavender-deep">OS</span>
          </h1>
          <p className="font-body text-nora-text-light text-lg mt-2">
            My Awesome Day Organizer
          </p>
        </div>

        {/* Child entry - big and inviting */}
        <Link
          href="/nora"
          className="block nora-card bg-gradient-to-br from-nora-lavender/60 to-nora-sky/60 hover:from-nora-lavender/80 hover:to-nora-sky/80 transform hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
        >
          <div className="text-5xl mb-3">{"\uD83C\uDF1F"}</div>
          <h2 className="font-display text-2xl font-bold text-nora-text">
            {"Nora's Dashboard"}
          </h2>
          <p className="text-nora-text-light mt-1">
            Check my tasks and earn rewards!
          </p>
        </Link>

        {/* Parent entry - smaller, more subtle */}
        {!showParentEntry ? (
          <button
            onClick={() => setShowParentEntry(true)}
            className="nora-btn-ghost text-sm mx-auto block"
          >
            {"\uD83D\uDD12"} Parent Dashboard
          </button>
        ) : (
          <div className="nora-card bg-white/80 space-y-4">
            <h3 className="font-display text-lg font-semibold text-nora-text">
              {"\uD83D\uDD10"} Parent Access
            </h3>
            <div className="flex gap-2">
              <input
                type="password"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleParentAccess()}
                placeholder="Enter PIN"
                maxLength={8}
                className={`nora-input text-center text-xl tracking-widest ${
                  pinError ? "border-red-400 shake" : ""
                }`}
                autoFocus
              />
              <button
                onClick={handleParentAccess}
                className="nora-btn-primary whitespace-nowrap"
              >
                Go
              </button>
            </div>
            {pinError && (
              <p className="text-red-400 text-sm font-medium animate-pop">
                Hmm, that&apos;s not right. Try again!
              </p>
            )}
            <p className="text-xs text-nora-text-light">
              Default PIN: 1234
            </p>
            <button
              onClick={() => {
                setShowParentEntry(false);
                setPin("");
              }}
              className="text-sm text-nora-text-light hover:text-nora-text"
            >
              Cancel
            </button>
          </div>
        )}
      </div>

      {/* Version footer */}
      <p className="fixed bottom-4 text-xs text-nora-text-light/50 font-body">
        NoraOS v0.1.0
      </p>
    </div>
  );
}
