"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const videos = [
  {
    title: "UNDERDOGS",
    person: "UNDERDOGS Chef",
    label: "Niederrad Bahnhof, Frankfurt am Main",
    src: "/Niederrad%20Bahnhof.mp4",
    accent: "from-coffee-700 via-coffee-500 to-cream-300",
  },
  {
    title: "COUP BURGER",
    person: "COUP BURGER Chef",
    label: "Schwanheim, Frankfurt am Main",
    src: "/Schwanheim.mp4",
    accent: "from-[#7A5238] via-[#D1AE89] to-[#FBF4E8]",
  },
  {
    title: "MA'LOA",
    person: "MA'LOA Chef",
    label: "Skyline Plaza, Frankfurt am Main",
    src: "/Skyline%20Plaza.mp4",
    accent: "from-coffee-950 via-coffee-700 to-coffee-300",
  },
  {
    title: "LEAFAH",
    person: "LEAFAH Mitarbeiter",
    label: "Niederrad, Frankfurt am Main",
    src: "/Niederrad.mp4",
    accent: "from-[#9C6B45] via-[#F2E4D2] to-[#5B3A29]",
  },
];

const DURATION = 72;

const slideVariants = {
  enter: (swipeDirection: number) => ({
    opacity: 0,
    scale: 0.94,
    x: swipeDirection > 0 ? 180 : -180,
  }),
  center: {
    opacity: 1,
    scale: 1,
    x: 0,
  },
  exit: (swipeDirection: number) => ({
    opacity: 0,
    scale: 0.94,
    x: swipeDirection > 0 ? -180 : 180,
  }),
};

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true);
  const [volume, setVolume] = useState(0.8);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(DURATION);
  const [direction, setDirection] = useState(1);
  const [mobileControlsVisible, setMobileControlsVisible] = useState(false);

  const current = videos[active];
  const previous = videos[(active - 1 + videos.length) % videos.length];
  const next = videos[(active + 1) % videos.length];

  const goTo = (index: number, nextDirection: number) => {
    if (index === active) return;
    setDirection(nextDirection);
    setActive((index + videos.length) % videos.length);
    setTime(0);
    setDuration(DURATION);
    setPlaying(true);
    setMobileControlsVisible(false);
  };

  return (
    <section className="relative py-18 sm:py-24 lg:py-28 bg-cream-100 overflow-hidden">
      <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, rgba(91,58,41,1) 1px, transparent 0)", backgroundSize: "32px 32px" }} />
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[760px] h-[420px] bg-coffee-300/25 rounded-full blur-[130px]" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-10 sm:mb-14 lg:mb-16"
        >
          <span className="inline-block text-coffee-700 text-xs font-semibold uppercase tracking-[0.2em] mb-4">
            Kundenstimmen
          </span>
          <h2 className="text-[2.35rem] sm:text-4xl md:text-5xl font-bold text-coffee-950 tracking-tight leading-[1.05]">
            Echte Stimmen. Als Video.
          </h2>
          <p className="mt-4 sm:mt-5 text-coffee-800/85 text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
            Lokale Betriebe aus Frankfurt zeigen, wie digitale Stempelkarten im Alltag funktionieren und Stammkunden einfacher wiederkommen.
          </p>
        </motion.div>

        <div className="relative mx-auto max-w-7xl">
          <div className="hidden lg:block pointer-events-none absolute -left-6 top-[44%] w-[38%] -translate-y-1/2 opacity-35 blur-md">
            <VideoCard video={previous} preview />
          </div>
          <div className="hidden lg:block pointer-events-none absolute -right-6 top-[44%] w-[38%] -translate-y-1/2 opacity-35 blur-md">
            <VideoCard video={next} preview />
          </div>

          <button
            onClick={() => goTo(active - 1, -1)}
            className="absolute left-1 md:left-3 lg:-left-2 xl:-left-8 top-[44%] z-20 hidden h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full bg-coffee-950 text-cream-50 shadow-warm-lg transition-all hover:scale-105 hover:bg-coffee-900 md:h-16 md:w-16 lg:flex"
            aria-label="Vorheriges Video"
          >
            <ChevronIcon direction="left" />
          </button>
          <button
            onClick={() => goTo(active + 1, 1)}
            className="absolute right-1 md:right-3 lg:-right-2 xl:-right-8 top-[44%] z-20 hidden h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full bg-coffee-950 text-cream-50 shadow-warm-lg transition-all hover:scale-105 hover:bg-coffee-900 md:h-16 md:w-16 lg:flex"
            aria-label="Nächstes Video"
          >
            <ChevronIcon direction="right" />
          </button>

          <AnimatePresence custom={direction} mode="popLayout">
            <motion.div
              key={current.title}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 mx-auto max-w-5xl sm:px-0"
            >
              <VideoCard
                video={current}
                playing={playing}
                muted={muted}
                time={time}
                duration={duration}
                onTogglePlaying={() => setPlaying((value) => !value)}
                onToggleMuted={() => {
                  setMuted((value) => {
                    if (value && volume === 0) {
                      setVolume(0.8);
                    }

                    return !value;
                  });
                }}
                volume={volume}
                onVolumeChange={(nextVolume) => {
                  setVolume(nextVolume);
                  setMuted(nextVolume === 0);
                }}
                onScrub={setTime}
                onTimeChange={setTime}
                onDurationChange={setDuration}
                onEnded={() => goTo(active + 1, 1)}
                mobileControlsVisible={mobileControlsVisible}
                onToggleMobileControls={() => setMobileControlsVisible((value) => !value)}
              />
            </motion.div>
          </AnimatePresence>

          <div className="mt-5 flex items-center justify-center gap-4 lg:hidden">
            <button
              onClick={() => goTo(active - 1, -1)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-coffee-200 bg-cream-50 text-coffee-950 shadow-warm transition-all active:scale-95"
              aria-label="Vorheriges Video"
            >
              <ChevronIcon direction="left" />
            </button>
            <div className="rounded-full border border-coffee-200 bg-cream-50 px-4 py-2 text-xs font-black uppercase tracking-[0.14em] text-coffee-700 shadow-warm">
              {active + 1} / {videos.length}
            </div>
            <button
              onClick={() => goTo(active + 1, 1)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-coffee-200 bg-cream-50 text-coffee-950 shadow-warm transition-all active:scale-95"
              aria-label="Nächstes Video"
            >
              <ChevronIcon direction="right" />
            </button>
          </div>

          <div className="mt-5 sm:mt-6 flex justify-center gap-2">
            {videos.map((video, index) => (
              <button
                key={video.title}
                onClick={() => goTo(index, index > active ? 1 : -1)}
                className={`h-2.5 rounded-full transition-all ${index === active ? "w-10 bg-coffee-900" : "w-2.5 bg-coffee-300"}`}
                aria-label={`Video ${index + 1} anzeigen`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function VideoCard({
  video,
  preview = false,
  playing = true,
  muted = true,
  volume = 0.8,
  time = 0,
  duration = DURATION,
  onTogglePlaying,
  onToggleMuted,
  onVolumeChange,
  onScrub,
  onTimeChange,
  onDurationChange,
  onEnded,
  mobileControlsVisible = false,
  onToggleMobileControls,
}: {
  video: (typeof videos)[number];
  preview?: boolean;
  playing?: boolean;
  muted?: boolean;
  volume?: number;
  time?: number;
  duration?: number;
  onTogglePlaying?: () => void;
  onToggleMuted?: () => void;
  onVolumeChange?: (volume: number) => void;
  onScrub?: (seconds: number) => void;
  onTimeChange?: (seconds: number) => void;
  onDurationChange?: (seconds: number) => void;
  onEnded?: () => void;
  mobileControlsVisible?: boolean;
  onToggleMobileControls?: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const mobileVisibleClass = mobileControlsVisible
    ? "opacity-100 pointer-events-auto"
    : "opacity-0 pointer-events-none";

  useEffect(() => {
    const videoElement = videoRef.current;

    if (!videoElement || preview) {
      return;
    }

    videoElement.volume = Math.min(1, Math.max(0, volume));

    if (playing) {
      void videoElement.play().catch(() => {});
    } else {
      videoElement.pause();
    }
  }, [playing, preview, video.src, volume]);

  const scrubTo = (seconds: number) => {
    const videoElement = videoRef.current;
    const nextTime = Math.min(duration || DURATION, Math.max(0, seconds));

    if (videoElement) {
      videoElement.currentTime = nextTime;
    }

    onScrub?.(nextTime);
  };

  const seekBy = (seconds: number) => {
    const videoElement = videoRef.current;
    const currentTime = videoElement?.currentTime ?? time;

    scrubTo(currentTime + seconds);
  };

  return (
    <div
      className={`group/video relative aspect-video overflow-hidden rounded-[1.25rem] border border-coffee-200/70 bg-coffee-950 shadow-warm-lg sm:rounded-[1.75rem] ${preview ? "scale-110" : "cursor-pointer sm:cursor-default"}`}
      onClick={() => {
        if (!preview) {
          onToggleMobileControls?.();
        }
      }}
      onKeyDown={(event) => {
        if (!preview && (event.key === "Enter" || event.key === " ")) {
          event.preventDefault();
          onToggleMobileControls?.();
        }
      }}
      role={preview ? undefined : "button"}
      tabIndex={preview ? undefined : 0}
      aria-label={preview ? undefined : "Video-Steuerung ein- oder ausblenden"}
    >
      <video
        ref={videoRef}
        key={video.src}
        src={video.src}
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay={playing && !preview}
        muted={muted}
        playsInline
        preload={preview ? "metadata" : "auto"}
        controls={false}
        onLoadedMetadata={(event) => {
          if (!preview) {
            const videoDuration = event.currentTarget.duration;
            if (Number.isFinite(videoDuration) && videoDuration > 0) {
              onDurationChange?.(videoDuration);
            }
          }
        }}
        onTimeUpdate={(event) => {
          if (!preview) {
            onTimeChange?.(event.currentTarget.currentTime);
          }
        }}
        onEnded={() => {
          if (!preview) {
            onEnded?.();
          }
        }}
      />
      <div className={`absolute inset-0 ${preview ? "bg-coffee-950/60" : "bg-gradient-to-t from-coffee-950/80 via-coffee-950/20 to-coffee-950/25"}`} />
      {!preview && (
        <div className={`absolute inset-0 flex items-center justify-center transition-opacity duration-200 sm:pointer-events-auto sm:opacity-0 sm:group-hover/video:opacity-100 sm:group-focus-within/video:opacity-100 ${mobileVisibleClass}`}>
          <button
            onClick={(event) => {
              event.stopPropagation();
              onTogglePlaying?.();
            }}
            className="flex h-14 w-14 items-center justify-center rounded-full bg-cream-50/95 text-coffee-950 shadow-warm ring-1 ring-white/70 transition-transform hover:scale-105 sm:h-20 sm:w-20"
            aria-label={playing ? "Video pausieren" : "Video starten"}
          >
            {playing ? <PauseIcon /> : <PlayIcon />}
          </button>
        </div>
      )}
      {!preview && (
        <>
          <div className={`absolute left-4 right-4 bottom-4 transition-all duration-300 ease-out sm:left-6 sm:right-6 sm:bottom-6 sm:pointer-events-auto sm:translate-y-5 sm:opacity-100 sm:group-hover/video:translate-y-0 sm:group-focus-within/video:translate-y-0 ${mobileVisibleClass}`}>
            <div className="text-cream-50 text-xl sm:text-2xl md:text-3xl font-black tracking-tight leading-none">{video.title}</div>
            <div className="mt-1.5 text-cream-100/90 text-xs leading-snug sm:mt-2 sm:text-sm md:text-base">{video.person} · {video.label}</div>
            <input
              aria-label="Video-Zeit"
              type="range"
              min={0}
              max={duration || DURATION}
              value={time}
              onClick={(event) => event.stopPropagation()}
              onChange={(event) => scrubTo(Number(event.target.value))}
              className="mt-3 h-1.5 w-full accent-cream-50 opacity-100 transition-opacity duration-200 sm:mt-5 sm:opacity-0 sm:group-hover/video:opacity-100 sm:group-focus-within/video:opacity-100"
            />
          </div>
          <div className={`absolute right-4 top-3 flex items-center gap-2 transition-opacity duration-200 sm:right-5 sm:top-auto sm:bottom-16 sm:pointer-events-auto sm:opacity-0 sm:group-hover/video:opacity-100 sm:group-focus-within/video:opacity-100 ${mobileVisibleClass}`}>
            <button
              onClick={(event) => {
                event.stopPropagation();
                seekBy(-10);
              }}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-cream-50/90 text-coffee-950 shadow-warm transition-transform hover:scale-105 sm:h-9 sm:w-9"
              aria-label="10 Sekunden zurück"
            >
              <SkipIcon direction="back" />
            </button>
            <button
              onClick={(event) => {
                event.stopPropagation();
                seekBy(10);
              }}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-cream-50/90 text-coffee-950 shadow-warm transition-transform hover:scale-105 sm:h-9 sm:w-9"
              aria-label="10 Sekunden vorspulen"
            >
              <SkipIcon direction="forward" />
            </button>
            <button
              onClick={(event) => {
                event.stopPropagation();
                onToggleMuted?.();
              }}
              className="h-8 rounded-full bg-cream-50/90 px-2.5 text-[11px] font-black text-coffee-950 shadow-warm transition-transform hover:scale-105 sm:h-9 sm:px-3 sm:text-xs"
              aria-label={muted ? "Ton einschalten" : "Stumm schalten"}
            >
              {muted ? "Ton an" : "Ton aus"}
            </button>
            <label
              className="flex h-8 w-24 items-center rounded-full bg-cream-50/90 px-2 shadow-warm sm:h-9 sm:w-28"
              onClick={(event) => event.stopPropagation()}
              onPointerDown={(event) => event.stopPropagation()}
            >
              <span className="sr-only">Lautstärke</span>
              <input
                aria-label="Lautstärke"
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={muted ? 0 : volume}
                onChange={(event) => onVolumeChange?.(Number(event.target.value))}
                className="h-1.5 w-full accent-coffee-950"
              />
            </label>
            <div className="hidden md:block rounded-full bg-coffee-950/55 px-3 py-2 text-xs font-bold text-cream-50 tabular-nums">
              {formatTime(time)} / {formatTime(duration || DURATION)}
            </div>
          </div>
        </>
      )}
      {preview && (
        <div className="absolute inset-0 bg-cream-50/10 backdrop-blur-[3px]" />
      )}
    </div>
  );
}

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const rest = Math.floor(seconds % 60).toString().padStart(2, "0");
  return `${minutes}:${rest}`;
}

function PlayIcon() {
  return (
    <svg aria-hidden="true" className="h-8 w-8" viewBox="0 0 32 32" fill="none">
      <path d="M10.9 8.8c0-1.1 1.22-1.77 2.15-1.18l11.05 7.08c.86.55.86 1.8 0 2.35l-11.05 7.08c-.93.59-2.15-.07-2.15-1.18V8.8Z" fill="currentColor" />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg aria-hidden="true" className="h-9 w-9" viewBox="0 0 32 32" fill="none">
      <rect x="10" y="7" width="4.6" height="18" rx="1.7" fill="currentColor" />
      <rect x="17.4" y="7" width="4.6" height="18" rx="1.7" fill="currentColor" />
    </svg>
  );
}

function SkipIcon({ direction }: { direction: "back" | "forward" }) {
  const isBack = direction === "back";

  return (
    <svg aria-hidden="true" className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none">
      <path
        d={isBack ? "M9 7H5V3" : "M15 7h4V3"}
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={isBack ? "M5.4 7.6A7.5 7.5 0 1 1 4.8 16" : "M18.6 7.6A7.5 7.5 0 1 0 19.2 16"}
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <text x="12" y="15.2" textAnchor="middle" className="fill-current text-[7px] font-black">
        10
      </text>
    </svg>
  );
}

function ChevronIcon({ direction }: { direction: "left" | "right" }) {
  return (
    <svg aria-hidden="true" className="h-7 w-7 md:h-8 md:w-8" viewBox="0 0 24 24" fill="none">
      <path
        d={direction === "left" ? "M14.5 5.5 8 12l6.5 6.5" : "M9.5 5.5 16 12l-6.5 6.5"}
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
