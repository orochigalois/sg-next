"use client";

import { useState, useEffect } from "react";
import { parseVocabularyContent } from "@/lib/graphql/client";
import GameStaging, { GameOptions } from "@/components/game/GameStaging";
import GameDictation from "@/components/game/GameDictation";
import FireworksLauncher from "@/components/game/FireworksLauncher";
import { RouteGuard } from "@/components/auth/route-guard";

export default function GamePage() {
  const [started, setStarted] = useState(false);
  const [options, setOptions] = useState<GameOptions | null>(null);
  const [showFireworks, setShowFireworks] = useState(false);
  const [gameData, setGameData] = useState<any[]>([]);

  useEffect(() => {
    // Load selected post data from localStorage
    const savedData = localStorage.getItem("selectedGameData");
    if (savedData) {
      try {
        const post = JSON.parse(savedData);
        const vocabulary = parseVocabularyContent(post.content);
        setGameData(vocabulary);
      } catch (error) {
        console.error("Failed to parse game data:", error);
      }
    }
  }, []);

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
    <RouteGuard>
      {showFireworks ? (
        <FireworksLauncher onStop={handleFireworksStop} />
      ) : started && options ? (
        <GameDictation
          options={options}
          onExit={handleExit}
          onFireworks={handleFireworks}
          gameData={gameData}
        />
      ) : (
        <GameStaging onStart={handleStart} />
      )}
    </RouteGuard>
  );
}
