import { Mail, Phone, MapPin, Linkedin, Github, Download } from "lucide-react";
import { profile } from "@/lib/data";

export default function Contact() {
  return (
    <section id="contact">
      <div className="wrap">
        <div className="sec-head" data-reveal>
          <div className="eyebrow">Contact</div>
          <h2>Let&apos;s build something.</h2>
          <p>Open to senior frontend and full-stack roles, and select freelance engagements.</p>
        </div>
        <div className="contact-grid">
          <a href={`mailto:${profile.email}`} className="glass contact-card" data-reveal>
            <div className="ico">
              <Mail size={19} />
            </div>
            <div>
              <div className="lab">Email</div>
              <div className="val">{profile.email}</div>
            </div>
          </a>

          <a href={`tel:${profile.phoneHref}`} className="glass contact-card" data-reveal>
            <div className="ico">
              <Phone size={19} />
            </div>
            <div>
              <div className="lab">Phone</div>
              <div className="val">{profile.phone}</div>
            </div>
          </a>

          <div className="glass contact-card" data-reveal>
            <div className="ico">
              <MapPin size={19} />
            </div>
            <div>
              <div className="lab">Location</div>
              <div className="val">{profile.location}</div>
            </div>
          </div>

          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="glass contact-card"
            data-reveal
          >
            <div className="ico">
              <Linkedin size={19} />
            </div>
            <div>
              <div className="lab">LinkedIn</div>
              <div className="val">/in/faisalkhan23</div>
            </div>
          </a>

          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="glass contact-card"
            data-reveal
          >
            <div className="ico">
              <Github size={19} />
            </div>
            <div>
              <div className="lab">GitHub</div>
              <div className="val">/faisal574</div>
            </div>
          </a>

          <a href={profile.resumeFile} download className="glass contact-card" data-reveal>
            <div className="ico">
              <Download size={19} />
            </div>
            <div>
              <div className="lab">Resume</div>
              <div className="val">Download PDF</div>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
