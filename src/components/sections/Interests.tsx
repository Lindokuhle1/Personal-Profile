import {
  BrainCircuit,
  Cloud,
  Cpu,
  Database,
  GitBranch,
  Lightbulb,
  Network,
  Workflow,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { interests } from "../../data/interests";
import { Reveal } from "../common/Reveal";
import { SectionHeading } from "../common/SectionHeading";

const icons: LucideIcon[] = [
  Database,
  Cloud,
  Network,
  BrainCircuit,
  Cpu,
  GitBranch,
  Lightbulb,
  Workflow,
];

export function Interests() {
  return (
    <section className="content-section section-wrap" id="interests">
      <Reveal>
        <SectionHeading
          number="07"
          label="Interests"
          title="Curiosity keeps me moving."
          description="Areas I am exploring and building expertise in."
        />
      </Reveal>
      <div className="interest-grid">
        {interests.map((interest, index) => {
          const Icon = icons[index % icons.length];
          return (
            <Reveal key={interest.name} delay={(index % 4) * 0.04}>
              <article className="interest-card">
                <Icon size={19} strokeWidth={1.6} />
                <h3>{interest.name}</h3>
                <p>{interest.description}</p>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
