import Link from "next/link";
import { profile } from "@/data/site";

export default function Header({ backLink = false }: { backLink?: boolean }) {
  return (
    <header className="site-header">
      <nav className="nav">
        <Link href="/" className="brand">
          {profile.name}
        </Link>
        {backLink ? (
          <div className="nav-links">
            <Link href="/#work">← All work</Link>
          </div>
        ) : (
          <div className="nav-links">
            <a href="#work">Work</a>
            <a href="#products">Products</a>
            <a href="#about">About</a>
            <a href={profile.resume} className="btn btn-primary btn-sm" target="_blank" rel="noopener noreferrer">
              Résumé
            </a>
          </div>
        )}
      </nav>
    </header>
  );
}