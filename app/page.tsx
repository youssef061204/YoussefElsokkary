import { existsSync } from "node:fs";
import { join } from "node:path";
import Link from "next/link";
import { ProjectVisual } from "./components/ProjectMedia";
import { TrackerField } from "./components/TrackerField";
import { HoverPreview, RevealObserver, ScrollProgress } from "./components/Interactions";
import { inReview, mergedUrl } from "./lib/open-source";
import { projects } from "./lib/projects";

const asset = (slug: string, file?: string) => !!file && /^[a-z0-9][a-z0-9.-]*$/i.test(file) && existsSync(join(process.cwd(), "public", "projects", slug, file));
const previewFor = (slug: string, video: string, layout?: string, preview?: string) => {
  if (layout === "phone") return null;
  if (preview && asset(slug, preview)) return `/projects/${slug}/${preview}`;
  if (asset(slug, "preview.mp4")) return `/projects/${slug}/preview.mp4`;
  return asset(slug, video) ? `/projects/${slug}/${video}` : null;
};

const featured = projects.find((p) => p.slug === "gameplan");

export default function Home() {
  const ticker = projects.flatMap((p) => p.metrics.slice(0, 2).map((m) => ({ name: p.name, value: m.value, label: m.label, slug: p.slug })));
  return (
    <>
      <ScrollProgress />
      <RevealObserver />
      <header className="site-header" id="top">
        <div className="wrap header-inner">
          <Link className="wordmark" href="/" aria-label="Youssef Elsokkary, home">YE<span className="wordmark__dot">.</span></Link>
          <nav aria-label="Main navigation"><a href="#work">Work</a><a href="#open-source">Open source</a><a href="#about">About</a><a href="#contact">Contact</a></nav>
          <div className="header-right">
            {featured && <Link className="live-pill" href={`/projects/${featured.slug}#project-demo`}><i aria-hidden="true" />Watch GamePlan</Link>}
            <a className="header-resume" href="/YoussefsResume.pdf" target="_blank" rel="noreferrer">Resume <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </header>
      <main>
        <section className="hero" aria-labelledby="hero-title">
          <TrackerField />
          <div className="wrap hero__inner">
            <div className="hero__top"><span className="eyebrow">Software engineer · applied machine learning</span><span className="hero__index">Toronto · 2026</span></div>
            <div className="hero__content">
              <h1 id="hero-title">Youssef<br /><em>Elsokkary</em><span className="period">.</span></h1>
              <div className="hero__aside">
                <p>I build software that takes messy real-world signals (traffic video, football tracking, ledgers, a phone camera) and turns them into something you can measure and act on.</p>
                <p className="hero__aside-small">Each project says what I measured, and where it fell short.</p>
                <a className="text-link" href="#work">See the work <span aria-hidden="true">↘</span></a>
              </div>
            </div>
            <div className="hero__bottom"><span><b className="blink" aria-hidden="true" /> <span className="hint-pointer">Move your cursor.</span><span className="hint-touch">Drag your finger.</span> You are being tracked, and forecast.</span><span>{projects.length} projects · click to send a pulse</span></div>
          </div>
        </section>

        <div className="ticker" aria-label="Measured results from the projects">
          <div className="ticker__track">
            {[0, 1].map((k) => (
              <div className="ticker__group" key={k} aria-hidden={k === 1}>
                {ticker.map((m) => (
                  <Link key={m.slug + m.label + k} href={"/projects/" + m.slug} tabIndex={k === 1 ? -1 : undefined}>
                    <strong>{m.value}</strong><span>{m.label}</span><em>{m.name}</em>
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>

        <section id="work" className="work-section" aria-labelledby="work-title">
          <div className="wrap">
            <div className="section-intro" data-reveal>
              <span className="eyebrow">01 / Projects</span>
              <h2 id="work-title">Selected <em>work.</em></h2>
              <p>Traffic signal timing, ocean search planning, live football analysis, assistive navigation, data pipelines and reconciliation. Hover a project to watch it run; open one for the method, the numbers and the limits.</p>
            </div>
            <div className="project-list">
              {projects.map((project, index) => {
                const preview = previewFor(project.slug, project.media.video, project.media.layout, project.media.preview);
                const mini = ["atlas", "adrift", "gameplan"].includes(project.slug) ? project.metrics.slice(1, 4) : [];
                return (
                  <article className={"project-row project-row--" + project.accent} key={project.slug} data-reveal>
                    <div className="project-row__copy">
                      <div className="project-row__meta"><span>{String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</span><span>{project.category}</span>{["precall", "applirt", "forge"].includes(project.slug) && <span className="new-tag">New</span>}</div>
                      <h3><Link href={"/projects/" + project.slug}>{project.name}<span aria-hidden="true">↗</span></Link></h3>
                      <p className="project-row__intro">{project.intro}</p>
                      {project.metrics.length > 0 ? <div className="project-row__stat"><strong>{project.metrics[0].value}</strong><span>{project.metrics[0].label}<small>{project.metrics[0].detail}</small></span></div> : <div className="project-row__stat project-row__stat--text"><strong>Prototype</strong><span>Task routing, result checks, and settlement records</span></div>}
                      {mini.length > 0 && <div className="project-mini-metrics">{mini.map((metric) => <div key={metric.label}><strong>{metric.value}</strong><span>{metric.label}</span></div>)}</div>}
                      <div className="project-row__actions">{project.slug === "gameplan" && <Link className="button button--dark" href="/projects/gameplan#project-demo">Watch Decision Studio <span aria-hidden="true">&#8599;</span></Link>}{project.live && project.slug !== "gameplan" && <a className="button button--dark" href={project.live} target="_blank" rel="noreferrer">Live demo <span aria-hidden="true">↗</span></a>}<Link className={"button " + (project.live ? "button--outline" : "button--dark")} href={"/projects/" + project.slug}>Read case study <span aria-hidden="true">↗</span></Link>{project.github && <a className="button button--outline" href={project.github} target="_blank" rel="noreferrer">Source code <span aria-hidden="true">↗</span></a>}</div>
                    </div>
                    <Link className="project-row__visual" href={"/projects/" + project.slug} aria-label={"View " + project.name + " case study"}>
                      <ProjectVisual project={project} priority={index === 0} />
                      {preview && <HoverPreview src={preview} label={project.name} />}
                    </Link>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="open-source" className="oss-section wrap" aria-labelledby="oss-title" data-reveal>
          <span className="eyebrow">02 / Open source</span>
          <div className="about-grid">
            <h2 id="oss-title">Faster code for <em>others.</em></h2>
            <div>
              <p>I find slow code in libraries people already use, make it faster and check that the results stay the same. I do this in tandem with an AI agent, under my supervision.</p>
              <p><a className="text-link" href={mergedUrl} target="_blank" rel="noreferrer">More than 30 pull requests merged <span aria-hidden="true">↗</span></a></p>
            </div>
          </div>
          <h3 className="oss-heading">In review now</h3>
          <ul className="oss-list">
            {inReview.map((item) => (
              <li key={item.project}>
                <a href={item.url} target="_blank" rel="noreferrer">
                  <span className="oss-list__name"><strong>{item.project}</strong><small>{item.about}</small></span>
                  <span className="oss-list__change">{item.change}</span>
                  <span className="oss-list__time"><span className="sr-only">from </span>{item.before} <span aria-hidden="true">→</span><span className="sr-only"> to </span> <strong>{item.after}</strong></span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section id="about" className="about-section wrap" aria-labelledby="about-title" data-reveal>
          <span className="eyebrow">03 / About</span>
          <div className="about-grid">
            <h2 id="about-title">How I <em>work.</em></h2>
            <div>
              <p>I care as much about the application around a model as the model. Most of the time goes into the unglamorous parts: splitting data so nothing leaks, checking a number against a second source, handling the job that fails halfway, and writing down what didn&apos;t work.</p>
              <p>I work mostly in Python and TypeScript, across web apps, data pipelines and machine learning. Every project page lists what I built, how I tested it, and where the results stop.</p>
              <a className="text-link" href="/YoussefsResume.pdf" target="_blank" rel="noreferrer">View resume <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </section>

        <section id="contact" className="contact-section"><div className="wrap contact-grid" data-reveal><div><span className="eyebrow">04 / Contact</span><h2>Get in <em>touch.</em></h2></div><div><p>I&apos;m looking for software engineering and applied machine learning internships.</p><a className="contact-email" href="mailto:joe.sokkary@gmail.com">joe.sokkary@gmail.com <span aria-hidden="true">↗</span></a><div className="contact-links"><a href="https://github.com/youssef061204" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://www.linkedin.com/in/youssef-elsokkary-2135422aa/" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="/YoussefsResume.pdf" target="_blank" rel="noreferrer">Resume ↗</a></div></div></div></section>
      </main>
      <footer className="site-footer wrap"><span>© {new Date().getFullYear()} Youssef Elsokkary</span><a href="#top">Back to top ↑</a></footer>
    </>
  );
}
