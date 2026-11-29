"use client";

import { useRef, useState } from "react";
import { BsFillPlayFill, BsPauseFill } from "react-icons/bs";
import { RiReplay10Line, RiForward10Line } from "react-icons/ri";
import { formatTime } from "@/lib/format";
import type { Book } from "@/types/book";

export default function AudioPlayer({
  book,
  onFinished,
}: {
  book: Book;
  onFinished?: () => void; // Phase 5: add the book to "Finished"
}) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.play();
      setPlaying(true);
    } else {
      audio.pause();
      setPlaying(false);
    }
  };

  const skip = (seconds: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = Math.min(Math.max(audio.currentTime + seconds, 0), duration);
  };

  const seek = (value: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = value;
    setTime(value);
  };

  // Colors the played part of the progress bar green
  const progress = duration ? (time / duration) * 100 : 0;

  return (
    <div className="audio__wrapper">
      <audio
        ref={audioRef}
        src={book.audioLink}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onEnded={() => {
          setPlaying(false);
          onFinished?.();
        }}
      />

      <div className="audio__track--wrapper">
        <figure className="audio__track--image-mask">
          <img src={book.imageLink} alt={book.title} />
        </figure>
        <div className="audio__track--details-wrapper">
          <div className="audio__track--title">{book.title}</div>
          <div className="audio__track--author">{book.author}</div>
        </div>
      </div>

      <div className="audio__controls--wrapper">
        <div className="audio__controls">
          <button className="audio__controls--btn" onClick={() => skip(-10)} aria-label="Back 10 seconds">
            <RiReplay10Line />
          </button>
          <button
            className="audio__controls--btn audio__controls--btn-play"
            onClick={togglePlay}
            aria-label={playing ? "Pause" : "Play"}
          >
            {playing ? <BsPauseFill /> : <BsFillPlayFill className="audio__controls--play-icon" />}
          </button>
          <button className="audio__controls--btn" onClick={() => skip(10)} aria-label="Forward 10 seconds">
            <RiForward10Line />
          </button>
        </div>
      </div>

      <div className="audio__progress--wrapper">
        <div className="audio__time">{formatTime(time)}</div>
        <input
          type="range"
          className="audio__progress--bar"
          min={0}
          max={duration || 0}
          step={1}
          value={time}
          onChange={(e) => seek(Number(e.target.value))}
          style={{ "--progress": `${progress}%` } as React.CSSProperties}
        />
        <div className="audio__time">{formatTime(duration)}</div>
      </div>
    </div>
  );
}
