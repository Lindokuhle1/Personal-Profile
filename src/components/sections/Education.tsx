import { GraduationCap } from "lucide-react";
import { education } from "../../data/education";
import { Reveal } from "../common/Reveal";
import { SectionHeading } from "../common/SectionHeading";

export function Education() {
  return (
    <section className="content-section section-wrap" id="education">
      <Reveal>
        <SectionHeading
          number="05"
          label="Education"
          title="Learning by design."
          description="Academic foundations in software development, data and information technology."
        />
      </Reveal>
      <div className="education-grid">
        {education.map((item, index) => (
          <Reveal key={item.qualification} delay={index * 0.08}>
            <article className="education-card">
              <div className="education-icon"><GraduationCap size={21} /></div>
              <p className="eyebrow">{item.period}</p>
              <h3>{item.qualification}</h3>
              <p className="education-institution">{item.institution}</p>
              <p className="education-details">{item.details}</p>
              {item.subjects.length > 0 && (
                <div className="subject-list">
                  <h4>Relevant subjects</h4>
                  <ul className="tag-list">
                    {item.subjects.map((subject) => <li key={subject}>{subject}</li>)}
                  </ul>
                </div>
              )}
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
