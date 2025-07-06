"use client";

import { useState } from "react";
import GameStaging, { GameOptions } from "@/components/game/GameStaging";
import GameDictation from "@/components/game/GameDictation";
import FireworksLauncher from "@/components/game/FireworksLauncher";

export default function GamePage() {
  const [started, setStarted] = useState(false);
  const [options, setOptions] = useState<GameOptions | null>(null);
  const [showFireworks, setShowFireworks] = useState(false);

  const handleStart = (selectedOptions: GameOptions) => {
    setOptions(selectedOptions);
    setStarted(true);
  };

  const handleExit = () => {
    setStarted(false);
    setOptions(null);
  };

  const handleFireworks = () => {
    setShowFireworks(true);
    console.log("Fireworks triggered!");
  };

  const handleFireworksStop = () => {
    setShowFireworks(false);
    setStarted(false);
    setOptions(null);
  };

  return (
    <>
      {showFireworks ? (
        <FireworksLauncher onStop={handleFireworksStop} />
      ) : started && options ? (
        <GameDictation
          options={options}
          onExit={handleExit}
          onFireworks={handleFireworks}
        />
      ) : (
        <GameStaging onStart={handleStart} />
      )}
    </>
  );
}
