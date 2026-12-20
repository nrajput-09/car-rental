import React, { useEffect, useRef } from "react";
import heroScorpioImg from "../../assets/car5.png";

const clamp = (v) => Math.max(0, Math.min(1, v));
const smoothstep = (a, b, v) => {
  const x = clamp((v - a) / (b - a));
  return x * x * (3 - 2 * x);
};

const Hero = ({ onBookClick }) => {
  const pinRef = useRef(null);
  const wordRef = useRef(null);
  const carRef = useRef(null);
  const uiRef = useRef(null);
  const veilRef = useRef(null);
  const gripTextRef = useRef(null);
  const gripFactsRef = useRef(null);

  useEffect(() => {
    const pin = pinRef.current;
    if (!pin) return;

    const stillQuery = window.matchMedia(
      "(max-aspect-ratio: 1 / 1), (prefers-reduced-motion: reduce)"
    );

    let cur = 0;
    let slow = 0;
    let target = 0;
    let px = 0;
    let py = 0;
    let tpx = 0;
    let tpy = 0;
    let raf = 0;
    let prevScrollY = Math.max(0, window.scrollY);
    let lastDown = -Infinity;

    const render = () => {
      const still = stillQuery.matches;
      const t = still ? 0 : clamp(cur / 0.85);
      const ts = still ? 0 : clamp(slow / 0.85);
      const m = 0.6 * t + 0.4 * smoothstep(0, 1, t);
      const drift = smoothstep(0, 1, ts);
      const H = window.innerHeight;

      if (wordRef.current) {
        wordRef.current.style.transform = `translate(-50%, calc(-50% - ${(
          0.38 *
          H *
          m
        ).toFixed(1)}px)) scale(${(1 + 0.06 * m).toFixed(4)}) scaleY(1.06)`;
        wordRef.current.style.opacity = (1 - smoothstep(0.18, 0.72, t)).toFixed(3);
      }

      if (carRef.current) {
        const lean = Math.sin(-0.6 + 1.4 * drift) * 1.1 * smoothstep(0.12, 0.55, ts);
        const shiftX = (px * 16 + Math.sin(-0.6 + 1.4 * drift) * 12 * smoothstep(0.12, 0.55, ts)).toFixed(2);
        const shiftY = (py * 8 - 0.04 * H * m).toFixed(2);
        const scale = (1 + 0.1 * m).toFixed(4);
        const carFade = (1 - 0.52 * smoothstep(0.38, 0.85, t)).toFixed(3);
        carRef.current.style.transform = `translate3d(${shiftX}px, ${shiftY}px, 0) rotate(${lean.toFixed(2)}deg) scale(${scale})`;
        carRef.current.style.opacity = carFade;
      }

      if (uiRef.current) {
        const out = 1 - smoothstep(0.02, 0.28, t);
        uiRef.current.style.opacity = out.toFixed(3);
        uiRef.current.style.transform = `translate3d(0, ${(-28 * (1 - out)).toFixed(
          1
        )}px, 0)`;
        uiRef.current.style.pointerEvents = out < 0.4 ? "none" : "auto";
      }

      if (veilRef.current) {
        veilRef.current.style.opacity = smoothstep(0.32, 0.85, t).toFixed(3);
      }

      if (gripTextRef.current) {
        const a = smoothstep(0.45, 0.88, t);
        gripTextRef.current.style.opacity = a.toFixed(3);
        gripTextRef.current.style.transform = `translate3d(0, ${(
          46 *
          (1 - a)
        ).toFixed(1)}px, 0)`;
      }

      if (gripFactsRef.current) {
        const f = smoothstep(0.55, 0.96, t);
        gripFactsRef.current.style.opacity = f.toFixed(3);
        gripFactsRef.current.style.transform = `translate3d(0, ${(
          58 *
          (1 - f)
        ).toFixed(1)}px, 0)`;
      }
    };

    const tick = () => {
      cur += (target - cur) * 0.16;
      slow += (target - slow) * 0.045;
      px += (tpx - px) * 0.12;
      py += (tpy - py) * 0.12;

      if (Math.abs(target - cur) < 0.0005) cur = target;
      if (Math.abs(target - slow) < 0.0005) slow = target;
      if (Math.abs(tpx - px) < 0.001) px = tpx;
      if (Math.abs(tpy - py) < 0.001) py = tpy;

      render();

      const done =
        cur === target && slow === target && px === tpx && py === tpy;
      raf = done ? 0 : requestAnimationFrame(tick);
    };

    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      const y = Math.max(0, window.scrollY);
      target = clamp(
        -pin.getBoundingClientRect().top / Math.max(1, pin.offsetHeight - window.innerHeight)
      );
      if (y > prevScrollY) {
        const now = performance.now();
        if (now - lastDown > 180) {
          tpx = 0;
          tpy = 0;
        }
        lastDown = now;
      } else if (y < prevScrollY) {
        lastDown = -Infinity;
      }
      prevScrollY = y;
      kick();
    };

    const onPointerMove = (e) => {
      if (stillQuery.matches || e.pointerType !== "mouse") return;
      tpx = (e.clientX / window.innerWidth - 0.5) * 2;
      tpy = (e.clientY / window.innerHeight - 0.5) * 2;
      kick();
    };

    const onPointerLeave = () => {
      tpx = 0;
      tpy = 0;
      kick();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);
    stillQuery.addEventListener("change", onScroll);

    target = cur = slow = clamp(
      -pin.getBoundingClientRect().top / Math.max(1, pin.offsetHeight - window.innerHeight)
    );
    render();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      stillQuery.removeEventListener("change", onScroll);
    };
  }, []);

  return (
    <div className="v-pin" id="home" ref={pinRef}>
      <section className="v-hero" aria-label="car rental hero">
        {/* Ambient radial spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(60% 52% at 50% 48%, rgba(245, 183, 0, 0.16) 0%, rgba(245, 183, 0, 0.04) 48%, transparent 78%)",
          }}
        />

        {/* Giant per-letter shaded word sitting BEHIND the car cutout */}
        <div ref={wordRef} aria-hidden="true" className="v-word">
          <span>D</span>
          <span>R</span>
          <span>I</span>
          <span>V</span>
          <span>E</span>
        </div>

        {/* Hero transparent cutout vehicle overlapping the giant typography */}
        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-6 pt-8">
          <div
            ref={carRef}
            className="w-full max-w-[780px] will-change-transform"
          >
            <img
              src={heroScorpioImg}
              alt="Mahindra Scorpio Classic — car rental hero vehicle"
              className="mx-auto max-h-[56svh] w-full object-contain drop-shadow-[0_38px_46px_rgba(0,0,0,0.65)]"
            />
          </div>
        </div>

        {/* Left vertical editorial rail */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-5 top-1/2 z-20 hidden -translate-y-1/2 rotate-180 items-center gap-3.5 text-[11px] uppercase tracking-[0.22em] text-zinc-500 dark:text-white/45 md:flex"
          style={{ writingMode: "vertical-rl" }}
        >
          <span>Self-Drive · With Driver</span>
          <span className="h-10 w-px bg-zinc-400/50 dark:bg-white/30" />
          <span>India · ₹ INR</span>
        </div>

        {/* Bottom lede + animated mouse scroll cue */}
        <div
          ref={uiRef}
          className="absolute inset-x-0 bottom-7 z-20 px-6 sm:bottom-10 md:px-[var(--pad)]"
        >
          <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-end">
            <p className="max-w-[34ch] text-sm leading-relaxed text-zinc-600 dark:text-white/75 sm:text-[15px]">
              <strong className="font-bold text-zinc-950 dark:text-white">
                car rental.
              </strong>{" "}
              Hatchbacks, sedans, SUVs, and EVs across India — book self-drive
              or with a driver in minutes.
            </p>

            <div className="hidden sm:flex flex-col items-center gap-2 sm:absolute sm:left-1/2 sm:-translate-x-1/2 sm:bottom-0">
              <span className="scroll-cue" aria-hidden="true" />
            </div>

            <button
              type="button"
              onClick={onBookClick}
              className="button-primary shrink-0 px-6 py-2.5 text-xs"
            >
              Reserve a car
            </button>
          </div>
        </div>

        {/* Atmospheric veil revealed during scroll transition */}
        <div
          ref={veilRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 opacity-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(6,7,8,0.92) 0%, rgba(6,7,8,0.72) 34%, rgba(6,7,8,0.35) 52%, rgba(6,7,8,0.72) 72%, rgba(6,7,8,0.92) 100%), linear-gradient(0deg, rgba(6,7,8,0.96) 0%, rgba(6,7,8,0.4) 38%)",
          }}
        />

        {/* Chapter 02 revealed inside the pinned hero viewport */}
        <div className="v-grip pointer-events-none absolute inset-0 z-20">
          <div
            ref={gripTextRef}
            className="absolute left-6 top-1/2 w-[min(32vw,420px)] -translate-y-1/2 opacity-0 will-change-transform md:left-[var(--pad)]"
          >
            <p className="mb-5 flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-zinc-400 dark:text-white/60">
              <span className="font-semibold text-primary">02</span>
              <span className="h-px w-8 bg-white/25" />
              Ready
            </p>
            <h2 className="font-display text-3xl font-bold leading-[1.04] tracking-tight text-white sm:text-5xl">
              Built for
              <br />
              every <span className="text-primary">road.</span>
            </h2>
            <p className="mt-4 max-w-[30ch] text-sm leading-relaxed text-white/70 sm:text-base">
              Pick a city hatchback, highway SUV, or electric crossover — clear
              rupee pricing and FASTag ready.
            </p>
          </div>

          <dl
            ref={gripFactsRef}
            className="absolute right-6 top-1/2 grid -translate-y-1/2 gap-7 opacity-0 will-change-transform md:right-[var(--pad)]"
          >
            <div>
              <dd className="font-display text-3xl font-semibold tracking-tight text-white sm:text-5xl">
                ₹1,500
              </dd>
              <dt className="mt-1.5 text-xs uppercase tracking-[0.14em] text-white/60">
                starting per day
              </dt>
            </div>
            <div>
              <dd className="font-display text-3xl font-semibold tracking-tight text-white sm:text-5xl">
                10
              </dd>
              <dt className="mt-1.5 text-xs uppercase tracking-[0.14em] text-white/60">
                Indian models
              </dt>
            </div>
          </dl>
        </div>
      </section>
    </div>
  );
};

export default Hero;
