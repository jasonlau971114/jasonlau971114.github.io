import type { Metadata } from "next";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { BackgroundParticles } from "@/components/background-particles";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { site } from "@/data/site";
import { getSiteUrl } from "@/data/site-url";
import "./globals.css";

const backgroundImage = "/images/portfolio/futuristic_cyan_holographic_gridscape.png";
const hasBackgroundImage = existsSync(join(process.cwd(), "public", backgroundImage));
const siteUrl = getSiteUrl();
const socialImage = new URL("images/portfolio/social-preview.jpg", siteUrl);

const networkPaths = [
  "M-30 140 H125 L195 210 H345 L410 275 H565",
  "M125 140 V72 H280 L330 22 H465",
  "M195 210 V355 L265 425 H465 L540 500 H690",
  "M-30 510 H125 L195 440 V355",
  "M1020 115 H875 L800 190 H655 L565 275 V345 H465 V425",
  "M800 190 V305 L880 385 H1020",
  "M1020 595 H830 L735 500 H690 V605 L625 670 H420",
  "M-30 690 H205 L285 610 H420 V545 H540 V500",
];

const networkNodes = [
  [125, 140], [195, 210], [195, 355], [465, 425], [565, 275],
  [800, 190], [690, 500], [420, 610], [540, 500],
];

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: site.title,
  description: site.description,
  alternates: { canonical: siteUrl.href },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    siteName: site.name,
    url: siteUrl,
    title: site.title,
    description: site.description,
    images: [{ url: socialImage, width: 1200, height: 630, alt: "Illustrated electronics workstation with a robot assembling a circuit board" }],
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description, images: [socialImage] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">Skip to main content</a>
        <div className="site-background" aria-hidden="true">
          <div className="background-gradient" />
          {hasBackgroundImage && (
            <div className="background-artwork" style={{ backgroundImage: `linear-gradient(145deg, rgba(7,15,24,.64), rgba(7,15,24,.48)), url(${backgroundImage})` }} />
          )}
          <div className="background-glows" />
          <div className="background-grid" />
          <svg className="network-background" viewBox="0 0 1000 750" preserveAspectRatio="none">
            {networkPaths.map((path) => (
              <g key={path}>
                <path className="network-trace" d={path} />
                <path className="network-pulse" d={path} pathLength={100} />
              </g>
            ))}
            {networkNodes.map(([x, y]) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r={3} />
            ))}
          </svg>
          <BackgroundParticles />
        </div>
        <SiteHeader />
        <main id="main-content" tabIndex={-1}>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
