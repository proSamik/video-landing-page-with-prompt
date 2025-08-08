"use client";

import { useEffect, useRef, type ReactElement } from "react";

/**
 * Full-screen hero section with a background video.
 * Plays the 4s video once and pauses on the last frame.
 * The headline is positioned on the left center with white text.
 */
export default function Hero(): ReactElement {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Ensure video plays and then stays on the last frame
    const handleEnded = () => {
      try {
        // Seek to last frame by setting currentTime to duration.
        // Some browsers already keep the last frame on ended, but we force it.
        video.currentTime = Math.max(0, (video.duration || 0) - 0.01);
        video.pause();
      } catch {}
    };

    // Autoplay may be blocked if not muted; we set muted to true for policy compliance.
    video.muted = true;
    video.play().catch(() => {
      // Autoplay failed; still ensure we show the first frame.
    });
    video.addEventListener("ended", handleEnded);
    return () => video.removeEventListener("ended", handleEnded);
  }, []);

  return (
    <section id="home" className="relative h-screen w-full overflow-hidden">
      {/* Background video */}
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        src="/video.webm"
        playsInline
        autoPlay
        muted
        preload="auto"
        // Do not loop; we'll pause at end in the effect
      />

      {/* Overlay gradient for contrast */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Headline content */}
      <div className="relative z-10 flex h-full items-center pl-6 pr-6 md:pl-16 lg:pl-24">
        <div className="max-w-xl sm:max-w-2xl lg:max-w-3xl">
          <h1 className="text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
            The World’s Most Exclusive Timepiece
          </h1>
          <p className="mt-4 max-w-xl text-white/80">
            A watch beyond luxury—crafted to eclipse legends, surpassing even
            the most celebrated names in prestige and popularity.
          </p>
        </div>
      </div>
    </section>
  );
}


