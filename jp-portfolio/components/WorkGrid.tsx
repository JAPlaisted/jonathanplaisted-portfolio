"use client";

import { useState } from "react";
import Link from "next/link";
import Screenshot from "@/components/Screenshot";
import type { ClientProject } from "@/data/site";

export default function WorkGrid({ projects, initial = 4 }: { projects: ClientProject[]; initial?: number }) {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? projects : projects.slice(0, initial);

  return (
    <>
      <div className="grid">
        {visible.map((p) => (
          <article className="card" key={p.slug}>
            <Screenshot src={p.screenshot} alt={`${p.name} screenshot`} />
            <div className="card-body">
              <h3>{p.name}</h3>
              <p>{p.description}</p>
              <p className="stack">{p.stack.join(" · ")}</p>
              {p.caseStudy ? (
                <Link href={`/work/${p.slug}/`} className="card-link">
                  Read the case study →
                </Link>
              ) : (
                <a href={p.url} className="card-link" target="_blank" rel="noopener noreferrer">
                  Visit site →
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
      {projects.length > initial && (
        <div className="show-more">
          <button type="button" className="btn btn-secondary" onClick={() => setExpanded((v) => !v)} aria-expanded={expanded}>
            {expanded ? "Show fewer" : `Show all ${projects.length} projects`}
          </button>
        </div>
      )}
    </>
  );
}