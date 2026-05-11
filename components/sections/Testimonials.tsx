"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const videos = [
  {
    title: "UNDERDOGS",
    person: "UNDERDOGS Chef",
    label: "Adolf-Miersch-Straße 88, 60528 Frankfurt am Main-Niederrad",
    accent: "from-coffee-700 via-coffee-500 to-cream-300",
  },
  {
    title: "COUP BURGER",
    person: "COUP BURGER Chef",
    label: "Rheinlandstraße 3, 60529 Frankfurt am Main-Schwanheim",
    accent: "from-[#7A5238] via-[#D1AE89] to-[#FBF4E8]",
  },
  {
    title: "MA'LOA",
    person: "MA'LOA Chef",
    label: "Bahnhof Frankfurt (Main) Niederrad, 60528 Frankfurt am Main",
    accent: "from-coffee-950 via-coffee-700 to-coffee-300",
  },
  {
    title: "LEAFAH",
    person: "LEAFAH Mitarbeiter",
    label: "Bruchfeldstraße 29, 60528 Frankfurt am Main-Niederrad",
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
  const [time, setTime] = useState(0);
  const [direction, setDirection] = useState(1);

  const current = videos[active];
  const previous = videos[(active - 1 + videos.length) % videos.length];
  const next = videos[(active + 1) % videos.length];

  useEffect(() => {
    if (!playing) return;

    const interval = window.setInterval(() => {
      setTime((value) => {
        if (value >= DURATION) {
          setDirection(1);
          setActive((index) => (index + 1) % videos.length);
          return 0;
        }
        return value + 1;
      });
    }, 1000);

    return () => window.clearInterval(interval);
  }, [playing]);

  const goTo = (index: number, nextDirection: number) => {
    if (index === active) return;
    setDirection(nextDirection);
    setActive((index + videos.length) % videos.length);
    setTime(0);
    setPlaying(true);
  };

  const seek = (seconds: number) => {
    setTime((value) => Math.min(DURATION, Math.max(0, value + seconds)));
  };

  return (
    <section className="relative py-28 bg-cream-100 overflow-hidden">
      <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, rgba(91,58,41,1) 1px, transparent 0)", backgroundSize: "32px 32px" }} />
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[760px] h-[420px] bg-coffee-300/25 rounded-full blur-[130px]" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-coffee-700 text-xs font-semibold uppercase tracking-[0.2em] mb-4">
            Kundenstimmen
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-coffee-950 tracking-tight">
            Echte Stimmen. Als Video.
          </h2>
          <p className="mt-5 text-coffee-800/85 text-lg max-w-xl mx-auto leading-relaxed">
            Vier 16:9 Video-Platzhalter für Kundenfeedback. Sobald deine Videos da sind, ersetzen wir nur noch die Quellen.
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
            className="absolute left-1 md:left-3 lg:-left-2 xl:-left-8 top-[44%] z-20 w-14 h-14 md:w-16 md:h-16 -translate-y-1/2 rounded-full bg-coffee-950 text-cream-50 text-2xl shadow-warm-lg hover:bg-coffee-900 transition-colors"
            aria-label="Vorheriges Video"
          >
            ←
          </button>
          <button
            onClick={() => goTo(active + 1, 1)}
            className="absolute right-1 md:right-3 lg:-right-2 xl:-right-8 top-[44%] z-20 w-14 h-14 md:w-16 md:h-16 -translate-y-1/2 rounded-full bg-coffee-950 text-cream-50 text-2xl shadow-warm-lg hover:bg-coffee-900 transition-colors"
            aria-label="Nächstes Video"
          >
            →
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
              className="relative z-10 mx-auto max-w-5xl px-3 sm:px-0"
            >
              <VideoCard
                video={current}
                playing={playing}
                muted={muted}
                time={time}
                onTogglePlaying={() => setPlaying((value) => !value)}
                onToggleMuted={() => setMuted((value) => !value)}
                onSeek={seek}
                onScrub={setTime}
              />
            </motion.div>
          </AnimatePresence>

          <div className="mt-6 flex justify-center gap-2">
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
  time = 0,
  onTogglePlaying,
  onToggleMuted,
  onSeek,
  onScrub,
}: {
  video: (typeof videos)[number];
  preview?: boolean;
  playing?: boolean;
  muted?: boolean;
  time?: number;
  onTogglePlaying?: () => void;
  onToggleMuted?: () => void;
  onSeek?: (seconds: number) => void;
  onScrub?: (seconds: number) => void;
}) {
  return (
    <div className={`relative aspect-video overflow-hidden rounded-[1.75rem] border border-coffee-200/70 bg-coffee-950 shadow-warm-lg ${preview ? "scale-110" : ""}`}>
      <div className={`absolute inset-0 bg-gradient-to-br ${video.accent}`} />
      <div className={`absolute inset-0 ${preview ? "bg-coffee-950/55" : "bg-[radial-gradient(circle_at_30%_20%,rgba(255,251,245,0.45),transparent_34%),linear-gradient(135deg,rgba(26,15,8,0.25),rgba(26,15,8,0.70))]"}`} />
      {!preview && (
        <div className="absolute inset-0 flex items-center justify-center">
          <button
            onClick={onTogglePlaying}
            className="w-20 h-20 rounded-full bg-cream-50/90 text-coffee-950 flex items-center justify-center text-3xl font-black shadow-warm transition-transform hover:scale-105"
            aria-label={playing ? "Video pausieren" : "Video starten"}
          >
            {playing ? "Ⅱ" : "▶"}
          </button>
        </div>
      )}
      {!preview && (
        <>
          <div className="absolute left-6 right-6 bottom-6">
            <div className="text-cream-50 text-2xl md:text-3xl font-black tracking-tight">{video.title}</div>
            <div className="mt-2 text-cream-100/85 text-sm md:text-base">{video.person} · {video.label}</div>
            <input
              aria-label="Video-Zeit"
              type="range"
              min={0}
              max={DURATION}
              value={time}
              onChange={(event) => onScrub?.(Number(event.target.value))}
              className="mt-5 h-1.5 w-full accent-cream-50"
            />
          </div>
          <div className="absolute top-5 left-5 rounded-full bg-cream-50/90 px-3 py-1 text-xs font-black text-coffee-950">
            Platzhalter
          </div>
          <div className="absolute right-5 bottom-16 flex items-center gap-2">
            <button
              onClick={() => onSeek?.(-10)}
              className="hidden sm:flex h-9 w-9 items-center justify-center rounded-full bg-cream-50/90 text-coffee-950 font-black shadow-warm transition-transform hover:scale-105"
              aria-label="10 Sekunden zurück"
            >
              ↶
            </button>
            <button
              onClick={() => onSeek?.(10)}
              className="hidden sm:flex h-9 w-9 items-center justify-center rounded-full bg-cream-50/90 text-coffee-950 font-black shadow-warm transition-transform hover:scale-105"
              aria-label="10 Sekunden vorspulen"
            >
              ↷
            </button>
            <button
              onClick={onToggleMuted}
              className="h-9 rounded-full bg-cream-50/90 px-3 text-xs font-black text-coffee-950 shadow-warm transition-transform hover:scale-105"
              aria-label={muted ? "Ton einschalten" : "Stumm schalten"}
            >
              {muted ? "Ton aus" : "Ton an"}
            </button>
            <div className="hidden md:block rounded-full bg-coffee-950/55 px-3 py-2 text-xs font-bold text-cream-50 tabular-nums">
              {formatTime(time)} / {formatTime(DURATION)}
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
