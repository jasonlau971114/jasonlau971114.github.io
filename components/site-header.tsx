"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X, Cpu } from "lucide-react";
import { navigation, site } from "@/data/site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>();
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main section[id]"));
    if (!sections.length) return;

    let frame: number | undefined;

    function updateActiveSection() {
      frame = undefined;
      const activationLine = (headerRef.current?.offsetHeight ?? 0) + 32;
      const scrollRoot = document.scrollingElement;
      const lastSection = sections[sections.length - 1];
      if (scrollRoot && scrollRoot.scrollHeight - scrollRoot.scrollTop - scrollRoot.clientHeight <= 2 && lastSection.getBoundingClientRect().top < window.innerHeight) {
        setActiveSection(lastSection.id);
        return;
      }
      let current: string | undefined;

      for (const section of sections) {
        if (section.getBoundingClientRect().top > activationLine) break;
        current = section.id;
      }

      setActiveSection(current);
    }

    function scheduleUpdate() {
      frame ??= window.requestAnimationFrame(updateActiveSection);
    }

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    window.addEventListener("hashchange", scheduleUpdate);

    return () => {
      if (frame !== undefined) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("hashchange", scheduleUpdate);
    };
  }, []);

  return (
    <header className="site-header" ref={headerRef} onKeyDown={event => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    }}>
      <div className="container nav-shell">
        <a href="/#top" className="brand" onClick={() => setOpen(false)} aria-label="Go to homepage">
          <span className="brand-mark"><Cpu size={18} strokeWidth={1.8} /></span>
          <span className="brand-copy">
            <strong>{site.name}</strong>
            <small>ENGINEERING PORTFOLIO</small>
          </span>
        </a>

        <button ref={menuButtonRef} type="button" className="mobile-menu-toggle" onClick={() => setOpen(current => !current)} aria-label="Toggle navigation" aria-expanded={open} aria-controls="portfolio-navigation">
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>

        <nav id="portfolio-navigation" aria-label="Main navigation" className={`main-nav ${open ? "is-open" : ""}`}>
          {navigation.map((item) => {
            const current = item.href === `/#${activeSection}`;

            return (
              <a key={item.href} href={item.href} className="nav-link" aria-current={current ? "location" : undefined} onClick={() => setOpen(false)}>
                {item.label}
              </a>
            );
          })}
          <a href="/#contact" className="nav-contact" aria-current={activeSection === "contact" ? "location" : undefined} onClick={() => setOpen(false)}>
            Let&apos;s talk <ArrowUpRight size={15} />
          </a>
        </nav>
      </div>
    </header>
  );
}
