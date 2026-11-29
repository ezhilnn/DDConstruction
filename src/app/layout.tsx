import type { Metadata } from "next";
import "./globals.css";
import { Header, Footer } from "@/components/SiteChrome";
import { site } from "@/data/site";
export const metadata: Metadata = {
  metadataBase: new URL("https://dndconstruction.com"),
  title: { default: site.name, template: `%s | ${site.short}` },
  description:
    "Thoughtful construction, design and property management across Tamil Nadu.",
  openGraph: {
    type: "website",
    siteName: site.name,
    title: site.name,
    description: "Thoughtful spaces. Built to belong.",
  },
  robots: { index: true, follow: true },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body suppressHydrationWarning>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
