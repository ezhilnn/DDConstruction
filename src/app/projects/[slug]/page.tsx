import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { projects, withBasePath } from "@/data/site";
import { Gallery } from "@/components/Gallery";
import { ContactBand } from "@/components/SiteChrome";
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return {
    title: p?.title ?? "Project",
    description: p
      ? `${p.title}, ${p.place} — project by D&D Construction.`
      : undefined,
  };
}
export default async function Project({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();
  const related = projects.filter((x) => x.slug !== slug);
  return (
    <main id="main">
      <section className="project-detail-hero">
        <p className="eyebrow">
          {p.type} · {p.place}
        </p>
        <h1>{p.title}</h1>
        <div className="detail-cover">
          <Image
            src={withBasePath(p.cover)}
            alt={`${p.title} — featured view`}
            fill
            priority
            sizes="100vw"
          />
        </div>
      </section>
      <section className="project-story">
        <div>
          <p className="eyebrow">THE PROJECT</p>
          <h2>
            A home in
            <br />
            <em>its own setting.</em>
          </h2>
        </div>
        <div>
          <p>
            {p.title} is part of D&D’s residential portfolio in {p.place}.
            Explore the project views below, including exterior, interior and
            construction photographs where available.
          </p>
          <p className="project-fact">
            LOCATION <b>{p.place}</b>
          </p>
          <p className="project-fact">
            PROJECT TYPE <b>{p.type}</b>
          </p>
        </div>
      </section>
      <section className="section">
        <div className="section-label">
          <span>PROJECT GALLERY</span>
          <span>
            {String(p.images.length).padStart(2, "0")} IMAGES · SELECT TO
            ENLARGE
          </span>
        </div>
        <Gallery images={p.images} captions={p.captions} title={p.title} />
      </section>
      <section className="section muted">
        <div className="section-label">
          <span>MORE PROJECTS</span>
          <Link href="/projects">ALL PROJECTS ↗</Link>
        </div>
        <div className="related-grid">
          {related.map((x) => (
            <Link href={`/projects/${x.slug}`} key={x.slug}>
              <Image
                src={withBasePath(x.cover)}
                alt={x.title}
                width={700}
                height={500}
              />
              <h3>{x.title}</h3>
              <p>{x.place}</p>
            </Link>
          ))}
        </div>
      </section>
      <ContactBand />
    </main>
  );
}
