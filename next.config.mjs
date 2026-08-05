/** @type {import('next').NextConfig} */
const nextConfig = {
  // Images come straight from the Wix CDN right now. If you later move the
  // photos into /public and want next/image optimisation, delete this block
  // and swap the <img> tags in components/ for next/image.
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "static.wixstatic.com" },
    ],
  },
};

export default nextConfig;
