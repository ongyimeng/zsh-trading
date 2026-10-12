"use client";

import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";

type DirectionsVideoProps = {
  playLabel: string;
};

export default function DirectionsVideo({ playLabel }: DirectionsVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [showPlay, setShowPlay] = useState(false);

  useEffect(() => {
    setShowPlay(true);
  }, []);

  return (
    <div className="relative rounded-2xl overflow-hidden border border-slate-300 bg-slate-100">
      <video
        ref={videoRef}
        controls
        muted
        playsInline
        preload="none"
        poster="/videos/directions-poster.jpg"
        aria-describedby="directions-steps"
        onPlay={() => setShowPlay(false)}
        onEnded={() => setShowPlay(true)}
        className="block w-full h-auto"
      >
        <source src="/videos/directions.mp4" type="video/mp4" />
      </video>
      {showPlay && (
        <button
          type="button"
          onClick={() => {
            const video = videoRef.current;
            if (!video) return;
            setShowPlay(false);
            void video.play().catch(() => setShowPlay(true));
          }}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex min-h-20 items-center justify-center gap-3 rounded-full bg-teal-700 px-6 py-4 text-xl font-bold text-white whitespace-nowrap hover:bg-teal-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-800 focus-visible:ring-offset-4"
        >
          <Play className="h-9 w-9 shrink-0" fill="currentColor" aria-hidden="true" />
          {playLabel}
        </button>
      )}
    </div>
  );
}
