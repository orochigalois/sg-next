"use client";

import { useEffect, useRef, useState } from "react";
import { GameOptions } from "./GameStaging";
import Image from "next/image";
import { play_typewriter_sound } from "@/lib/utils";

interface Props {
  options: GameOptions;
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
      "https://static.wixstatic.com/media/e0fbb7_4d2d7bdde9e942048cf365dbb38d1fde~mv2.jpg/v1/fill/w_568,h_384,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/e0fbb7_4d2d7bdde9e942048cf365dbb38d1fde~mv2.jpg",
  },
];

export default function GameDictation({ options }: Props) {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [errors, setErrors] = useState(0);
  const [hintLeft, setHintLeft] = useState(3);
  const [correctMatrix, setCorrectMatrix] = ???

  const entry = mockData[index];
  const maskedSentence = entry.sentence.replace(
    new RegExp(entry.word, "gi"),
    "_____"
  );

  useEffect(() => {
    function handleTyping(e: KeyboardEvent) {
      const typed = e.key;
      const isValid = /^[0-9a-zA-Z -]$/.test(typed);
      if (!isValid) return;

      let isTypo = true;

      for (var i = 0; i < entry.word.length; i++) {
        if (entry.word[i].toUpperCase() === typed.toUpperCase()) {
          // if typed letter is the one from the word
          play_typewriter_sound();
          isTypo = false;

          // $spans[i].classList.remove("transparent");

          // if ($spans[i].classList.contains("bg")) { // if it already has class with the bacground color then check the next one
          //     continue;
          // } else if ($spans[i].classList.contains("bg") === false && $spans[i - 1] === undefined || $spans[i - 1].classList.contains("bg") !== false) { // if it dont have class, if it is not first letter or if the letter before it dont have class (this is done to avoid marking the letters who are not in order for being checked, for example if you have two "A"s so to avoid marking both of them if the first one is at the index 0 and second at index 5 for example)
          //     $spans[i].classList.add("bg");
          //     break;
          // }
        }
      }
    }

    window.addEventListener("keydown", handleTyping);
    return () => window.removeEventListener("keydown", handleTyping);
  }, [index]);

  return (
    <div className="min-h-screen w-full bg-black text-white flex items-center justify-center relative font-audiowide">
      {/* Top-left: Controls */}
      <div className="absolute left-6 top-6 space-y-3 text-sm font-audiowide">
        {["RESTART", "PRONOUNCE", "HINT", "EXIT"].map((label) => (
          <p
            key={label}
            className="cursor-pointer text-orange-400 hover:text-white hover:shadow-[0_0_20px_5px_rgba(255,255,255,0.7)] transition-all duration-300 ease-in-out"
          >
            {label}
          </p>
        ))}
      </div>

      {/* Top-right: Score */}
      <div className="absolute right-6 top-6 text-green-300 text-sm space-y-2 text-right">
        <p>
          <span className="text-green-500">Score</span> {score}/
          {mockData.length}
        </p>
        <p>
          <span className="text-green-500">Error</span> {errors}
        </p>
        <p>
          <span className="text-green-500">Hint</span> {hintLeft}
        </p>
      </div>

      {/* Game Center Content */}
      <div className="text-center space-y-6">
        {/* Word Letter Boxes */}
        <div className="flex justify-center text-2xl">
          {entry.word.split("").map((letter, i) => (
            <span
              key={i}
              className="text-transparent text-[60px] tracking-[1px] bg-[#ECF0F1]"
            >
              {letter}
            </span>
          ))}
        </div>

        {/* Sentence with blank */}
        {options.sentence && (
          <p className="text-white text-lg font-light">{maskedSentence}</p>
        )}

        {/* Translation */}
        {options.translation && (
          <p className="text-white text-base">{entry.translation}</p>
        )}

        {/* Picture */}
        {options.picture && (
          <div className="mt-4">
            <Image
              src={entry.image_url}
              alt={entry.word}
              width={160}
              height={160}
              className="rounded shadow"
            />
          </div>
        )}
      </div>
    </div>
  );
}
