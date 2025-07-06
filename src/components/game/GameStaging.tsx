"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
interface Props {
  onStart: (options: GameOptions) => void;
}

export interface GameOptions {
  sound: boolean;
  picture: boolean;
  sentence: boolean;
  translation: boolean;
}

export default function GameStaging({ onStart }: Props) {
  const router = useRouter();
  const [options, setOptions] = useState<GameOptions>({
    sound: true,
    picture: true,
    sentence: true,
    translation: true,
  });

  const toggleOption = (key: keyof GameOptions) => {
    setOptions((prev) => ({ ...prev, [key]: !prev[key] }));
  };
  const onBack = () => {
    router.push("/dashboard");
    console.log("Back button clicked");
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-black text-green-300 orbitron space-y-6">
      <div className="space-y-4 text-xl">
        {(
          [
            "sound",
            "picture",
            "sentence",
            "translation",
          ] as (keyof GameOptions)[]
        ).map((opt) => (
          <label key={opt} className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={options[opt]}
              onChange={() => toggleOption(opt)}
              className="accent-green-400 w-5 h-5"
            />
            <span className="capitalize">{opt}</span>
          </label>
        ))}
      </div>

      <button
        className="cursor-pointer mt-12 text-5xl text-orange-400 text-shadow-glow orbitron transition-all"
        onClick={() => onStart(options)}
      >
        START
      </button>
      <button
        className="cursor-pointer text-4xl text-orange-400 text-shadow-glow orbitron transition-all"
        onClick={() => onBack()}
      >
        BACK
      </button>
    </div>
  );
}
