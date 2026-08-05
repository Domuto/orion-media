import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { site } from "@/data/site";

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Digital Marketing Agency in Atlanta`,
    template: `%s — ${site.name}`,
  },
  description: site.metaDescription,
  keywords: [
    "digital marketing",
    "video production",
    "drone photography",
    "web design",
    "social media management",
    "Atlanta marketing agency",
  ],
  openGraph: {
    title: `${site.name} — Digital Marketing Agency in Atlanta`,
    description: site.metaDescription,
    url: site.url,
    siteName: site.name,
    type: "website",
    images: [{ url: `${site.url}/share.png`, width: 1200, height: 630, alt: `${site.name} social share image` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — Digital Marketing Agency in Atlanta`,
    description: site.metaDescription,
    images: [`${site.url}/share.png`],
  },
};

export const viewport = {
  themeColor: "#0A0A0B",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Anton&family=Space+Grotesk:wght@300;400;500;600;700&display=swap"
        />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
