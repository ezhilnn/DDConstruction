import { processSteps } from "@/data/site";
import { PageIntro, ContactBand } from "@/components/SiteChrome";
export const metadata = {
  title: "Our Process",
  description:
    "Seven clear stages to guide your D&D construction project from first conversation to handover.",
};
export default function Process() {
  return (
    <main id="main">
      <PageIntro
        eyebrow="OUR PROCESS"
        title={
          <>
            A clear way
            <br />
            to <em>build.</em>
          </>
        }
        sub="A good project moves forward one considered step at a time. Here’s how we guide the journey."
      />
      <section className="section process-list">
        <div className="section-label">
          <span>THE CONSTRUCTION JOURNEY</span>
          <span>SEVEN STAGES</span>
        </div>
        {processSteps.map(([n, title, desc, outcome]) => (
          <article className="process-step" key={n}>
            <span className="step-no">{n}</span>
            <div>
              <h2>{title}</h2>
              <p>{desc}</p>
              <small>WHAT TO EXPECT</small>
              <p>{outcome}</p>
            </div>
            <span className="step-mark">↘</span>
          </article>
        ))}
      </section>
      <ContactBand />
    </main>
  );
}
