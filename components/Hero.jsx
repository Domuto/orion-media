"use client";

import { useEffect, useState } from "react";
import Belt from "./Belt";
import { hero, site } from "@/data/site";

const INTERVAL = 6000; // ms between photo changes

export default function Hero() {
  const [idx, setIdx] = useState(0);
  const count = hero.images.length;

  useEffect(() => {
    if (count < 2) return;
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const t = setInterval(() => setIdx((i) => (i + 1) % count), INTERVAL);
    return () => clearInterval(t);
  }, [count]);

  return (
    <section className="hero">
      {/* dimmed full-bleed plate behind the type */}
      {hero.images.map((src, i) => (
        <div
          key={`bg-${i}`}
          className={`hero__bg ${i === idx ? "is-active" : ""}`}
          style={{ backgroundImage: `url("${src}")` }}
          aria-hidden="true"
        />
      ))}

      <div className="wrap hero__inner">
        <p className="hero__eyebrow">
          <Belt />
          {hero.eyebrow}
        </p>

        <div className="hero__stack">
          {/* layer 0 doubles as the real, accessible <h1> */}
          <h1
            className={`hero__title ${idx === 0 ? "is-active" : ""}`}
            style={{ backgroundImage: `url("${hero.images[0]}")` }}
          >
            {hero.lines.map((line, i) => (
              <span key={i} style={{ display: "block" }}>
                {line}
              </span>
            ))}
          </h1>

          {hero.images.slice(1).map((src, i) => (
            <div
              key={`ghost-${i}`}
              className={`hero__ghost ${idx === i + 1 ? "is-active" : ""}`}
              style={{ backgroundImage: `url("${src}")` }}
              aria-hidden="true"
            >
              {hero.lines.map((line, j) => (
                <span key={j} style={{ display: "block" }}>
                  {line}
                </span>
              ))}
            </div>
          ))}
        </div>

        <div className="hero__foot">
          <p className="hero__sub">{hero.sub}</p>
          <div className="hero__meta">
            <span className="hero__loc">
              {site.cityShort} · Est. {site.est}
            </span>
            <a className="hero__scroll" href="#work">
              <span />
              Scroll
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
