import Image from "next/image";
import { ArrowUpIcon, ArrowUpRightIcon, MinusIcon, PlusIcon } from "@phosphor-icons/react/ssr";
import { InquiryForm } from "../components/inquiry-form";
import { MobileNavigation } from "../components/mobile-navigation";
import { ScrollReveals } from "../components/scroll-reveals";
import { WorkVideo } from "../components/work-video";
import { Button } from "@/components/ui/button";
import { WarpGradient } from "@/components/ui/warp-gradient";

const navigation = [
  { label: "Experiences", href: "#experiences" },
  { label: "Work", href: "#work" },
  { label: "How we work", href: "#approach" },
];

const examples = [
  {
    title: "Draw on a car",
    format: "3D projection mapping",
    description: "A guest draws on a touchscreen and sees their design projected onto the body of a car.",
  },
  {
    title: "Explore together",
    format: "Multi-user touch displays",
    description: "Several guests use a large digital wall at once, each choosing what to explore.",
  },
  {
    title: "Reveal a hidden layer",
    format: "Augmented reality",
    description: "A guest points a tablet at a physical display to reveal digital content layered over it.",
  },
];

const formats = [
  { title: "Touch", description: "Let guests browse product details at their own pace on an interactive display." },
  { title: "Projection", description: "Use a physical surface like a product or a room as the canvas for a reveal." },
  { title: "Augmented reality", description: "Guide guests to hidden details by overlaying digital content on a physical display." },
];

const planningQuestions = [
  {
    question: "What should I include in the brief?",
    answer: "Share the event type, product, location and date if known. A floor plan or stand dimensions can help put the idea in context.",
  },
  {
    question: "What if I haven’t chosen a format?",
    answer: "Describe the action you want guests to take, whether that’s trying a feature, discovering a detail or joining a reveal.",
  },
  {
    question: "Can I enquire before the date is set?",
    answer: "Yes. Leave the date blank and share the city or venue if you know it.",
  },
];

function Wordmark() {
  return <span className="wordmark" aria-hidden="true"><span>X</span>PHERE</span>;
}

function DiscussLink({ header = false }: { header?: boolean }) {
  return (
    <Button
      render={<a href="#inquiry" />}
      size={null}
      className={header ? "button button-primary header-action" : "button button-primary"}
    >
      Discuss your event <ArrowUpRightIcon aria-hidden="true" className="interface-icon button-icon" />
    </Button>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header" id="top">
        <div className="header-inner">
          <a className="brand" href="#top" aria-label="Xphere home"><Wordmark /></a>
          <nav className="desktop-navigation" aria-label="Main navigation">
            {navigation.map(({ label, href }) => <a key={href} href={href}>{label}</a>)}
          </nav>
          <DiscussLink header />
          <MobileNavigation links={navigation} />
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        <section className="hero" aria-labelledby="hero-title">
          <WarpGradient
            className="hero-warp"
            preset="dusk"
            pattern="bands"
            colors={["var(--background)", "#2a1843", "#583779", "#352654", "var(--background)"]}
            density={0.42}
            turbulence={0.22}
            scale={0.57}
            rotation={-34}
            speed={0.38}
          />
          <div className="frame hero-inner">
            <div className="hero-copy">
              <h1 id="hero-title">Interactive installations for exhibitions and product launches</h1>
              <p>Xphere helps guests explore your product through touchscreens, interactive projections and augmented reality at events across the UAE.</p>
              <DiscussLink />
            </div>
          </div>
        </section>

        <div className="experience-band" id="experiences" tabIndex={-1}>
          <div className="frame">
            <div className="section-heading experience-intro" data-scroll-reveal>
              <h2>Give visitors something to do.</h2>
              <p>Build the experience around what you want people to discover about your product.</p>
            </div>
            <figure className="experience-image experience-feature" data-scroll-reveal>
              <Image
                src="/images/car-projection.webp"
                alt="Concept illustration of a visitor using a touchscreen to project a pattern onto a car"
                fill
                sizes="(max-width: 1584px) 90vw, 1408px"
              />
              <figcaption>Concept illustration</figcaption>
            </figure>
            <div className="experience-grid">
              <section className="experience" aria-labelledby="exhibitions-title" data-scroll-reveal>
                <figure className="experience-image">
                  <Image src="/images/exhibition-wall.webp" alt="Concept illustration of a visitor reaching toward an interactive exhibition wall" fill sizes="(max-width: 760px) 100vw, 46vw" />
                  <figcaption>Concept illustration</figcaption>
                </figure>
                <h3 id="exhibitions-title">Exhibition stands</h3>
                <p>Invite people to stop, try something and explore a product feature they might otherwise miss.</p>
              </section>
              <section className="experience" aria-labelledby="launches-title" data-scroll-reveal>
                <figure className="experience-image">
                  <Image src="/images/product-reveal.webp" alt="Concept illustration of a product reveal with red projections in an event space" fill sizes="(max-width: 760px) 100vw, 46vw" />
                  <figcaption>Concept illustration</figcaption>
                </figure>
                <h3 id="launches-title">Product launches</h3>
                <p>Use projection for the first reveal, then give guests a way to explore the product after the presentation.</p>
              </section>
            </div>
          </div>
        </div>

        <section className="work-section section-pad" id="work" aria-labelledby="work-title" tabIndex={-1}>
          <div className="frame" data-scroll-reveal>
            <div className="section-heading">
              <h2 id="work-title">See the interaction.</h2>
              <a className="text-link" href="https://www.xphere.ae/">View Xphere’s portfolio <ArrowUpRightIcon aria-hidden="true" className="interface-icon" /></a>
            </div>
            <div className="work-content">
              <ul className="work-list">
                {examples.map(({ title, format, description }) => (
                  <li key={title}><h3>{title}</h3><p>{description}</p><span>{format}</span></li>
                ))}
              </ul>
              <WorkVideo />
            </div>
          </div>
        </section>

        <section className="formats-section section-pad" aria-labelledby="formats-title">
          <div className="frame formats-layout" data-scroll-reveal>
            <h2 id="formats-title">Choose how guests take part.</h2>
            <dl className="formats-list">
              {formats.map(({ title, description }) => (
                <div key={title}><dt>{title}</dt><dd>{description}</dd></div>
              ))}
            </dl>
          </div>
        </section>

        <section className="approach-section section-pad" id="approach" aria-labelledby="approach-title" tabIndex={-1}>
          <div className="frame approach-layout" data-scroll-reveal>
            <h2 id="approach-title">Start with the event.</h2>
            <div>
              <p className="approach-lead">Tell Xphere what you’re launching, where it’s happening and what you want guests to do.</p>
              <p>For agencies and brand teams, the first conversation is a chance to discuss the right interaction for the space and where Xphere can fit into the project.</p>
            </div>
          </div>
        </section>

        <section className="planning-section section-pad" aria-labelledby="planning-title">
          <div className="frame planning-layout" data-scroll-reveal>
            <h2 id="planning-title">Before we talk.</h2>
            <div className="planning-list">
              {planningQuestions.map(({ question, answer }) => (
                <details key={question}>
                  <summary>
                    {question}
                    <PlusIcon aria-hidden="true" className="interface-icon planning-expand" />
                    <MinusIcon aria-hidden="true" className="interface-icon planning-collapse" />
                  </summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="inquiry-section section-pad" id="inquiry" aria-labelledby="inquiry-title" tabIndex={-1}>
          <div className="frame contact-layout" data-scroll-reveal>
            <div>
              <h2 id="inquiry-title">Discuss your event.</h2>
              <p>Share what you’re planning with Xphere.</p>
              <a className="text-link" href="mailto:hello@xphere.ae">hello@xphere.ae <ArrowUpRightIcon aria-hidden="true" className="interface-icon" /></a>
            </div>
            <InquiryForm />
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="frame footer-inner">
          <a className="brand" href="#top" aria-label="Xphere, back to top"><Wordmark /></a>
          <span>Dubai, United Arab Emirates</span>
          <a href="#top">Back to top <ArrowUpIcon aria-hidden="true" className="interface-icon" /></a>
        </div>
      </footer>
      <ScrollReveals />
    </>
  );
}
