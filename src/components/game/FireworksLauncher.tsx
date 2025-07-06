"use client";

import { useEffect, useRef } from "react";
import { createFireworksEngine } from "@/lib/utils";

interface Props {
  onStop: () => void;
}

export default function FireworksLauncher({ onStop }: Props) {
  const engineRef = useRef<ReturnType<typeof createFireworksEngine> | null>(
    null
  );

  useEffect(() => {
    engineRef.current = createFireworksEngine();
    triggerFireworks();
  }, []);

  const triggerFireworks = () => {
    const engine = engineRef.current;
    if (!engine) return;

    // Start and fade in canvas manually
    engine.start();

    const canvas = document.querySelector("canvas");
    if (canvas) {
      canvas.style.opacity = "0";
      canvas.style.display = "block";
      canvas.style.transition = "opacity 2s";
      requestAnimationFrame(() => {
        canvas.style.opacity = "1";
      });
    }

    // Launch fireworks on interval
    const interval = setInterval(() => engine.launch(), 3000);
    setTimeout(() => {
      clearInterval(interval);
      engine.stop();
      onStop();
    }, 10000); // stop after 20 seconds
  };

  return <></>;
}
