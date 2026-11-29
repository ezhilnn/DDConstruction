import { PageIntro } from "@/components/SiteChrome";
import ContactForm from "@/components/ContactForm";
import { site, waLink, mailLink } from "@/data/site";
export const metadata = {
  title: "Contact",
  description:
    "Contact D&D Construction to discuss a construction, design or property management project.",
};
export default function Contact() {
  return (
    <main id="main">
      <PageIntro
        eyebrow="CONTACT D&D"
        title={
          <>
            Let’s start
            <br />
            with a <em>conversation.</em>
          </>
        }
        sub="Tell us a little about the project you have in mind. We’ll take it from there."
      />
      <section className="contact-page">
        <div className="contact-info">
          <p className="eyebrow">GET IN TOUCH</p>
          <h2>
            We’d be glad
            <br />
            to <em>hear from you.</em>
          </h2>
          <a href={`tel:${site.phone}`}>
            <small>CALL</small>
            {site.phoneDisplay}
          </a>
          <a href={`mailto:${site.email}`}>
            <small>EMAIL</small>
            {site.email}
          </a>
          <a
            href={waLink(
              "Hello D&D Construction, I would like to discuss a project.",
            )}
            target="_blank"
            rel="noreferrer"
          >
            <small>WHATSAPP</small>Message our team ↗
          </a>
          <div className="hours">
            <small>WORKING HOURS</small>
            <p>
              Monday – Saturday · 9:00 AM – 7:00 PM
              <br />
              Sunday · Exclusive appointments
            </p>
          </div>
          <div className="areas">
            <small>SERVICE AREAS</small>
            <p>{site.areas.join(" · ")}</p>
          </div>
        </div>
        <ContactForm />
      </section>
      <section className="contact-service">
        <p className="eyebrow">WORKING ACROSS TAMIL NADU</p>
        <h2>
          Local knowledge.
          <br />
          <em>Personal service.</em>
        </h2>
        <p>{site.areas.join(" · ")}</p>
      </section>
    </main>
  );
}
