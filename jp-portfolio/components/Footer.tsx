import { profile } from "@/data/site";

export default function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="footer-inner">
        <div>
          <h2>Let&apos;s talk.</h2>
          <p>{profile.availability}</p>
        </div>
        <div className="actions">
          <a href={`mailto:${profile.email}`} className="btn btn-light">
            {profile.email}
          </a>
          <a href={profile.linkedin} className="btn btn-outline-light" target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={profile.resume} className="btn btn-outline-light" target="_blank" rel="noopener noreferrer">
            Résumé (PDF)
          </a>
        </div>
      </div>
    </footer>
  );
}