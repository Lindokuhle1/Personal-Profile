import { ArrowUpRight, BriefcaseBusiness, MapPin } from "lucide-react";
import { experience, previousExperience } from "../../data/experience";
import type { ExperienceEntry } from "../../types/content";
import { Reveal } from "../common/Reveal";
import { SectionHeading } from "../common/SectionHeading";

function ExperienceCard({ item }: { item: ExperienceEntry }) {
  return (
    <article className="experience-card">
      <div className="experience-marker"><BriefcaseBusiness size={17} /></div>
      <div className="experience-content">
        <div className="experience-heading">
          <div>
            <p className="eyebrow">{item.period}</p>
            <h3>{item.role}</h3>
            <p className="experience-company">{item.company}</p>
          </div>
          {item.current && <span className="current-badge"><span /> Current role</span>}
        </div>
        <p className="experience-summary">{item.summary}</p>
        <div className="experience-location"><MapPin size={14} />{item.location}</div>
        <ul className="bullet-list">
          {item.responsibilities.map((responsibility) => <li key={responsibility}>{responsibility}</li>)}
        </ul>
        {item.technologies.length > 0 && (
          <ul className="tag-list">
            {item.technologies.map((technology) => <li key={technology}>{technology}</li>)}
          </ul>
        )}
        {item.achievements.length > 0 && (
          <div className="achievement-list">
            <h4>Achievements</h4>
            {item.achievements.map((achievement) => (
              <p key={achievement}><ArrowUpRight size={14} />{achievement}</p>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

export function Experience() {
  return (
    <section className="content-section section-wrap" id="experience">
      <Reveal>
        <SectionHeading
          number="03"
          label="Experience"
          title="Where I make an impact."
          description="Career details are kept factual; dates and achievements can be added once confirmed."
        />
      </Reveal>
      <div className="timeline">
        {experience.map((item) => <Reveal key={`${item.company}-${item.role}`}><ExperienceCard item={item} /></Reveal>)}
        {previousExperience.length > 0 ? (
          previousExperience.map((item) => <Reveal key={`${item.company}-${item.role}`}><ExperienceCard item={item} /></Reveal>)
        ) : (
          <p className="timeline-placeholder">
            Previous roles can be added here when the company, title and dates are confirmed.
          </p>
        )}
      </div>
    </section>
  );
}
