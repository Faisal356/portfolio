import { experience, education } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience">
      <div className="wrap">
        <div className="sec-head" data-reveal>
          <div className="eyebrow">Experience</div>
          <h2>Where the work happened.</h2>
        </div>
        <div className="timeline">
          {experience.map((job) => (
            <div
              className={`t-item ${job.current ? "current" : ""}`}
              data-reveal
              key={job.company}
            >
              <div className="t-dot" />
              <div className="glass t-card">
                <div className="t-top">
                  <div>
                    <h3>{job.company}</h3>
                    <div className="t-role">{job.role}</div>
                  </div>
                  <div className="t-date">{job.date}</div>
                </div>
                <ul className="t-list">
                  {job.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}

          <div className="t-item" data-reveal>
            <div className="t-dot" />
            <div className="glass t-card">
              <div className="t-top">
                <div>
                  <h3>{education.school}</h3>
                  <div className="t-role">{education.degree}</div>
                </div>
                <div className="t-date">{education.location}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
