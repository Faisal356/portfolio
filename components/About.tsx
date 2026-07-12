import { pillars } from "@/lib/data";
import { iconMap } from "@/lib/icons";

export default function About() {
  return (
    <section id="about">
      <div className="wrap">
        <div className="sec-head" data-reveal>
          <div className="eyebrow">About</div>
          <h2>Six years of turning ambitious product briefs into shipped software.</h2>
        </div>
        <div className="about-grid">
          <p className="about-lead" data-reveal>
            I&apos;m a full-stack focused software engineer who specializes in{" "}
            <span className="hl">React.js, Next.js and Vue.js</span> — with the
            backend depth in Node.js, MongoDB and PostgreSQL to own a feature
            from data model to pixel.
          </p>
          <div className="card-row">
            {pillars.map((p) => {
              const Icon = iconMap[p.icon];
              return (
                <div className="glass pillar" data-reveal key={p.title}>
                  <div className="ico">
                    <Icon size={19} />
                  </div>
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
