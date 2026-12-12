import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Screenshot from "@/components/Screenshot";
import { clientWork } from "@/data/site";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return clientWork.filter((p) => p.caseStudy).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const project = clientWork.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: `${project.name} case study — Jonathan Plaisted`,
    description: project.description,
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = clientWork.find((p) => p.slug === slug);
  if (!project || !project.caseStudy) notFound();
  const cs = project.caseStudy;

  return (
    <>
      <Header backLink />
      <main className="container">
        <section className="cs-hero">
          <p className="eyebrow">Case study · {project.industry}</p>
          <h1>{project.name}</h1>
          <p className="lead">{cs.summary}</p>
        </section>

        <section className="facts" aria-label="Project facts">
          <div className="fact">
            <div className="fact-label">Role</div>
            <div className="fact-value">{cs.role}</div>
          </div>
          <div className="fact">
            <div className="fact-label">Stack</div>
            <div className="fact-value">{project.stack.filter((s) => !cs.tracking.includes(s)).join(" · ")}</div>
          </div>
          <div className="fact">
            <div className="fact-label">Tracking</div>
            <div className="fact-value">{cs.tracking}</div>
          </div>
          <div className="fact">
            <div className="fact-label">Live site</div>
            <a href={project.url} className="fact-value" target="_blank" rel="noopener noreferrer">
              {project.url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
            </a>
          </div>
        </section>

        <Screenshot src={project.screenshot} alt={`${project.name} homepage`} className="shot cs-shot" />

        <section className="cs-sections">
          <div className="cs-section">
            <h2>The problem</h2>
            <p>{cs.problem}</p>
          </div>
          <div className="cs-section">
            <h2>What I built</h2>
            <ul>
              {cs.built.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="cs-section">
            <h2>Result</h2>
            <p>{cs.result}</p>
          </div>
        </section>

        <section className="gallery" aria-label="Screenshots">
          {cs.gallery.map((g) => (
            <Screenshot key={g.label} src={g.src} alt={g.label} />
          ))}
        </section>

        <p style={{ marginBottom: 72 }}>
          <Link href="/#work">← Back to all work</Link>
        </p>
      </main>
      <Footer />
    </>
  );
}