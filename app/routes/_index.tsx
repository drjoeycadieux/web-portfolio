import type { MetaFunction } from "@remix-run/node";

export const meta: MetaFunction = () => [
  { title: "Joey Cadieux — Web developer & maker" },
  {
    name: "description",
    content: "Joey Cadieux is a Montreal-based web developer building thoughtful digital experiences, useful tools, and weather-inspired software.",
  },
];

const projects = [
  {
    number: "01",
    name: "Graphical Weather Forecast",
    description: "A visual forecast experience that turns weather data into something clear, useful, and a little more human.",
    stack: ["TypeScript", "Weather", "Visualization"],
    href: "https://github.com/drjoeycadieux/graphicalweatherforecast",
    tone: "sky",
    mark: "↗",
  },
  {
    number: "02",
    name: "Montreal Explorer",
    description: "A digital guide to discovering Montreal, pairing a polished web experience with a dedicated API.",
    stack: ["TypeScript", "Web app", "API"],
    href: "https://github.com/drjoeycadieux/montrealExplorer",
    tone: "citrus",
    mark: "⌖",
  },
  {
    number: "03",
    name: "AskNova",
    description: "An AI-powered answers experience, designed to make asking, exploring, and learning feel effortless.",
    stack: ["TypeScript", "AI", "Product"],
    href: "https://github.com/drjoeycadieux/NovaAnswers",
    tone: "lilac",
    mark: "✳",
  },
  {
    number: "04",
    name: "Astryx",
    description: "An open-source design system built to be customizable, consistent, and ready for the next idea.",
    stack: ["TypeScript", "Design systems", "Open source"],
    href: "https://github.com/drjoeycadieux/astryx",
    tone: "peach",
    mark: "✳",
  },
];

const toolkit = ["TypeScript", "JavaScript", "React", "HTML & CSS", "Python", "UI engineering"];

export default function Index() {
  return (
    <main>
      <header className="site-header shell">
        <a className="wordmark" href="#home" aria-label="Joey Cadieux home">
          <span className="wordmark-icon">j<span>.</span></span>
          <span>Joey Cadieux</span>
        </a>
        <nav className="nav-links" aria-label="Main navigation">
          <a href="#work">Selected work</a>
          <a href="#about">About</a>
          <a className="nav-contact" href="#contact">Let’s talk <span aria-hidden="true">↗</span></a>
        </nav>
      </header>

      <section className="hero shell" id="home">
        <div className="hero-copy">
          <div className="availability"><span className="availability-dot" /> Independent developer <span className="availability-divider">·</span> Montreal, QC</div>
          <h1>Ideas into<br /><span className="headline-accent">interfaces.</span></h1>
          <p className="hero-description">Hey, I’m Joey — a web developer who loves making useful things feel a little more intuitive, thoughtful, and alive.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">Explore my work <span aria-hidden="true">↓</span></a>
            <a className="text-link" href="https://github.com/drjoeycadieux" target="_blank" rel="noreferrer">More on GitHub <span aria-hidden="true">↗</span></a>
          </div>
          <div className="hero-note"><span className="note-line" /> Currently making the web a little more useful.</div>
        </div>

        <div className="hero-art" aria-label="A creative developer desk illustration">
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="art-sun" />
          <div className="art-window">
            <div className="window-bar"><span /><span /><span /><i>making-things.ts</i></div>
            <div className="code-lines" aria-hidden="true">
              <div><b>01</b><span className="code-purple">const</span> <span className="code-yellow">goodIdea</span> = () =&gt; {'{'}</div>
              <div><b>02</b>&nbsp;&nbsp;<span className="code-purple">return</span> <span className="code-green">"make it matter"</span>;</div>
              <div><b>03</b>{'}'}</div>
              <div className="code-gap"><b>04</b></div>
              <div><b>05</b><span className="code-blue">goodIdea</span>(); <span className="code-comment">// then iterate</span></div>
            </div>
            <div className="cursor" />
          </div>
          <div className="floating-card card-top"><span className="card-sparkle">✳</span><span>Curiosity<br />in progress</span></div>
          <div className="floating-card card-bottom"><span className="mini-avatar"><img src="https://avatars.githubusercontent.com/u/58401407?v=4" alt="" /></span><span>Built with<br /><strong>intention.</strong></span></div>
          <span className="art-caption">A LITTLE CODE. A LOT OF CARE.</span>
        </div>
        <a className="scroll-cue" href="#work"><span className="scroll-cue-line" /> SCROLL TO EXPLORE</a>
      </section>

      <section className="work-section section-shell" id="work">
        <div className="section-heading">
          <div><p className="eyebrow"><span>01</span> / THE WORK</p><h2>Some things I’ve<br />put into the world<span className="headline-accent">.</span></h2></div>
          <p className="section-intro">A few experiments and projects, each one an excuse to learn something new and make something worth using.</p>
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <a className={`project-card ${project.tone}`} href={project.href} key={project.name} target="_blank" rel="noreferrer">
              <div className="project-topline"><span>{project.number} <i>/ 04</i></span><span className="project-arrow" aria-hidden="true">↗</span></div>
              <div className="project-visual"><span className="project-symbol" aria-hidden="true">{project.mark}</span><span className="visual-caption">SELECTED PROJECT</span></div>
              <div className="project-info"><h3>{project.name}</h3><p>{project.description}</p><div className="tag-list">{project.stack.map((item) => <span className="tag" key={item}>{item}</span>)}</div></div>
            </a>
          ))}
        </div>
        <a className="all-projects" href="https://github.com/drjoeycadieux?tab=repositories" target="_blank" rel="noreferrer">There’s more where that came from <span aria-hidden="true">↗</span></a>
      </section>

      <section className="about-section section-shell" id="about">
        <div className="about-label"><p className="eyebrow"><span>02</span> / A LITTLE ABOUT ME</p><div className="about-stamp"><span>GOOD<br />THINGS<br />TAKE<br /><i>curiosity</i></span><b>✳</b></div></div>
        <div className="about-content"><h2>Developer by trade.<br /><span className="muted-heading">Curious by default.</span></h2><p>I’m Joey, a Montreal-based developer drawn to the sweet spot between thoughtful design and solid engineering. I build across the stack—from expressive frontends to the APIs and tools behind them.</p><p>My GitHub is a mix of web apps, weather projects, experiments, and open-source work. The common thread? Making technology feel more approachable and useful.</p><div className="toolkit"><span className="toolkit-label">THINGS I LIKE TO WORK WITH</span><div className="tag-list">{toolkit.map((item) => <span className="tag" key={item}>{item}</span>)}</div></div></div>
      </section>

      <section className="contact-section section-shell" id="contact">
        <div className="contact-kicker"><span className="availability-dot" /> OPEN TO GOOD CONVERSATIONS</div>
        <div className="contact-content"><p className="eyebrow"><span>03</span> / WHAT’S NEXT?</p><h2>Have a good one<br />in mind<span className="headline-accent">?</span></h2><p>Have a project, a question, or just want to talk about the web? I’d love to hear what you’re thinking.</p><a className="button button-light" href="https://github.com/drjoeycadieux" target="_blank" rel="noreferrer">Find me on GitHub <span aria-hidden="true">↗</span></a></div>
        <div className="contact-decoration" aria-hidden="true">✳</div>
      </section>

      <footer className="site-footer shell"><a className="wordmark" href="#home"><span className="wordmark-icon">j<span>.</span></span><span>Joey Cadieux</span></a><p>Designed with curiosity. Built with care.</p><div className="footer-links"><a href="https://github.com/drjoeycadieux" target="_blank" rel="noreferrer">GitHub ↗</a><a href="#home">Back to top ↑</a></div><span className="copyright">© {new Date().getFullYear()} J.C.</span></footer>
    </main>
  );
}
