import {
  Activity,
  BatteryCharging,
  BarChart3,
  BriefcaseBusiness,
  Code2,
  Radio,
  Server,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { profile } from "../../data/profile";
import { services } from "../../data/services";
import { Reveal } from "../common/Reveal";
import { SectionHeading } from "../common/SectionHeading";

const serviceIcons: Record<string, LucideIcon> = {
  radio: Radio,
  chart: BarChart3,
  server: Server,
  code: Code2,
  battery: BatteryCharging,
  briefcase: BriefcaseBusiness,
};

export function About() {
  return (
    <section className="content-section section-wrap" id="about">
      <Reveal>
        <SectionHeading
          number="01"
          label="About"
          title="Technology with purpose."
          description="Connecting operational systems, useful data and practical software."
        />
      </Reveal>

      <div className="about-layout">
        <Reveal className="about-copy">
          {profile.biography.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <blockquote>{profile.philosophy}</blockquote>
        </Reveal>
        <Reveal className="about-aside" delay={0.1}>
          <span className="aside-index">FOCUS AREAS</span>
          <div className="focus-list">
            {["Telemetry", "Battery systems", "Data platforms", "Software"].map((item, index) => (
              <div key={item}><span>0{index + 1}</span>{item}<Activity size={15} /></div>
            ))}
          </div>
        </Reveal>
      </div>

      <Reveal className="services-block">
        <div className="subsection-title">
          <p className="eyebrow">What I do</p>
          <p className="muted-copy">Areas I work across and continue to develop.</p>
        </div>
        <div className="service-grid">
          {services.map((service, index) => {
            const Icon = serviceIcons[service.icon] ?? Activity;
            return (
              <article className="service-card" key={service.name}>
                <span className="service-index">0{index + 1}</span>
                <Icon size={20} strokeWidth={1.6} />
                <h3>{service.name}</h3>
                <p>{service.description}</p>
              </article>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}
