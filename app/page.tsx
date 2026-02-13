"use client";

import React, { useMemo, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Dancing_Script, Cormorant_Garamond } from "next/font/google";

const script = Dancing_Script({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

type Slide = { src: string; alt: string };

function clamp(n: number, a: number, b: number) {
  return Math.max(a, Math.min(b, n));
}

export default function ValentineNkhosiPage() {
  const slides: Slide[] = useMemo(
    () => [
      { src: "/demo/1.jpeg", alt: "John & Nkhosi 1" },
      { src: "/demo/2.jpeg", alt: "John & Nkhosi 2" },
      { src: "/demo/3.jpeg", alt: "John & Nkhosi 3" },
      { src: "/demo/4.jpeg", alt: "John & Nkhosi 4" },
    ],
    [],
  );

  const [index, setIndex] = useState(0);
  const [accepted, setAccepted] = useState(false);

  // “No is impossible” mechanics
  const [yesScale, setYesScale] = useState(1);
  const [noScale, setNoScale] = useState(1);
  const [noText, setNoText] = useState("No");
  const [noNudge, setNoNudge] = useState({ x: 0, y: 0 });

  const noClicksRef = useRef(0);

  const next = () => setIndex((i) => (i + 1) % slides.length);
  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length);

  const onNo = () => {
    noClicksRef.current += 1;

    // YES grows
    setYesScale((s) => clamp(s + 0.32, 1, 3.2));

    // NO shrinks and starts “escaping”
    setNoScale((s) => clamp(s - 0.12, 0.55, 1));
    const n = noClicksRef.current;
    setNoNudge({
      x: clamp((Math.random() * 80 - 40) * (n * 0.12), -80, 80),
      y: clamp((Math.random() * 60 - 30) * (n * 0.12), -60, 60),
    });

    if (n === 1) setNoText("No? 😅");
    else if (n === 2) setNoText("Are you sure? 🙈");
    else if (n === 3) setNoText("Okay… 😭");
    else if (n === 4) setNoText("Eish 😵");
    else if (n >= 5) setNoText("It’s giving YES 😶");
  };

  const onYes = () => setAccepted(true);

  return (
    <div
      className={`${serif.className} min-h-screen bg-[#fbf6f2] text-zinc-900`}
    >
      {/* Paper + ink vibe background */}
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,#ffe3ee_0%,transparent_55%)] opacity-70" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,#fff3d6_0%,transparent_55%)] opacity-60" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.03),transparent,rgba(0,0,0,0.03))]" />
      </div>

      <div className="relative mx-auto w-full max-w-6xl px-4 py-10">
        {/* Top bar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-8 flex flex-col items-center gap-3 text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-2 text-xs shadow-sm ring-1 ring-rose-200/70 backdrop-blur">
            <span className="h-2 w-2 animate-pulse rounded-full bg-rose-500" />
            <span className="text-zinc-700">A little note from John</span>
          </div>

          <h1
            className={`${script.className} text-5xl font-semibold tracking-tight sm:text-6xl`}
          >
            For Ms Nkhosi <span className="align-top text-3xl">♡</span>
          </h1>

          <p className="max-w-2xl text-base text-zinc-700 sm:text-lg">
            A tiny page with a big question.
          </p>
        </motion.div>

        {/* Layout */}
        <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
          {/* Love letter card */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="relative overflow-hidden rounded-[28px] bg-white/75 shadow-xl ring-1 ring-rose-200/70 backdrop-blur"
          >
            {/* Letter header strip */}
            <div className="flex items-center justify-between border-b border-rose-100/70 px-6 py-4">
              <div className="text-sm text-zinc-600">
                <span className="font-semibold text-zinc-900">From:</span> John
              </div>
              <div className="text-sm text-zinc-600">
                <span className="font-semibold text-zinc-900">To:</span> Ms
                Nkhosi
              </div>
            </div>

            <div className="px-6 py-6 sm:px-8 sm:py-8">
              <p
                className={`${script.className} text-3xl text-zinc-900 sm:text-4xl`}
              >
                Hi Ms Nkhosi,
              </p>

              <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-zinc-700 sm:text-[16px]">
                <p>
                  This is me, choosing effort — not noise. Just a simple page to
                  say something real.
                </p>
                <p>
                  You’ve been on my mind in the quiet moments… and I’d love to
                  make this Valentine’s one to remember.
                </p>
              </div>

              {/* Wax seal style */}
              <div className="mt-6 flex items-center gap-3">
                <div className="relative h-12 w-12">
                  <div className="absolute inset-0 rounded-full bg-rose-600 shadow-lg" />
                  <div className="absolute inset-1 rounded-full bg-rose-500/70" />
                  <div
                    className={`${script.className} absolute inset-0 grid place-items-center text-xl text-white`}
                  >
                    J
                  </div>
                </div>
                <div className="text-sm text-zinc-600">
                  <span className="font-semibold text-zinc-900">Sealed</span>{" "}
                  with good intentions.
                </div>
              </div>

              {/* Question + buttons */}
              <div className="mt-8 rounded-2xl bg-gradient-to-br from-rose-50 to-white p-5 ring-1 ring-rose-100">
                <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                  Will you be my Valentine?
                </h2>
                <p className="mt-2 text-sm text-zinc-700 sm:text-base">
                  (You can try “No”… but I might have designed the UI. 😌)
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <motion.button
                    onClick={onYes}
                    style={{ transform: `scale(${yesScale})` }}
                    className="rounded-2xl bg-rose-600 px-7 py-4 text-base font-semibold text-white shadow-lg ring-1 ring-rose-500/20 transition hover:brightness-105 focus:outline-none"
                  >
                    Yes 💖
                  </motion.button>

                  <motion.button
                    onClick={onNo}
                    animate={{ x: noNudge.x, y: noNudge.y, scale: noScale }}
                    transition={{ type: "spring", stiffness: 260, damping: 18 }}
                    className="rounded-2xl bg-zinc-700 px-6 py-4 text-base font-semibold text-white shadow hover:bg-zinc-800"
                  >
                    {noText}
                  </motion.button>
                </div>
              </div>

              {/* Accepted state */}
              <AnimatePresence>
                {accepted && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35 }}
                    className="mt-6 rounded-3xl bg-gradient-to-br from-rose-600 to-pink-600 p-6 text-white shadow-xl"
                  >
                    <p className={`${script.className} text-4xl`}>
                      She said YES!!!
                    </p>
                    <p className="mt-2 text-white/90">
                      Happy Valentine’s, my love. Thank you for choosing me —
                      again and again.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Scrapbook / polaroid carousel */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="rounded-[28px] bg-white/60 p-4 shadow-xl ring-1 ring-rose-200/70 backdrop-blur sm:p-6"
          >
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className={`${script.className} text-3xl`}>Memories</p>
                <p className="text-sm text-zinc-600">
                  a little scrapbook moment
                </p>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={prev}
                  className="rounded-full bg-white/80 px-4 py-2 text-sm font-semibold text-zinc-800 shadow ring-1 ring-rose-100 hover:bg-white"
                >
                  ←
                </button>
                <button
                  onClick={next}
                  className="rounded-full bg-white/80 px-4 py-2 text-sm font-semibold text-zinc-800 shadow ring-1 ring-rose-100 hover:bg-white"
                >
                  →
                </button>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-3xl bg-[radial-gradient(circle_at_top,#fff,rgba(255,255,255,0.65))] p-5 ring-1 ring-rose-100">
              {/* “Tape” corners */}
              <div className="pointer-events-none absolute left-6 top-5 h-6 w-20 rotate-[-12deg] rounded bg-amber-100/70 shadow-sm ring-1 ring-amber-200/60" />
              <div className="pointer-events-none absolute right-6 top-6 h-6 w-20 rotate-[10deg] rounded bg-amber-100/70 shadow-sm ring-1 ring-amber-200/60" />

              <div className="relative mx-auto aspect-[4/5] w-full max-w-[420px] sm:aspect-[16/14]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={slides[index].src}
                    initial={{ opacity: 0, rotate: -2, scale: 0.98 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: 2, scale: 0.985 }}
                    transition={{ duration: 0.35 }}
                    className="absolute inset-0"
                  >
                    {/* Polaroid frame */}
                    <div className="absolute inset-0 rounded-3xl bg-white shadow-2xl ring-1 ring-zinc-200" />
                    <div className="absolute left-4 right-4 top-4 bottom-16 overflow-hidden rounded-2xl bg-zinc-100">
                      <Image
                        src={slides[index].src}
                        alt={slides[index].alt}
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        priority
                      />
                    </div>

                    <div className="absolute bottom-4 left-6 right-6 flex items-center justify-between">
                      <p
                        className={`${script.className} text-2xl text-zinc-900`}
                      >
                        John ♡ Nkhosi
                      </p>
                      <p className="text-xs text-zinc-500">
                        {index + 1}/{slides.length}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Dots */}
              <div className="mt-5 flex items-center justify-center gap-2">
                {slides.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setIndex(i)}
                    aria-label={`Go to photo ${i + 1}`}
                    className={[
                      "h-2.5 w-2.5 rounded-full transition",
                      i === index
                        ? "bg-rose-600 scale-110"
                        : "bg-rose-200 hover:bg-rose-300",
                    ].join(" ")}
                  />
                ))}
              </div>
            </div>

            <p className="mt-4 text-center text-xs text-zinc-500">
              Tip: keep photos PNG/WebP for best browser support.
            </p>
          </motion.div>
        </div>

        <div className="mt-10 text-center text-xs text-zinc-500">
          Made with love • Different couple edition ✨
        </div>
      </div>
    </div>
  );
}
