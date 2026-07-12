import { Github, Linkedin, Mail } from "lucide-react";
import { navLinks, profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer>
      <div className="wrap foot-inner">
        <div className="brand">
          <span className="dot" />
          {profile.name}
        </div>
        <div className="foot-links">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </div>
        <div className="foot-social">
          <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <Github size={16} />
          </a>
          <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <Linkedin size={16} />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email">
            <Mail size={16} />
          </a>
        </div>
      </div>
      <div className="wrap" style={{ marginTop: 20 }}>
        <div className="foot-copy">
          © {new Date().getFullYear()} {profile.name}. Built with Next.js, Tailwind CSS and GSAP.
        </div>
      </div>
    </footer>
  );
}
