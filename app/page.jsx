import Hero from "@/components/Hero";
import ClientStrip from "@/components/ClientStrip";
import WorkGrid from "@/components/WorkGrid";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import Stats from "@/components/Stats";
import Belt from "@/components/Belt";
import { pillars, services, process, testimonials, site } from "@/data/site";

export default function HomePage() {
  return (
    <>
      <Hero />

      <ClientStrip />

      {/* ------------------------------------------------------------ WORK */}
      <section id="work" className="section">
        <div className="wrap">
          <WorkGrid />
        </div>
      </section>

      {/* ---------------------------------------------------------- STUDIO */}
      <section id="studio" className="section">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow">
              <Belt />
              <span className="sec-index">01</span> What we do
            </p>
            <h2 className="display h-lg" style={{ maxWidth: "16ch" }}>
              One team, in house, start to finish<span className="dot">.</span>
            </h2>
            <p className="lede" style={{ marginTop: 24 }}>
              {site.tagline} Concept, shoot, edit, build, and post — handled by the same
              people, so nothing gets lost in a handoff.
            </p>
          </Reveal>

          <div className="pillars" style={{ marginTop: "clamp(44px, 5vw, 80px)" }}>
            {pillars.map((p, i) => (
              <Reveal key={p.title} className="pillar" delay={i * 110}>
                <p className="pillar__no">{String(i + 1).padStart(2, "0")}</p>
                <div className="pillar__media">
                  <img src={p.image} alt={p.title} loading="lazy" />
                </div>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
                <ul className="pillar__tags">
                  {p.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <ul className="caps">
              {services.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </Reveal>

          <Reveal>
            <Stats />
          </Reveal>
        </div>
      </section>

      {/* --------------------------------------------------------- PROCESS */}
      <section id="process" className="section section--deep">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow">
              <Belt />
              <span className="sec-index">02</span> How we work
            </p>
            <h2 className="display h-lg" style={{ maxWidth: "18ch", marginBottom: "clamp(38px, 5vw, 68px)" }}>
              The beginning, middle and end<span className="dot">.</span>
            </h2>
          </Reveal>

          <div className="phases">
            {process.map((p, i) => (
              <Reveal key={p.title} className="phase" delay={i * 90}>
                <p className="phase__no">{p.phase}</p>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------- TESTIMONIALS */}
      <section id="voices" className="section">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow">
              <Belt />
              <span className="sec-index">03</span> In their words
            </p>
            <h2 className="display h-lg" style={{ maxWidth: "14ch", marginBottom: "clamp(38px, 5vw, 68px)" }}>
              The first call, not the fallback<span className="dot">.</span>
            </h2>
          </Reveal>

          <div className="quotes">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} as="figure" className="quote" delay={i * 110} style={{ margin: 0 }}>
                <blockquote>{t.quote}</blockquote>
                <figcaption>
                  <strong>{t.name}</strong>
                  {t.company}
                </figcaption>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------- CONTACT */}
      <section id="contact" className="section section--deep">
        <div className="wrap">
          <Reveal className="cta">
            <p className="eyebrow" style={{ justifyContent: "center" }}>
              <Belt />
              <span className="sec-index">04</span> Start a project
            </p>
            <h2 className="cta__title">
              Let&rsquo;s make<br />something<span className="dot">.</span>
            </h2>
            <div className="cta__row">
              <a className="btn" href="#contact-form">
                Start a project
                <Belt />
              </a>
              <a className="cta__email" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </div>
          </Reveal>

          <div id="contact-form" className="contact" style={{ marginTop: "clamp(56px, 7vw, 104px)" }}>
            <Reveal className="contact__aside">
              <p className="eyebrow">
                <Belt />
                Tell us what you need
              </p>
              <h3 className="display h-md" style={{ maxWidth: "12ch" }}>
                Let us do the work for you<span className="dot">.</span>
              </h3>
              <p className="lede" style={{ marginTop: 22 }}>
                Interested in growing your business but not sure where to start? Tell us what
                you are working on and we will come back with a plan and a number.
              </p>
              <p style={{ marginTop: 28, marginBottom: 0 }}>
                Prefer email?
                <br />
                <a className="big" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </p>
            </Reveal>

            <Reveal delay={120}>
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

