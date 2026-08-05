import Link from "next/link";
import { site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__grid">
        <Link href="/" className="brand" aria-label="Orion Media — home">
          <img className="brand__logo" src="/logo.avif" alt="Orion Media" width={360} height={100} />
        </Link>

        <nav className="footer__social" aria-label="Social">
          <a href={site.social.instagram} target="_blank" rel="noreferrer">
            Instagram
          </a>
          <a href={site.social.facebook} target="_blank" rel="noreferrer">
            Facebook
          </a>
          <a href={`mailto:${site.email}`}>Email</a>
        </nav>

        <p className="footer__legal">
          © {new Date().getFullYear()} {site.legalName} · {site.city}
        </p>
      </div>
    </footer>
  );
}
