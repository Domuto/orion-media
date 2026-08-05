"use client";

import { useEffect, useRef, useState } from "react";
import { stats } from "@/data/site";

const DURATION = 1600; // ms count-up

function Counter({ value, suffix, run }) {
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!run) return;
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setN(value);
      return;
    }

    let raf;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min((now - start) / DURATION, 1);
      const eased = 1 - Math.pow(1 - t, 3); // easeOutCubic
      setN(Math.round(eased * value));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, value]);

  return (
    <span className="stat__num">
      {n}
      <em>{suffix}</em>
    </span>
  );
}

export default function Stats() {
  const ref = useRef(null);
  const [run, setRun] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setRun(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setRun(true);
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <dl className="stats" ref={ref}>
      {stats.map((s) => (
        <div className="stat" key={s.label}>
          <dt>
            <Counter value={s.value} suffix={s.suffix} run={run} />
          </dt>
          <dd>{s.label}</dd>
        </div>
      ))}
    </dl>
  );
}
