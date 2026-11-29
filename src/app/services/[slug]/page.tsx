import Link from "next/link";
import { notFound } from "next/navigation";
import { services, projects, withBasePath } from "@/data/site";
import { PageIntro, ContactBand } from "@/components/SiteChrome";
import Image from "next/image";
export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  return { title: s?.title ?? "Service", description: s?.intro };
}
export default async function Service({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();
  return (
    <main id="main">
      <PageIntro
        eyebrow="D&D SERVICES"
        title={
          <>
            {s.title.split(" ")[0]}
            <br />
            <em>{s.title.split(" ").slice(1).join(" ")}</em>
          </>
        }
        sub={s.intro}
      />
      <section className="detail-feature">
        <div>
          <p className="eyebrow">A CONNECTED APPROACH</p>
          <h2>
            Considered at
            <br />
            every <em>stage.</em>
          </h2>
          <p>{s.detail}</p>
          <Link className="button button-dark" href="/contact">
            Discuss this service ↗
          </Link>
        </div>
        <div className="detail-photo">
          <Image
            src={withBasePath(projects[1].cover)}
            alt="Residential project example"
            fill
            sizes="50vw"
          />
        </div>
      </section>
      <ContactBand />
    </main>
  );
}
