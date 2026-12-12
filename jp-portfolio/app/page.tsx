import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Screenshot from "@/components/Screenshot";
import WorkGrid from "@/components/WorkGrid";
import { about, clientWork, products, profile, skills, stats } from "@/data/site";

export default function Home() {
  return (
    <>
      <Header />
      <main className="container" id="top">
        <section className="hero">
          <p className="eyebrow">{profile.eyebrow}</p>
          <h1>{profile.headline}</h1>
          <p className="lead">{profile.intro}</p>
          <div className="actions">
            <a href="#work" className="btn btn-primary">
              See selected work
            </a>
            <a href={profile.resume} className="btn btn-secondary" target="_blank" rel="noopener noreferrer">
              Download résumé
            </a>
          </div>
        </section>

        <section className="stats" aria-label="At a glance">
          {stats.map((s) => (
            <div className="stat" key={s.label}>
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </section>

        <section className="section" id="work">
          <div className="section-head">
            <h2>Selected client work</h2>
            <p className="section-note">Built at Kurt Noble, Inc., 2023–2026</p>
          </div>
          <WorkGrid projects={clientWork} />
        </section>

        <section className="section" id="products">
          <h2>Products I built and run</h2>
          <div className="grid">
            {products.map((p) => (
              <article className="card" key={p.slug}>
                <Screenshot src={p.screenshot} alt={`${p.name} screenshot`} />
                <div className="card-body">
                  <h3>{p.name}</h3>
                  <p>{p.description}</p>
                  <a href={p.url} className="card-link" target="_blank" rel="noopener noreferrer">
                    {p.linkLabel}
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="about" id="about">
          <div className="about-text">
            <h2>About</h2>
            {about.map((para) => (
              <p key={para.slice(0, 24)}>{para}</p>
            ))}
          </div>
          <div className="skills">
            {skills.map((s) => (
              <div key={s.group}>
                <div className="skill-group">{s.group}</div>
                <div className="skill-items">{s.items}</div>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}