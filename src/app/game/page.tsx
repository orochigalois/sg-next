"use client";

import { useState } from "react";
import GameStaging, { GameOptions } from "@/components/game/GameStaging";
import GameDictation from "@/components/game/GameDictation";
import FireworksLauncher from "@/components/game/FireworksLauncher";

export default function GamePage() {
  const [started, setStarted] = useState(false);
  const [options, setOptions] = useState<GameOptions | null>(null);

  const handleStart = (selectedOptions: GameOptions) => {
    setOptions(selectedOptions);
    setStarted(true);
  };

  const handleExit = () => {
    setStarted(false);
    setOptions(null);
  };

  return (
    <>
      {started && options ? (
        <GameDictation options={options} onExit={handleExit} />
      ) : (
        <GameStaging onStart={handleStart} />
      )}
    </>
  );
}
