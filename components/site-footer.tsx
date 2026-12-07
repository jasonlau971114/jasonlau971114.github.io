import { Github, Mail } from "lucide-react";
import { InstagramLink } from "@/components/instagram-link";
import { site } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-bottom">
        <a href="/#top" className="footer-brand">{site.name}<span>.</span></a>
        <p>{site.location}</p>
        <div className="social-links">
          <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={17} /></a>
          <InstagramLink />
          <a href={`mailto:${site.email}`} aria-label="Email"><Mail size={17} /></a>
        </div>
        <small>© {new Date().getFullYear()} {site.name}</small>
      </div>
    </footer>
  );
}
