import { useEffect, useState } from "react";

// The book object has no duration field, so we read it from the audio file's metadata.
// preload="metadata" downloads only the file header, not the whole audio.
export function useAudioDuration(src?: string): number | null {
  // Remember which src the duration belongs to, so a new src never shows a stale value
  const [result, setResult] = useState<{ src: string; duration: number } | null>(null);

  useEffect(() => {
    if (!src) return;
    const audio = new Audio();
    audio.preload = "metadata";
    const onLoaded = () => setResult({ src, duration: audio.duration });
    audio.addEventListener("loadedmetadata", onLoaded);
    audio.src = src;
    return () => {
      audio.removeEventListener("loadedmetadata", onLoaded);
      audio.src = "";
    };
  }, [src]);

  return result && result.src === src ? result.duration : null;
}
