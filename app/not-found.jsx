import Link from "next/link";
import Belt from "@/components/Belt";

export default function NotFound() {
  return (
    <section className="section" style={{ paddingTop: "26vh", minHeight: "70svh" }}>
      <div className="wrap">
        <p className="eyebrow">
          <Belt />
          404
        </p>
        <h1 className="display h-lg" style={{ maxWidth: "14ch" }}>
          That page is not in orbit
        </h1>
        <p className="lede" style={{ marginTop: 22 }}>
          The link may be old, or the project moved. Everything we have shipped is on the
          work page.
        </p>
        <p style={{ marginTop: 32 }}>
          <Link className="btn" href="/#work">
            See the work
          </Link>
        </p>
      </div>
    </section>
  );
}
