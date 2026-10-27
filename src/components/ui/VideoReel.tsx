"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

type Props = { src: string; poster: string; label: string; className?: string };

/**
 * Portrait reel that plays only while on screen and never autoplays under reduced motion.
 * Its captions are burned in, so give it a box no narrower than 9:16 or they get cropped.
 */
export function VideoReel({ src, poster, label, className = "" }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.35 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);

  return (
    <figure className={`relative isolate overflow-hidden rounded-(--radius) bg-ink ${className}`}>
      <video
        ref={ref}
        src={src}
        poster={poster}
        muted={muted}
        loop
        playsInline
        preload="none"
        aria-label={label}
        className="absolute inset-0 -z-10 size-full object-cover"
      />
      <button
        type="button"
        onClick={() => setMuted((m) => !m)}
        className="absolute right-3 bottom-3 grid size-11 cursor-pointer place-items-center rounded-full bg-black/45 text-foam backdrop-blur-md transition-colors hover:bg-black/65"
        aria-label={muted ? "Unmute video" : "Mute video"}
      >
        {muted ? <VolumeX className="size-4" aria-hidden /> : <Volume2 className="size-4" aria-hidden />}
      </button>
    </figure>
  );
}
