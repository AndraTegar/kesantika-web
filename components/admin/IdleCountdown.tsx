"use client";

import { useState, useEffect, MutableRefObject } from "react";
import { IDLE_LIMIT_SECONDS } from "./types";

interface IdleCountdownProps {
  lastActivityRef: MutableRefObject<number>;
  onTimeout?: () => void;
}

export default function IdleCountdown({
  lastActivityRef,
  onTimeout,
}: IdleCountdownProps) {
  const [remainingSeconds, setRemainingSeconds] =
    useState<number>(IDLE_LIMIT_SECONDS);

  useEffect(() => {
    const timer = setInterval(() => {
      const elapsedSeconds = Math.floor(
        (Date.now() - lastActivityRef.current) / 1000
      );
      const timeLeft = Math.max(IDLE_LIMIT_SECONDS - elapsedSeconds, 0);
      setRemainingSeconds(timeLeft);

      if (timeLeft <= 0) {
        clearInterval(timer);
        onTimeout?.();
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [lastActivityRef, onTimeout]);

  const minutesLeft = String(Math.floor(remainingSeconds / 60)).padStart(2, "0");
  const secondsLeft = String(remainingSeconds % 60).padStart(2, "0");

  return (
    <>
      {minutesLeft}:{secondsLeft}
    </>
  );
}