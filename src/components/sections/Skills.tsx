import { ArrowUpRight, Braces } from "lucide-react";
import { skillGroups } from "../../data/skills";
import { Reveal } from "../common/Reveal";
import { SectionHeading } from "../common/SectionHeading";

export function Skills() {
  return (
    <section className="content-section section-wrap" id="skills">
      <Reveal>
        <SectionHeading
          number="02"
          label="Technical capabilities"
          title="A practical toolkit."
          description="Technologies and areas of experience or development—not a proficiency ranking."
        />
      </Reveal>
      <div className="skill-grid">
        {skillGroups.map((group, index) => (
          <Reveal key={group.category} delay={(index % 3) * 0.05}>
            <article className="skill-card">
              <div className="skill-card-heading">
                <span className="skill-icon"><Braces size={17} /></span>
                <span className="skill-index">0{index + 1}</span>
              </div>
              <h3>{group.category}</h3>
              <p>{group.description}</p>
              <ul className="tag-list">
                {group.skills.map((skill) => <li key={skill}>{skill}</li>)}
              </ul>
              <ArrowUpRight className="card-arrow" size={16} aria-hidden="true" />
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
