import { ArrowUpRight, Instagram } from "lucide-react";
import { site } from "@/data/site";

export function InstagramLink() {
  return (
    <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="instagram-link">
      <Instagram size={17} aria-hidden="true" />
      <span>Instagram <strong>{site.instagram.handle}</strong></span>
    </a>
  );
}

export function InstagramContactRow() {
  return (
    <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="contact-row">
      <span className="contact-icon"><Instagram aria-hidden="true" /></span>
      <span><small>Instagram</small><strong>{site.instagram.handle}</strong></span>
      <ArrowUpRight aria-hidden="true" />
    </a>
  );
}
