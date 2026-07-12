"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { Download, ArrowRight, CheckCircle2, Activity } from "lucide-react";
import { profile, heroStats } from "@/lib/data";
import WaveformCanvas from "./WaveformCanvas";

export default function Hero() {
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.to(".hero .eyebrow", { opacity: 1, y: 0, duration: 0.7 }, 0.1)
      .to(".hero-title", { opacity: 1, y: 0, duration: 0.9 }, 0.2)
      .to(".hero-role", { opacity: 1, y: 0, duration: 0.8 }, 0.35)
      .to(".hero-desc", { opacity: 1, y: 0, duration: 0.8 }, 0.45)
      .to(".hero-ctas", { opacity: 1, y: 0, duration: 0.8 }, 0.55)
      .to(".hero-stats", { opacity: 1, y: 0, duration: 0.8 }, 0.65)
      .to(".photo-frame", { opacity: 1, y: 0, duration: 1 }, 0.25);

    gsap.to(".chip-1", { y: -14, duration: 3.4, ease: "sine.inOut", yoyo: true, repeat: -1 });
    gsap.to(".chip-2", { y: 14, duration: 3.8, ease: "sine.inOut", yoyo: true, repeat: -1, delay: 0.4 });

    const frame = frameRef.current;
    if (!frame) return;

    frame.style.transformStyle = "preserve-3d";
    frame.style.perspective = "1000px";

    const qx = gsap.quickTo(frame, "rotateY", { duration: 0.6, ease: "power3" });
    const qy = gsap.quickTo(frame, "rotateX", { duration: 0.6, ease: "power3" });

    function onMove(e: MouseEvent) {
      if (window.innerWidth < 980 || !frame) return;
      const r = frame.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dx = (e.clientX - cx) / r.width;
      const dy = (e.clientY - cy) / r.height;
      qx(dx * 10);
      qy(-dy * 10);
    }

    document.addEventListener("mousemove", onMove);
    return () => document.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <section className="hero" id="home">
      <WaveformCanvas />
      <div className="wrap">
        <div className="hero-grid">
          <div>
            <div className="eyebrow reveal">Senior Software Engineer · Peshawar, Pakistan</div>
            <h1 className="hero-title reveal">
              Full-stack engineer for{" "}
              <span className="accent">real-time, AI-driven</span> web products.
            </h1>
            <p className="hero-role reveal">
              6 years · <span className="mono">React · Next.js · Vue · Node.js</span>
            </p>
            <p className="hero-desc reveal">
              I architect frontend systems that stay fast under real production
              load — streaming chat UIs, live dashboards, community platforms —
              and back them end-to-end with Node.js APIs across MongoDB and
              PostgreSQL. Currently building the frontend of Majlis at Luminar
              Business Services.
            </p>
            <div className="hero-ctas reveal">
              <a className="btn btn-primary" href={profile.resumeFile} download>
                <Download size={16} />
                Download Resume
              </a>
              <a className="btn btn-ghost" href="#contact">
                Contact Me
                <ArrowRight size={15} />
              </a>
            </div>
            <div className="hero-stats reveal">
              {heroStats.map((s) => (
                <div key={s.label}>
                  <span className="num">{s.num}</span>
                  <span className="lab">{s.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="photo-frame reveal" ref={frameRef}>
            <div className="float-chip glass chip-1">
              <CheckCircle2 size={14} /> TypeScript strict
            </div>
            <div className="float-chip glass chip-2">
              <Activity size={14} /> Streaming UI
            </div>
            <div className="inner">
              <Image
                src={profile.photo}
                alt={`Portrait of ${profile.name}`}
                fill
                priority
                sizes="(max-width: 980px) 380px, 40vw"
                style={{ objectFit: "cover", objectPosition: "top center" }}
              />
              <div className="sheen" />
              <div className="badge glass">
                <span className="status">
                  <span className="blip" />
                  Open to new roles
                </span>
                <span className="mono" style={{ fontSize: 11.5, color: "var(--text-2)" }}>
                  {profile.location}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
