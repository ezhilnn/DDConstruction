import { withBasePath } from "@/data/site";
import Image from "next/image";
import { PageIntro, ContactBand } from "@/components/SiteChrome";
export const metadata = {
  title: "About",
  description:
    "Learn about D&D Construction and its design-led approach to building across Tamil Nadu.",
};
export default function About() {
  return (
    <main id="main">
      <PageIntro
        eyebrow="ABOUT D&D"
        title={
          <>
            A personal approach
            <br />
            to building <em>well.</em>
          </>
        }
        sub="Building beyond expectations through thoughtful planning, skilled execution, and enduring quality."
      />
      <section className="about-feature">
        <div className="about-photo">
          <Image
            src={withBasePath("/images/jijin-modern-home.jpeg")}
            alt="A completed D&D residential project in Chennai"
            fill
            sizes="(max-width: 750px) 100vw, 50vw"
          />
        </div>
        <div>
          <p className="eyebrow">WHO WE ARE</p>
          <h2>
            Thoughtful from
            <br />
            the <em>ground up.</em>
          </h2>
          <p>
            D&D Construction is a construction and property firm delivering
            carefully planned, structurally considered and design-minded spaces.
            We work with clients to turn their ideas into places that support
            everyday life.
          </p>
          <p>
            Our approach brings construction and design into the same
            conversation. The result is a more considered journey from early
            planning through the work on site and the details that make a place
            feel complete.
          </p>
        </div>
      </section>
      <section className="section muted about-story">
        <div className="section-label">
          <span>OUR STORY</span>
          <span>A VISION BUILT ON TRUST AND QUALITY</span>
        </div>
        <div className="split">
          <h2>
            Building trust.
            <br />
            Creating <em>lasting value.</em>
          </h2>
          <div>
            <p className="large-copy">
              Every great structure begins with a clear vision, thoughtful
              planning, and a commitment to excellence.
            </p>
            <p>
              D&D Construction & Property Management brings architectural
              creativity, engineering expertise, and professional construction
              practices together to create functional, enduring spaces. From a
              dream residence to a commercial development or property
              investment, we approach every project with care for the people who
              will live, work, and grow there.
            </p>
            <p>
              Our journey is shaped by the projects we undertake, the challenges
              we work through, and the relationships we build. We remain focused
              on understanding each client’s aspirations and delivering
              thoughtful, reliable solutions.
            </p>
          </div>
        </div>
      </section>
      <section className="section about-purpose">
        <div className="section-label">
          <span>OUR VISION & MISSION</span>
          <span>THE DIRECTION BEHIND OUR WORK</span>
        </div>
        <div className="purpose-grid">
          <article>
            <p className="eyebrow">OUR VISION</p>
            <h2>
              Creating landmarks.
              <br />
              Building a <em>better future.</em>
            </h2>
            <p>
              To become a trusted name in construction and property development
              by creating exceptional spaces through innovation, quality,
              integrity, and long-term value.
            </p>
          </article>
          <article>
            <p className="eyebrow">OUR MISSION</p>
            <h2>
              Turning ideas into
              <br />
              enduring <em>structures.</em>
            </h2>
            <p>
              To deliver thoughtfully designed, structurally sound, value-driven
              construction and property solutions through quality practices,
              efficient coordination, transparent communication, and
              customer-focused service.
            </p>
          </article>
        </div>
      </section>
      <section className="section muted">
        <div className="section-label">
          <span>OUR CORE VALUES</span>
          <span>THE PRINCIPLES BEHIND EVERY PROJECT</span>
        </div>
        <div className="values-grid">
          <article>
            <b>01</b>
            <h3>Quality</h3>
            <p>
              Appropriate materials, sound construction practices, and attention
              to detail.
            </p>
          </article>
          <article>
            <b>02</b>
            <h3>Integrity</h3>
            <p>
              Honesty, transparency, and professional responsibility in every
              interaction.
            </p>
          </article>
          <article>
            <b>03</b>
            <h3>Innovation</h3>
            <p>
              Modern design approaches and practical solutions that improve
              project outcomes.
            </p>
          </article>
          <article>
            <b>04</b>
            <h3>Commitment</h3>
            <p>
              Dedication, responsibility, and focus on each client’s
              requirements.
            </p>
          </article>
          <article>
            <b>05</b>
            <h3>Trust</h3>
            <p>
              Dependable service, clear communication, and consistent
              performance build strong relationships.
            </p>
          </article>
        </div>
      </section>
      <section className="section">
        <div className="section-label">
          <span>DESIGN PARTNERSHIP</span>
          <span>DANISH DESIGN STUDIO</span>
        </div>
        <div className="split">
          <h2>
            Design that
            <br />
            <em>breathes life.</em>
          </h2>
          <p>
            Danish Design Studio is D&D’s partnered design arm, bringing bespoke
            interior design together with modern functionality and a refined
            sensibility. Interior design can be discussed as part of your
            project enquiry.
          </p>
        </div>
      </section>
      <ContactBand />
    </main>
  );
}
