import Link from "next/link";
import { notFound } from "next/navigation";
import Gallery from "@/components/Gallery";
import Reveal from "@/components/Reveal";
import Belt from "@/components/Belt";
import { projects, projectBySlug, galleryFor, coverFor } from "@/data/site";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = projectBySlug(slug);
  if (!project) return { title: "Project not found" };

  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: project.title,
      description: project.summary,
      images: coverFor(project, 1200, 630) ? [coverFor(project, 1200, 630)] : [],
    },
  };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = projectBySlug(slug);
  if (!project) notFound();

  const images = galleryFor(project);
  const cover = coverFor(project, 2000, 1200);

  const i = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(i + 1) % projects.length];

  return (
    <>
      <section className="pj-hero">
        {cover ? <img className="pj-hero__img" src={cover} alt="" aria-hidden="true" /> : null}

        <div className="wrap pj-hero__inner">
          <p className="hero__eyebrow">
            <Belt />
            <Link href="/#work" style={{ color: "inherit" }}>
              Work
            </Link>{" "}
            / {project.sector}
          </p>

          <h1 className="display h-xl">{project.title}</h1>

          <dl className="pj-meta">
            <div>
              <dt>Sector</dt>
              <dd>{project.sector}</dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>{project.year || "—"}</dd>
            </div>
            <div>
              <dt>Scope</dt>
              <dd>{project.services.join(", ")}</dd>
            </div>
            {project.link ? (
              <div>
                <dt>Live</dt>
                <dd>
                  <a href={project.link} target="_blank" rel="noreferrer" style={{ borderBottom: "1px solid var(--line)" }}>
                    Visit ↗
                  </a>
                </dd>
              </div>
            ) : null}
          </dl>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Reveal className="pj-intro">
            <p className="eyebrow" style={{ margin: 0 }}>
              Overview
            </p>
            <p className="lede" style={{ maxWidth: "58ch", margin: 0 }}>
              {project.summary}
            </p>
          </Reveal>
        </div>
      </section>

      {images.length ? (
        <section className="section" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <Gallery images={images} title={project.title} />
          </div>
        </section>
      ) : (
        <section className="section" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <p className="lede">
              Photography for this project has not been added yet. Drop images into the{" "}
              <code>images</code> array for <code>{project.slug}</code> in{" "}
              <code>data/site.js</code> and the gallery appears here automatically.
            </p>
          </div>
        </section>
      )}

      <section className="section section--tight">
        <div className="wrap pj-next">
          <div>
            <p className="eyebrow" style={{ margin: 0 }}>
              Next project
            </p>
            <Link href={`/work/${next.slug}`} className="display h-md">
              {next.title}
            </Link>
          </div>
          <Link href="/#contact" className="btn btn--ghost">
            Start a project
          </Link>
        </div>
      </section>
    </>
  );
}
