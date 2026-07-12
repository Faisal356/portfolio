import { Download } from "lucide-react";
import { profile } from "@/lib/data";

export default function ResumeCTA() {
  return (
    <section id="resume" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="glass resume-banner" data-reveal>
          <div>
            <div className="eyebrow">Resume</div>
            <h2>Want the full breakdown?</h2>
            <p>
              Every role, project and metric in one PDF — ready to share with
              your team or hiring panel.
            </p>
          </div>
          <a
            className="btn btn-primary"
            href={profile.resumeFile}
            download
            style={{ padding: "15px 26px", fontSize: 14.5 }}
          >
            <Download size={17} />
            Download Resume (PDF)
          </a>
        </div>
      </div>
    </section>
  );
}
