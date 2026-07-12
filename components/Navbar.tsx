"use client";

import { useEffect, useState } from "react";
import { Menu, X, Download, ArrowRight } from "lucide-react";
import { navLinks, profile } from "@/lib/data";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const sections = navLinks
      .map((l) => document.getElementById(l.href.slice(1)))
      .filter(Boolean) as HTMLElement[];

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <header className="nav">
        <div className="wrap">
          <div className="nav-inner">
            <a href="#home" className="brand">
              <span className="dot" />
              {profile.name}
            </a>

            <nav className="nav-links">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={active === link.href.slice(1) ? "active" : ""}
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="nav-cta">
              <a className="btn btn-ghost" href={profile.resumeFile} download>
                <span>Resume</span> <Download size={14} />
              </a>
              <a className="btn btn-primary" href="#contact">
                Contact Me
              </a>
              <button
                className="icon-btn menu-toggle"
                aria-label="Open menu"
                onClick={() => setOpen(true)}
              >
                <Menu size={22} />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className={`mobile-menu ${open ? "open" : ""}`}>
        <button
          className="icon-btn"
          style={{ position: "absolute", top: 24, right: 24 }}
          aria-label="Close menu"
          onClick={() => setOpen(false)}
        >
          <X size={26} />
        </button>
        {navLinks.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
            {link.label}
          </a>
        ))}
        <a
          className="btn btn-primary"
          href="#contact"
          onClick={() => setOpen(false)}
          style={{ marginTop: 12 }}
        >
          Contact Me <ArrowRight size={15} />
        </a>
      </div>
    </>
  );
}
