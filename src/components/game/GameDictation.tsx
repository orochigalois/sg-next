"use client";

import { useEffect, useState } from "react";
import { GameOptions } from "./GameStaging";
import Image from "next/image";
import {
  play_typewriter_sound,
  play_error_sound,
  pronounce,
} from "@/lib/utils";

import { toast } from "sonner";

interface GameData {
  word: string;
  sentence: string;
  translation?: string;
  word_in_native_language?: string;
  sentence_in_native_language?: string;
  image_url?: string;
}

interface Props {
  options: GameOptions;
  onExit: () => void;
  onFireworks: () => void;
  gameData?: GameData[];
}

const mockData = [
  {
    word: "dog",
    sentence: "This is a good dog.",
    translation: "狗",
    image_url:
      "https://thumb.ac-illust.com/4d/4d356f76b7e3d833d739c59dfa41a080_t.jpeg",
  },
  {
    word: "apple",
    sentence: "She eats an apple every day.",
    translation: "苹果",
    image_url:
      "https://static.wixstatic.com/media/e0fbb7_4d2d7bdde9e942048cf365dbb38d1fde~mv2.jpg",
  },
];

export default function GameDictation({
  options,
  onExit,
  onFireworks,
  gameData,
}: Props) {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [errors, setErrors] = useState(0);
  const [hintLeft, setHintLeft] = useState(3);
  const [correctMatrix, setCorrectMatrix] = useState<boolean[][]>([]);

  // Use gameData if provided, otherwise fallback to mockData
  const data = gameData && gameData.length > 0 ? gameData : mockData;
  const entry = data[index];

  const maskedSentence = entry.sentence.replace(
    new RegExp(entry.word, "gi"),
    "_".repeat(entry.word.length)
  );

  // Initialize correctMatrix on first render
  useEffect(() => {
    const initialMatrix = data.map((entry) =>
      Array(entry.word.length).fill(false)
    );
    setCorrectMatrix(initialMatrix);
  }, [data]);
  useEffect(() => {
    options.sound && pronounce(entry.word);
  }, [index]);

  useEffect(() => {
    function handleTyping(e: KeyboardEvent) {
      if (isComplete) return;
      const typed = e.key;
      const isValid = /^[0-9a-zA-Z -]$/.test(typed);
      if (!isValid) return;

      let updated = [...correctMatrix];
      let currentCorrect = updated[index];
      let isTypo = true;

      for (let i = 0; i < entry.word.length; i++) {
        if (
          entry.word[i].toUpperCase() === typed.toUpperCase() &&
          !currentCorrect[i] &&
          (i === 0 || currentCorrect[i - 1])
        ) {
          currentCorrect[i] = true;
          updated[index] = [...currentCorrect];
          setCorrectMatrix(updated);
          play_typewriter_sound();
          isTypo = false;
          break;
        }
      }

      if (isTypo) {
        setErrors((prev) => prev + 1);
        play_error_sound();
      }

      const isWordComplete = updated[index].every((val) => val);
      if (isWordComplete) {
        setScore((prev) => prev + 1);
        toast.success("Correct! Score +1!");
        setTimeout(() => {
          if (index < data.length - 1) {
            setIndex((prev) => prev + 1);
          } else {
            setIsComplete(true);
            onFireworks();
            toast.success("Game completed! 🎉");
          }
        }, 400);
      }
    }

    window.addEventListener("keydown", handleTyping);
    return () => window.removeEventListener("keydown", handleTyping);
  }, [index, isComplete, correctMatrix]);

  const handleControlClick = (action: string) => {
    switch (action) {
      case "RESTART":
        // Reset game state
        setIndex(0);
        setScore(0);
        setErrors(0);
        setHintLeft(3);
        setIsComplete(false);
        const resetMatrix = data.map((entry) =>
          Array(entry.word.length).fill(false)
        );
        setCorrectMatrix(resetMatrix);
        break;
      case "PRONOUNCE":
        pronounce(entry.word);
        break;
      case "HINT":
        if (hintLeft > 0) {
          const updated = [...correctMatrix];
          const currentCorrect = [...updated[index]];
          let revealed = false;

          for (let i = 0; i < currentCorrect.length; i++) {
            if (!currentCorrect[i] && (i === 0 || currentCorrect[i - 1])) {
              currentCorrect[i] = true;
              updated[index] = currentCorrect;
              setCorrectMatrix(updated);
              setHintLeft((prev) => prev - 1);
              play_typewriter_sound();
              toast.success("Left hints minus one!");
              revealed = true;
              break;
            }
          }

          if (revealed) {
            const isWordComplete = currentCorrect.every((val) => val);
            if (isWordComplete) {
              setScore((prev) => prev + 1);
              setTimeout(() => {
                if (index < data.length - 1) {
                  setIndex((prev) => prev + 1);
                }
              }, 400);
            }
          }
        } else {
          play_error_sound();
          toast.error("No more hints left!");
        }
        break;

      case "EXIT":
        onExit();
        break;
      default:
        break;
    }
  };
  // Custom loader (bypasses domain check)
  const unoptimizedLoader = ({ src }: { src: string }) => src;

  return (
    <div className="min-h-screen w-full bg-black text-white flex items-center justify-center relative">
      {/* Top-left: Controls */}
      <div className="absolute left-6 top-6 space-y-3 p-5 text-sm bg-black/70 z-[1001]">
        {["RESTART", "PRONOUNCE", "HINT", "EXIT"].map((label) => (
          <p
            key={label}
            className="text-shadow-glow cursor-pointer text-orange-400 transition-all duration-100 ease-in-out orbitron text-2xl"
            onClick={() => handleControlClick(label)}
          >
            {label}
          </p>
        ))}
      </div>

      {/* Top-right: Score */}
      <div className="absolute right-6 top-6 text-green-500 bg-black/70 z-[1001] p-5 space-y-3 text-right orbitron text-2xl">
        <p>
          <span>Score</span> {score}/{data.length}
        </p>
        <p>
          <span>Error</span> {errors}
        </p>
        <p>
          <span>Hint</span> {hintLeft}
        </p>
      </div>

      {/* Game Center Content */}
      <div className="text-center space-y-6 z-[1001] absolute">
        {/* Word Letter Boxes */}
        <div className="flex justify-center text-2xl">
          {entry.word.split("").map((letter, i) => (
            <span
              key={i}
              className={`text-[60px] tracking-[1px] ${
                correctMatrix[index]?.[i]
                  ? "text-black bg-[#04AF71]"
                  : "text-transparent bg-[#ECF0F1]"
              }`}
            >
              {letter}
            </span>
          ))}
        </div>

        {/* Sentence with blank */}
        {options.sentence && (
          <p className="text-white bg-black/70 text-2xl font-light">
            {maskedSentence}
          </p>
        )}

        {/* Translation */}
        {options.translation && (
          <p className="text-white bg-black/70 text-2xl">
            {(entry as any).translation ||
              (entry as any).word_in_native_language}
          </p>
        )}
      </div>
      {/* Picture */}
      {options.picture && entry.image_url && (
        <div className="absolute inset-0 z-0">
          <Image
            loader={unoptimizedLoader}
            src={entry.image_url}
            alt="Background"
            fill
            sizes="100vw"
            className="object-fill"
            priority
          />
        </div>
      )}
    </div>
  );
}
