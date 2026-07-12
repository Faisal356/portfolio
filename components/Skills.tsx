import { skillGroups } from "@/lib/data";
import { iconMap } from "@/lib/icons";

export default function Skills() {
  return (
    <section id="skills">
      <div className="wrap">
        <div className="sec-head" data-reveal>
          <div className="eyebrow">Skills</div>
          <h2>The stack I ship with.</h2>
          <p>Tools grouped by where they sit in the product — from interface to database.</p>
        </div>
        <div className="skills-grid">
          {skillGroups.map((group) => {
            const Icon = iconMap[group.icon];
            return (
              <div className="glass skill-card" data-reveal key={group.title}>
                <div className="skill-head">
                  <div className="ico">
                    <Icon size={18} />
                  </div>
                  <h3>{group.title}</h3>
                </div>
                <div className="tag-row">
                  {group.tags.map((tag) => (
                    <span className="tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
