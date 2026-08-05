import Belt from "./Belt";
import { clientLogos } from "@/data/site";

export default function ClientStrip() {
  // duplicated once so the -50% keyframe loops seamlessly
  const loop = [...clientLogos, ...clientLogos];

  return (
    <section className="section section--tight strip--dark" aria-label="Clients">
      <div className="wrap">
        <p className="strip__label">
          <Belt />
          Trusted across the Southeast
        </p>
      </div>

      <div className="marquee">
        <div className="marquee__track">
          {loop.map((c, i) =>
            c.href ? (
              <a key={i} href={c.href} target="_blank" rel="noreferrer" aria-hidden={i >= clientLogos.length}>
                <img src={c.src} alt={c.name} loading="lazy" />
              </a>
            ) : (
              <span key={i} aria-hidden={i >= clientLogos.length}>
                <img src={c.src} alt={c.name} loading="lazy" />
              </span>
            )
          )}
        </div>
      </div>
    </section>
  );
}
