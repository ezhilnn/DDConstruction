import Image from "next/image";
import Link from "next/link";
import { projects, withBasePath } from "@/data/site";
import { PageIntro, ContactBand } from "@/components/SiteChrome";
export const metadata = {
  title: "Projects",
  description:
    "Explore D&D residential construction projects across Chennai, Coimbatore and Kodaikanal.",
};
export default function Projects() {
  return (
    <main id="main">
      <PageIntro
        eyebrow="SELECTED WORK"
        title={
          <>
            Places made
            <br />
            to feel <em>like yours.</em>
          </>
        }
        sub="Residential projects shaped around their setting, the people who live there and the way they want to feel at home."
      />
      <section className="section">
        <div className="section-label">
          <span>RESIDENTIAL PORTFOLIO</span>
          <span>
            {String(projects.length).padStart(2, "0")} PROJECT STORIES
          </span>
        </div>
        <div className="project-grid">
          {projects.map((p, i) => (
            <Link
              className={`project-card card-${i}`}
              href={`/projects/${p.slug}`}
              key={p.slug}
            >
              <div className="project-image">
                <Image
                  src={withBasePath(p.cover)}
                  alt={`${p.title}, ${p.place}`}
                  fill
                  sizes="(max-width: 700px) 100vw, 50vw"
                />
              </div>
              <div className="project-meta">
                <div>
                  <h3>{p.title}</h3>
                  <p>{p.place}</p>
                </div>
                <span>{p.type}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <ContactBand />
    </main>
  );
}
