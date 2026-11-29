import { PageIntro } from "@/components/SiteChrome";
export const metadata = { title: "Privacy" };
export default function Privacy() {
  return (
    <main id="main">
      <PageIntro
        eyebrow="PRIVACY"
        title={
          <>
            Your information,
            <br />
            <em>handled with care.</em>
          </>
        }
        sub="A simple note on this frontend website."
      />
      <section className="section legal-copy">
        <h2>Enquiries</h2>
        <p>
          This frontend does not submit enquiry form data to a server. Email and
          WhatsApp links open the visitor’s chosen application with a prepared
          message. The visitor reviews and sends it themselves.
        </p>
        <h2>Website analytics</h2>
        <p>
          No analytics or advertising scripts are configured in this frontend.
        </p>
        <h2>Contact</h2>
        <p>
          For privacy questions, contact D&D Construction at
          info@dndconstruction.com.
        </p>
      </section>
    </main>
  );
}
