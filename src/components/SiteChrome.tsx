"use client";
import Link from "next/link";
import { useState } from "react";
import { site, waLink } from "@/data/site";
const nav = [
  ["About", "/about"],
  ["Services", "/services"],
  ["Projects", "/projects"],
  ["Process", "/process"],
  ["Contact", "/contact"],
];
export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="header">
      <Link className="brand" href="/" onClick={() => setOpen(false)}>
        <span className="monogram">
          D<span>&</span>D
        </span>
        <span className="brandtext">
          CONSTRUCTION<small>& PROPERTY MANAGEMENT</small>
        </span>
      </Link>
      <nav className="nav">
        {nav.map(([n, h]) => (
          <Link key={h} href={h}>
            {n}
          </Link>
        ))}
      </nav>
      <a
        className="nav-cta"
        href={waLink("Hello D&D Construction, I’d like to discuss a project.")}
        target="_blank"
        rel="noreferrer"
      >
        Start a conversation ↗
      </a>
      <button
        className="menu-toggle"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <i />
        <i />
      </button>
      {open && (
        <nav className="mobile-nav">
          {nav.map(([n, h], i) => (
            <Link key={h} href={h} onClick={() => setOpen(false)}>
              <span>{n}</span>
              <small>0{i + 1}</small>
            </Link>
          ))}
          <a
            className="mobile-contact"
            href={waLink(
              "Hello D&D Construction, I would like to discuss a project.",
            )}
          >
            WhatsApp the team ↗
          </a>
        </nav>
      )}
    </header>
  );
}
export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <Link className="brand footer-brand" href="/">
          <span className="monogram">
            D<span>&</span>D
          </span>
          <span className="brandtext">
            CONSTRUCTION<small>& PROPERTY MANAGEMENT</small>
          </span>
        </Link>
        <p>
          Thoughtful spaces.
          <br />
          Built to belong.
        </p>
        <div className="footer-links">
          {nav.map(([n, h]) => (
            <Link key={h} href={h}>
              {n}
            </Link>
          ))}
        </div>
        <div className="footer-contact">
          <a href={`tel:${site.phone}`}>{site.phoneDisplay}</a>
          {site.additionalPhones.map((phone) => (
            <a href={`tel:+91${phone.number}`} key={phone.number}>
              {phone.display}
            </a>
          ))}
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a
            href={waLink(
              "Hello D&D Construction, I would like to discuss a project.",
            )}
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp ↗
          </a>
        </div>
      </div>
      <div className="footer-business-details">
        <span>
          GSTIN <b>{site.gstin}</b>
        </span>
        <span>Business contact numbers are listed above</span>
      </div>
      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} {site.name}
        </span>
        <span>Made in India</span>
        <span>
          Developed by {site.developer.name} ·{" "}
          <a href={`mailto:${site.developer.email}`}>{site.developer.email}</a>{" "}
          ·{" "}
          <a href={site.developer.portfolio} target="_blank" rel="noreferrer">
            Portfolio ↗
          </a>{" "}
          ·{" "}
          <a href={site.developer.linkedin} target="_blank" rel="noreferrer">
            LinkedIn ↗
          </a>
        </span>
        <Link href="/privacy">Privacy</Link>
      </div>
    </footer>
  );
}
export function PageIntro({
  eyebrow,
  title,
  sub,
}: {
  eyebrow: string;
  title: React.ReactNode;
  sub: string;
}) {
  return (
    <div className="page-intro">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="text-title-reveal">{title}</h1>
      <p className="intro-sub text-subtitle-reveal">{sub}</p>
    </div>
  );
}
export function ContactBand() {
  return (
    <section className="contact-band">
      <p className="eyebrow">HAVE A PROJECT IN MIND?</p>
      <h2>
        Let’s make a good
        <br />
        <em>place for what’s next.</em>
      </h2>
      <div className="band-actions">
        <Link className="button button-light" href="/contact">
          Plan your project ↗
        </Link>
        <a
          className="button button-outline"
          href={waLink(
            "Hello D&D Construction, I would like to discuss a project.",
          )}
          target="_blank"
          rel="noreferrer"
        >
          WhatsApp us ↗
        </a>
      </div>
    </section>
  );
}
