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
        sub="Built with vision. Delivered with care."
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
      <section className="section muted">
        <div className="section-label">
          <span>WHAT GUIDES US</span>
          <span>HOW WE WORK</span>
        </div>
        <div className="values-grid">
          <article>
            <b>01</b>
            <h3>Listen closely</h3>
            <p>
              Understand the people, place and practical needs behind each
              brief.
            </p>
          </article>
          <article>
            <b>02</b>
            <h3>Plan with clarity</h3>
            <p>
              Make decisions together and keep the next steps easy to
              understand.
            </p>
          </article>
          <article>
            <b>03</b>
            <h3>Build with care</h3>
            <p>
              Coordinate the work on site with attention to structure, materials
              and finish.
            </p>
          </article>
          <article>
            <b>04</b>
            <h3>Stay connected</h3>
            <p>
              Keep communication personal through delivery and property care.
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
