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

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true">{diagonal ? "↗" : "→"}</span>;
}

function Brand() {
  return <a className="brand" href="#top" aria-label="McGinley Web Design home"><span className="brand-mark" aria-hidden="true">m<span>.</span></span><span className="brand-name">McGinley<span>Web Design</span></span></a>;
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header" id="top">
        <nav className="nav shell" aria-label="Main navigation">
          <Brand />
          <div className="nav-links"><a href="#work">Work</a><a href="#services">Services</a><a href="#about">About</a></div>
          <a className="nav-cta" href="#contact">Let&apos;s talk <Arrow diagonal /></a>
        </nav>
      </header>
      <main id="main">
        <section className="hero shell" aria-labelledby="hero-title">
          <div className="hero-kicker"><p className="eyebrow">Independent web design & development</p><p className="hero-location">Oxford, PA · Working everywhere</p></div>
          <h1 id="hero-title">Your business.<br /><span>Better online.</span><span className="hero-period" aria-hidden="true">*</span></h1>
          <div className="hero-bottom">
            <div className="hero-copy">
              <p>Great at what you do?<br />Let&apos;s build a website that shows it.</p>
              <p className="hero-intro">I&apos;m Matt. I design and build distinctive, easy-to-use websites that help businesses make a great first impression—and make the next step obvious.</p>
              <div className="hero-actions"><a className="button primary" href="#contact">Start a project <Arrow diagonal /></a><a className="text-link" href="#work">Explore the work <span aria-hidden="true">↓</span></a></div>
            </div>
            <a className="hero-showcase" href="#work" aria-label="Explore selected website designs">
              <div className="showcase-images" aria-hidden="true">
                <img className="showcase-one" src="/fajitas-home.jpg" alt="" width="1320" height="2221" />
                <img className="showcase-two" src="/training-home.jpg" alt="" width="1320" height="2174" />
                <img className="showcase-three" src="/alluring-images-home.jpg" alt="" width="1320" height="2463" />
              </div>
              <div className="showcase-caption"><span>A few different businesses. A few different possibilities.</span><Arrow diagonal /></div>
            </a>
          </div>
          <div className="hero-footnote"><span>Thoughtfully designed.</span><span>Built to work.</span><span>Made for your business.</span></div>
        </section>

        <section className="work-section" id="work">
          <div className="shell">
            <header className="section-heading"><div><p className="eyebrow">01 / Selected work</p><h2>Good design.<br /><span>Real websites.</span></h2></div><p>From the neighborhood restaurant to the next big idea. A look at what we could build together.</p></header>
            <div className="project-grid">
              {projects.map((project, index) => (
                <article className={`project-card project-${index + 1}`} key={project.title}>
                  <a className="project-visual" href={project.href} target="_blank" rel="noreferrer" aria-label={`Visit ${project.title} website (opens in a new tab)`}>
                    <span className="project-number" aria-hidden="true">{project.number}</span>
                    <div className="project-screen"><img src={project.image} alt={project.alt} loading="lazy" width="1320" height={index === 0 ? 2221 : index === 1 ? 2463 : index === 2 ? 2174 : 1767} /></div>
                    <span className="visit-project">Explore website <Arrow diagonal /></span>
                  </a>
                  <div className="project-copy"><p className="project-category">{project.category}</p><h3><a href={project.href} target="_blank" rel="noreferrer">{project.title} <Arrow diagonal /></a></h3><p>{project.description}</p></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="services-section shell" id="services">
          <header className="section-heading"><div><p className="eyebrow">02 / What I can do for you</p><h2>A better website.<br />From start to finish.</h2></div><p>One person to work with. A clear plan. All the attention your business deserves.</p></header>
          <div className="services-list">
            <article><span className="service-number">01</span><h3>Build something new.</h3><div><p>A custom website that feels like your business and helps people find what they need.</p><p className="service-details">Custom design / Mobile-friendly build / Launch support</p></div></article>
            <article><span className="service-number">02</span><h3>Make it feel current.</h3><div><p>Give an outdated site a fresh direction, clearer content, and a better experience on every screen.</p><p className="service-details">Website redesign / Content structure / Speed & clarity</p></div></article>
            <article><span className="service-number">03</span><h3>Keep it looking good.</h3><div><p>Your business changes. Get help keeping your photos, services, hours, and website up to date.</p><p className="service-details">Content updates / Seasonal changes / Ongoing care</p></div></article>
          </div>
          <p className="pricing-note">A scope that fits your business. A straightforward, custom quote.</p>
        </section>

        <section className="about-section" id="about"><div className="shell about-grid">
          <div className="about-portrait"><img src="/matt-mcginley.jpg" alt="Matt McGinley, independent web designer in Oxford, Pennsylvania" width="1194" height="1431" loading="lazy" /><div className="portrait-caption"><span>Matt McGinley</span><span>Designer & developer</span></div></div>
          <div className="about-copy"><p className="eyebrow">03 / The person behind the pixels</p><h2>Hey, I&apos;m Matt.<br />Let&apos;s make<br /><span>you stand out.</span></h2><p>I started McGinley Web Design because great local businesses deserve websites that do them justice.</p><p>I work directly with you to understand what makes your business worth choosing, then bring it to life online. Thoughtful design, real development, and a website you&apos;re proud to send people to.</p><a className="text-link" href="#contact">Tell me about your business <Arrow diagonal /></a><p className="about-location">Based near Oxford, Pennsylvania.<br />Serving Chester County and beyond.</p></div>
        </div></section>

        <section className="process-section shell">
          <header className="section-heading"><div><p className="eyebrow">04 / How it happens</p><h2>Big on the details.<br />Easy on you.</h2></div><p>From the first conversation to the final launch, you work directly with me.</p></header>
          <ol className="process-list">
            <li><span>01 / Discover</span><h3>We talk.</h3><p>Your business, your customers, and what you need your website to do.</p></li>
            <li><span>02 / Design</span><h3>You see it.</h3><p>A distinctive direction, shaped and refined with your feedback.</p></li>
            <li><span>03 / Build</span><h3>I build it.</h3><p>The design becomes a real, responsive website, ready for your customers.</p></li>
            <li><span>04 / Launch</span><h3>We go live.</h3><p>Final checks, launch support, and help available as your business grows.</p></li>
          </ol>
        </section>

        <section className="contact-section" id="contact"><div className="shell">
          <p className="eyebrow">05 / Your next chapter starts here</p><h2>Let&apos;s make<br /><span>something great.</span></h2>
          <div className="contact-grid"><div className="contact-copy"><p>Need a new website?<br />Ready for a better one?</p><p>Tell me what you have in mind. We&apos;ll figure out the right next step together.</p><div className="direct-contact"><a href="mailto:matthewmcginley@live.com">matthewmcginley@live.com <Arrow diagonal /></a><a href="tel:+14846432219">484-643-2219 <Arrow diagonal /></a></div></div><InquiryForm /></div>
        </div></section>
      </main>
      <footer className="shell"><div className="footer-top"><Brand /><p>Good businesses deserve good websites.</p><a className="text-link" href="#top">Back to top <span aria-hidden="true">↑</span></a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} McGinley Web Design</span><span>Oxford, Pennsylvania & beyond</span></div></footer>
    </>
  );
}
