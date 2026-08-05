"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import Reveal from "./Reveal";
import { projects, sectors, coverFor } from "@/data/site";

export default function WorkGrid() {
  const [filter, setFilter] = useState("All");

  const shown = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.sector === filter)),
    [filter]
  );

  return (
    <>
      <div className="work__head">
        <div>
          <p className="eyebrow" style={{ maxWidth: 340 }}>
            <span className="sec-index">◆</span> Selected work
          </p>
          <h2 className="display h-lg">
            Fifty-plus productions.
            <br />
            One studio in Atlanta<span className="dot">.</span>
          </h2>
        </div>

        <div className="filters" role="group" aria-label="Filter work by sector">
          {sectors.map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={filter === s}
              onClick={() => setFilter(s)}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="grid">
        {shown.map((p, i) => {
          const cover = coverFor(p);
          return (
            <Reveal
              key={p.slug}
              as="article"
              className="card"
              delay={(i % 2) * 90}
            >
              <Link href={`/work/${p.slug}`} aria-label={`${p.title} — view project`}>
                {cover ? (
                  <div className="card__media">
                    <img src={cover} alt={`${p.title} — ${p.sector} project`} loading="lazy" />
                  </div>
                ) : (
                  <div className="card__text">
                    <span className="display">{p.title}</span>
                  </div>
                )}

                <div className="card__body">
                  <div className="card__rule" />
                  <p className="card__meta">
                    <span className="card__no">{String(i + 1).padStart(2, "0")}</span>
                    {p.sector}
                    {p.year ? <em>{p.year}</em> : null}
                  </p>
                  <h3 className="card__title">{p.title}</h3>
                  <p className="card__services">{p.services.join(" · ")}</p>
                  <span className="card__cta">View case</span>
                </div>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </>
  );
}
