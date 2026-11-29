import { PageIntro } from "@/components/SiteChrome";
export const metadata = { title: "Terms of use" };
export default function Terms() {
  return (
    <main id="main">
      <PageIntro
        eyebrow="TERMS OF USE"
        title={
          <>
            Using this
            <br />
            <em>website.</em>
          </>
        }
        sub="Information about this frontend website."
      />
      <section className="section legal-copy">
        <h2>Website content</h2>
        <p>
          Project images and descriptions are presented as portfolio
          information. Contact D&D Construction to discuss the scope, current
          status and suitability of any service for your project.
        </p>
        <h2>Enquiry links</h2>
        <p>
          Email and WhatsApp links open an external application with draft
          message text. You choose whether to edit and send that message.
        </p>
        <h2>Contact</h2>
        <p>
          Questions about this website can be sent to info@dndconstruction.com.
        </p>
      </section>
    </main>
  );
}
