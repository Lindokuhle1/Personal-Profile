import { ArrowUpRight, BadgeCheck } from "lucide-react";
import { certifications } from "../../data/certifications";
import { Reveal } from "../common/Reveal";
import { SectionHeading } from "../common/SectionHeading";

export function Certifications() {
  return (
    <section className="content-section section-wrap" id="certifications">
      <Reveal>
        <SectionHeading
          number="06"
          label="Certifications"
          title="Professional learning."
          description="Only verified credentials will be listed here."
        />
      </Reveal>
      {certifications.length > 0 ? (
        <div className="certification-grid">
          {certifications.map((certification) => (
            <article className="certification-card" key={`${certification.name}-${certification.issuer}`}>
              <BadgeCheck size={21} />
              <div>
                <h3>{certification.name}</h3>
                <p>{certification.issuer} · {certification.issueDate}</p>
                {certification.credentialId && <small>Credential ID: {certification.credentialId}</small>}
              </div>
              {certification.verificationUrl && (
                <a href={certification.verificationUrl} target="_blank" rel="noreferrer" aria-label={`Verify ${certification.name}`}>
                  <ArrowUpRight size={16} />
                </a>
              )}
            </article>
          ))}
        </div>
      ) : (
        <p className="empty-note">
          No certifications have been added. Verified credentials can be entered in{" "}
          <code>src/data/certifications.ts</code>.
        </p>
      )}
    </section>
  );
}
