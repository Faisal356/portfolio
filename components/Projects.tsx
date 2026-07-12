import { projects } from "@/lib/data";

export default function Projects() {
  return (
    <section id="projects">
      <div className="wrap">
        <div className="sec-head" data-reveal>
          <div className="eyebrow">Projects</div>
          <h2>Product work, end to end.</h2>
          <p>
            A selection of platforms built across AI, social, e-commerce and
            data-visualization domains — each owned from the API and data
            model through to the interface.
          </p>
        </div>
        <div className="proj-grid" id="projGrid">
          {projects.map((p) => (
            <div className="glass proj-card" data-reveal key={p.title}>
              <div className="proj-visual">
                <div className="glow" style={{ background: `rgb(${p.hue})` }} />
                <span className="mono">{p.title.toUpperCase()}</span>
              </div>
              <div className="proj-body">
                <div className="proj-top">
                  <h3>{p.title}</h3>
                  <span className="proj-tag">{p.tag}</span>
                </div>
                <p>{p.desc}</p>
                <div className="proj-stack">
                  {p.stack.map((s) => (
                    <span key={s}>{s}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
