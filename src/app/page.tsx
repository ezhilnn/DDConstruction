import Image from "next/image";
import Link from "next/link";
import { services, projects, withBasePath } from "@/data/site";
import { ContactBand } from "@/components/SiteChrome";
export default function Home() {
  return (
    <main id="main">
      <section className="home-hero">
        <div className="hero-copy">
          <p className="eyebrow">ARCHITECTURE · CONSTRUCTION · PROPERTY CARE</p>
          <h1 className="home-title">
            <span className="title-line">
              <span>Building your</span>
            </span>
            <span className="title-line">
              <span>
                vision. <em>Creating value.</em>
              </span>
            </span>
          </h1>
          <p className="hero-lead">
            From architectural concepts to completed structures, D&D
            Construction & Property Management delivers thoughtful design,
            quality construction, and dependable property solutions. We
            transform your ideas into spaces that reflect your vision, serve
            your needs, and stand the test of time.
          </p>
          <div className="actions">
            <Link className="button button-dark" href="/contact">
              Get a free consultation ↗
            </Link>
            <Link className="text-link" href="/projects">
              Explore our projects ↓
            </Link>
          </div>
          <span className="hero-index">RESIDENTIAL · DESIGN · BUILD</span>
        </div>
        <div className="hero-photo">
          <Image
            src={withBasePath("/images/palm-grove-front-01.jpeg")}
            alt="Palm Grove Residence in Coimbatore"
            fill
            priority
            sizes="(max-width: 800px) 100vw, 55vw"
          />
          <span className="photo-label">PALM GROVE RESIDENCE · COIMBATORE</span>
        </div>
      </section>
      <section className="section">
        <div className="section-label">
          <span>01 / OUR APPROACH</span>
          <span>GOOD SPACES BEGIN WITH GOOD LISTENING</span>
        </div>
        <div className="split">
          <h2>
            We listen first.
            <br />
            Then we <em>build.</em>
          </h2>
          <div>
            <p className="large-copy">
              Every project starts by understanding what matters to you.
            </p>
            <p>
              We bring the people, planning and care together to carry that idea
              through. One team, a clear process, and a personal relationship
              from the first sketch to the final walkthrough.
            </p>
            <Link className="text-link" href="/about">
              More about D&D ↗
            </Link>
          </div>
        </div>
      </section>
      <section className="section muted">
        <div className="section-label">
          <span>02 / WHAT WE DO</span>
          <Link href="/services">ALL SERVICES ↗</Link>
        </div>
        <div className="service-preview">
          {services.map((s, i) => (
            <Link
              className="service-preview-row"
              href={`/services/${s.slug}`}
              key={s.slug}
            >
              <span>0{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.intro}</p>
              <b>↗</b>
            </Link>
          ))}
        </div>
      </section>
      <section className="section">
        <div className="section-label">
          <span>03 / SELECTED PROJECTS</span>
          <Link href="/projects">VIEW PORTFOLIO ↗</Link>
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
      <section className="section testimonials-section">
        <div className="section-label">
          <span>04 / CLIENT EXPERIENCES</span>
          <span>TRUSTED THROUGH EVERY STAGE</span>
        </div>
        <div className="testimonials-heading">
          <h2>
            Trusted by our
            <br />
            <em>clients.</em>
          </h2>
          <p>
            We value the trust placed in us and work to make every building
            experience professional, thoughtful, and centered on the people who
            will call it theirs.
          </p>
        </div>
        <div className="testimonials-grid">
          {[
            "Building our dream home was one of the biggest decisions of our lives. D&D Construction understood our vision and turned it into reality with great care and attention. We are truly happy with the quality of construction and the way our home has been brought to life.",
            "We wanted a building that was not only visually impressive but also practical and built to last. D&D Construction provided the right guidance throughout the project. Their professional approach and commitment to our requirements made the entire experience reassuring.",
            "Choosing D&D Construction for our building project was a good decision. Their team coordinated the work professionally and kept our requirements at the center of the project. The finished building reflects the quality and attention we were looking for.",
            "From the initial planning to the final stages of construction, the team at D&D was supportive and approachable. We appreciated their attention to detail and the effort they put into making our home exactly what we had envisioned. We are proud to call this building our home.",
          ].map((quote, index) => (
            <figure className="testimonial-card" key={quote}>
              <span aria-hidden="true">“</span>
              <blockquote>{quote}</blockquote>
              <figcaption>Client feedback · 0{index + 1}</figcaption>
            </figure>
          ))}
        </div>
      </section>
      <section className="process-teaser">
        <p className="eyebrow">A CLEAR WAY FORWARD</p>
        <h2>
          One good step
          <br />
          at a <em>time.</em>
        </h2>
        <p>
          From the first conversation and site understanding to construction and
          handover, you’ll know what comes next.
        </p>
        <Link className="button button-light" href="/process">
          Explore our process ↗
        </Link>
      </section>
      <section className="section locations">
        <div className="section-label">
          <span>LOCAL KNOWLEDGE</span>
          <span>WORKING ACROSS TAMIL NADU</span>
        </div>
        <p>Coimbatore · Chennai · Kodaikanal · Theni · Madurai · Tirunelveli</p>
      </section>
      <ContactBand />
    </main>
  );
}
