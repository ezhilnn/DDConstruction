import Link from "next/link";
import { services } from "@/data/site";
import { PageIntro, ContactBand } from "@/components/SiteChrome";
export const metadata = {
  title: "Services",
  description:
    "Architecture, construction, interiors and property management services from D&D.",
};
export default function Services() {
  return (
    <main id="main">
      <PageIntro
        eyebrow="OUR SERVICES"
        title={
          <>
            From first idea
            <br />
            to <em>everyday.</em>
          </>
        }
        sub="A connected team to help you plan, build and care for your property."
      />
      <section className="section services-listing">
        <div className="section-label">
          <span>WHAT WE CAN HELP WITH</span>
          <span>01 — 04</span>
        </div>
        {services.map((s, i) => (
          <article className="service-detail" key={s.slug}>
            <div className="service-number">0{i + 1}</div>
            <div>
              <h2>{s.title}</h2>
              <p className="large-copy">{s.intro}</p>
              <p>{s.detail}</p>
              <Link className="text-link" href={`/services/${s.slug}`}>
                Explore this service ↗
              </Link>
            </div>
          </article>
        ))}
      </section>
      <ContactBand />
    </main>
  );
}
