import { ArrowDownToLine } from "lucide-react";
import { profile } from "../../data/profile";

interface CVLinkProps {
  secondary?: boolean;
}

export function CVLink({ secondary = false }: CVLinkProps) {
  const className = `button ${secondary ? "button-secondary" : "button-primary"}`;

  if (!profile.cvAvailable) {
    return (
      <button
        type="button"
        className={`${className} button-unavailable`}
        disabled
        aria-label="CV download unavailable until a PDF is added"
        title={`Add your CV PDF at public${profile.cvPath} to enable this download.`}
      >
        <ArrowDownToLine size={17} />
        Download CV
      </button>
    );
  }

  return (
    <a className={className} href={profile.cvPath} download>
      <ArrowDownToLine size={17} />
      Download CV
    </a>
  );
}
