import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function play_typewriter_sound() {
  const __typewriter = new Audio("/sound/__typewriter.mp3");
  __typewriter.pause();
  __typewriter.currentTime = 0;

  const playedPromise = __typewriter.play();
  if (playedPromise) {
    playedPromise.catch((e) => {
      if (e.name === "NotAllowedError" || e.name === "NotSupportedError") {
        // Handle error if needed
      }
    });
  }
}
