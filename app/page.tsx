import InquiryForm from "./inquiry-form";

const projects = [
  {
    number: "01",
    title: "Fajitas y Salsas",
    category: "Restaurant redesign concept",
    description:
      "A warm, mobile-first restaurant site designed to turn appetite into action with vivid food photography, clear calls to action, and an easy-to-find menu.",
    href: "https://demofajitas.netlify.app/",
    image: "/fajitas-home.jpg",
    alt: "Fajitas y Salsas mobile website landing page",
    tags: ["Strategy", "Design", "Development"],
  },
  {
    number: "02",
    title: "Alluring Images",
    category: "Salon redesign concept",
    description:
      "A botanical, editorial redesign that brings a long-standing Oxford salon online with warmth, clarity, and a polished mobile experience.",
    href: "https://alluringimagesdemo.netlify.app/",
    image: "/alluring-images-home.jpg",
    alt: "Alluring Images mobile website landing page",
    tags: ["Redesign", "Mobile-first", "Development"],
  },
  {
    number: "03",
    title: "Matt McGinley Training",
    category: "Personal training",
    description:
      "A direct, high-contrast coaching website that builds credibility, explains the offer, and gives prospective clients a clear path to get started.",
    href: "https://mattmcginleytraining.netlify.app/",
    image: "/training-home.jpg",
    alt: "Matt McGinley Training mobile website landing page",
    tags: ["Brand direction", "UX", "Development"],
  },
  {
    number: "04",
    title: "The Satoshi Chronicles",
    category: "Bitcoin publication",
    description:
      "An accessible editorial platform that makes Bitcoin easier to understand through clear navigation, practical guides, and a focused visual identity.",
    href: "https://thesatoshichronicles.netlify.app/",
    image: "/satoshi-home.jpg",
    alt: "The Satoshi Chronicles mobile website landing page",
    tags: ["Editorial", "Responsive", "Development"],
  },
];

export default function Home() {
  return (
    <main>
      <section className="hero" id="top">
        <nav className="nav shell" aria-label="Main navigation">
          <a className="brand" href="#top" aria-label="McGinley Web Design home">
            <span className="brand-mark" aria-hidden="true">MW</span>
            <span>McGinley Web Design</span>
          </a>
          <div className="nav-links">
            <a href="#work">Work</a>
            <a href="#services">Services</a>
            <a href="#about">About</a>
          </div>
          <a className="nav-cta" href="#contact">Start a project</a>
        </nav>

        <div className="hero-grid shell">
          <div className="hero-copy">
            <span className="hero-monogram" aria-hidden="true">MW</span>
            <p className="eyebrow">Web design for local businesses</p>
            <h1>Websites that make local businesses impossible to overlook.</h1>
            <p className="hero-intro">
              I&apos;m Matt McGinley, a Pennsylvania web designer creating distinct,
              mobile-first websites for businesses ready to stand out.
            </p>
            <a className="button primary" href="#work">See my work <span aria-hidden="true">→</span></a>
            <p className="location-line"><span aria-hidden="true" /> Based near Oxford, Pennsylvania · Serving Chester County and beyond</p>
          </div>

          <div className="hero-portrait">
            <div className="portrait-offset" aria-hidden="true" />
            <div className="portrait-frame">
              <img src="/matt-mcginley.jpg" alt="Matt McGinley, web designer" />
            </div>
          </div>
        </div>

        <a className="selected-work-link shell" href="#work">
          <span>Selected work</span><i aria-hidden="true" />
        </a>
      </section>

      <section className="work-section shell" id="work">
        <header className="section-heading">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2>Different businesses.<br />Distinct digital identities.</h2>
          </div>
          <p>
            Each project begins with the same question: what makes this business
            worth choosing? The design grows from that answer.
          </p>
        </header>

        <div className="project-list">
          {projects.map((project) => (
            <article className="project-card" key={project.title}>
              <div className="project-copy">
                <div className="project-meta">
                  <span>{project.number}</span>
                  <span>{project.category}</span>
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tag-list">
                  {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                </div>
                <a href={project.href} target="_blank" rel="noreferrer">
                  Visit live website <span aria-hidden="true">↗</span>
                </a>
              </div>
              <a className="project-visual" href={project.href} target="_blank" rel="noreferrer" aria-label={`Visit ${project.title} website`}>
                <span className="device-top" aria-hidden="true" />
                <img src={project.image} alt={project.alt} />
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="services-section" id="services">
        <div className="shell">
          <header className="section-heading services-heading">
            <div>
              <p className="eyebrow">What I do</p>
              <h2>Your business isn&apos;t generic. Your website shouldn&apos;t be either.</h2>
            </div>
            <p>Focused services for local businesses that want to look established, current, and worth choosing.</p>
          </header>
          <div className="services-grid">
            <article>
              <span>01</span>
              <h3>New websites</h3>
              <p>A complete digital home built around your goals, your customers, and what makes your business different.</p>
              <ul><li>Custom visual direction</li><li>Mobile-first development</li><li>Launch support</li></ul>
            </article>
            <article>
              <span>02</span>
              <h3>Website redesigns</h3>
              <p>A strategic refresh for a website that feels dated, reads poorly on phones, or no longer represents your business.</p>
              <ul><li>Content restructuring</li><li>Modern responsive design</li><li>Speed and clarity</li></ul>
            </article>
            <article>
              <span>03</span>
              <h3>Ongoing care</h3>
              <p>Flexible support after launch, so your hours, photos, services, and important details stay current.</p>
              <ul><li>Content updates</li><li>Seasonal changes</li><li>Reliable support</li></ul>
            </article>
          </div>
          <p className="pricing-note">Every business has different needs. I offer flexible project scopes and straightforward custom quotes.</p>
        </div>
      </section>

      <section className="about-section shell" id="about">
        <div className="about-copy">
          <p className="eyebrow">About me</p>
          <h2>I notice when a great business is being undersold online.</h2>
          <p className="about-lead">I started McGinley Web Design after seeing how many excellent local businesses were represented by websites that felt outdated—or had no website at all.</p>
          <p>My goal is simple: understand what makes a business worth choosing, then build a site that communicates it clearly and memorably. I combine thoughtful design with real, working development, so the finished product doesn&apos;t just live in a mockup.</p>
          <a href="#contact">Let&apos;s build something distinct <span aria-hidden="true">→</span></a>
        </div>
      </section>

      <section className="process-section">
        <div className="shell">
          <header className="section-heading process-heading">
            <div>
              <p className="eyebrow">The process</p>
              <h2>Simple, collaborative, and built around you.</h2>
            </div>
            <p>No confusing handoffs. You work directly with me from the first conversation through launch.</p>
          </header>
          <ol className="process-list">
            <li><span>01</span><h3>Discover</h3><p>We talk about the business, the audience, and what the website needs to accomplish.</p></li>
            <li><span>02</span><h3>Design</h3><p>I create a distinctive visual direction and refine it with your feedback.</p></li>
            <li><span>03</span><h3>Build</h3><p>I turn the chosen direction into a responsive, polished, fully functional site.</p></li>
            <li><span>04</span><h3>Launch</h3><p>We make the final checks, publish the site, and keep support available as you grow.</p></li>
          </ol>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-monogram" aria-hidden="true">MW</div>
        <div className="shell contact-inner">
          <div className="contact-copy">
            <p className="eyebrow">Have a project in mind?</p>
            <h2>Let&apos;s make your business impossible to overlook.</h2>
            <p>Tell me a little about your business and what you&apos;d like your website to do better.</p>
            <div className="direct-contact">
              <a href="mailto:matthewmcginley@live.com">matthewmcginley@live.com</a>
              <a href="tel:+14846432219">484-643-2219</a>
            </div>
          </div>
          <InquiryForm />
        </div>
      </section>

      <footer>
        <div className="shell footer-inner">
          <a className="brand" href="#top"><span className="brand-mark" aria-hidden="true">MW</span><span>McGinley Web Design</span></a>
          <p>Distinct, mobile-first websites for local businesses.</p>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </main>
  );
}
