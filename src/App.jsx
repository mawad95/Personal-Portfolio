import Background, { useReveal } from "./Background.jsx";
import Typer from "./Typer.jsx";
import { SKILLS, JOBS, CERTS } from "./data.js";

export default function App() {
  useReveal();

  return (
    <>
      <Background />
      <nav>
        <div className="wrap">
          <a className="logo" href="#top">Mohamed<span className="grad">.</span>Awad</a>
          <div className="links">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#experience">Experience</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </nav>

      <header id="top" className="wrap hero">
        <div>
          <div className="eyebrow">Hello world, I am</div>
          <h1><span className="grad">Mohamed Awad</span></h1>
          <Typer />
          <p>
            Technical, application and customer support professional based in Dubai with 5+ years of
            customer-facing experience across SaaS, telecom, healthcare and finance. I own escalations
            end to end, document defects clearly for engineering and turn root-cause analysis into better processes.
          </p>
          <a className="btn p" href="#contact">Get in touch</a>
          <a className="btn" href="#experience">See my experience</a>
        </div>
        <img className="avatar" src={`${import.meta.env.BASE_URL}photo.jpg`} alt="Mohamed Awad" />
      </header>

      <main className="wrap">
        <section id="about">
          <h2>About Me</h2>
          <div className="grid">
            <div className="card"><h3>Past</h3><p>I began in healthcare front-office and sales roles, where I learned to handle high volumes, insurance claims and billing discrepancies, then moved into telecom billing and technical support at du.</p></div>
            <div className="card"><h3>Present</h3><p>After three years in technical and product support, including ranking No. 1 on DoorDash’s merchant SaaS account at Concentrix and leading a team of 20, I’m based in Dubai and available to join immediately.</p></div>
            <div className="card"><h3>Future</h3><p>I’m deepening my Python and AI skills through the IBM AI Developer certificate, aiming to combine support expertise with automation to resolve issues faster.</p></div>
          </div>
          <div className="stats">
            <div><b>5+</b><span>years customer-facing</span></div>
            <div><b>#1</b><span>ranked advisor, 100% KPIs</span></div>
            <div><b>25%</b><span>KPI improvement as team lead</span></div>
            <div><b>20</b><span>agents led</span></div>
          </div>
        </section>

        <section id="skills">
          <h2>Skills</h2>
          <div className="grid">
            {Object.entries(SKILLS).map(([group, items]) => (
              <div className="card" key={group}>
                <h3>{group}</h3>
                <div className="chips">
                  {items.map((s) => <span className="chip" key={s}>{s}</span>)}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="experience">
          <h2>Experience</h2>
          {JOBS.map((j) => (
            <div className="card job" key={j.t + j.d}>
              <h3>{j.t}</h3>
              <div className="meta">{j.c} · {j.d}</div>
              <ul>{j.b.map((x) => <li key={x}>{x}</li>)}</ul>
              <div className="chips">{j.tags.map((t) => <span className="chip" key={t}>{t}</span>)}</div>
            </div>
          ))}
        </section>

        <section id="education">
          <h2>Education &amp; Certifications</h2>
          <div className="grid">
            <div className="card"><h3>Bachelor of Commerce</h3><p>Accounting and Finance · Faculty of Commerce, Tanta University · 2015 – 2019</p></div>
            <div className="card"><h3>Certifications</h3><ul style={{ paddingLeft: 18, margin: 0 }}>{CERTS.map((c) => <li key={c}>{c}</li>)}</ul></div>
          </div>
        </section>

        <section id="contact">
          <h2>Want To</h2>
          <div className="grid">
            <div className="card"><h3>Offer a job opportunity?</h3><p>I’m open to technical support, application support and support-engineering roles in Dubai and can join immediately.</p></div>
            <div className="card"><h3>Connect?</h3><p>Always happy to meet people in tech and customer experience. Let’s grab a virtual coffee.</p></div>
            <div className="card"><h3>Improve your support?</h3><p>From SLA tracking to knowledge bases and QA, I love turning recurring issues into lasting fixes.</p></div>
          </div>
          <p>
            <a className="btn p" href="mailto:mohamed.aboudeif.acc@gmail.com">Email</a>
            <a className="btn" href="https://linkedin.com/in/mohamed-awad-735053209" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </p>
        </section>
      </main>

      <footer>2026 Mohamed Awad. All Rights Reserved.</footer>
    </>
  );
}
