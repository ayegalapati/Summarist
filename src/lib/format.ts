// 292 -> "04:52"  (used by the audio player)
export function formatTime(seconds: number | null | undefined): string {
  if (!seconds || !isFinite(seconds)) return "00:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

// 292 -> "4 mins 52 secs"  (used on the selected-book banner)
export function formatDurationLong(seconds: number | null | undefined): string {
  if (!seconds || !isFinite(seconds)) return "";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m} mins ${s} secs`;
}
