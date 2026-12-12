import { ArrowUpRight, Github, Linkedin, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { profile } from "../../data/profile";
import { socials } from "../../data/socials";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <Link className="brand" to="/" aria-label={`${profile.name} home`}>
          <span className="brand-mark">LN</span>
          <span>{profile.name}</span>
        </Link>
        <p className="footer-note">
          Telematics, data and software for a more connected world.
        </p>
        <div className="footer-links">
          <span className="location-line"><MapPin size={15} />{profile.location}</span>
          {socials.filter((social) => social.url).map((social) => (
            <a key={social.label} href={social.url} target="_blank" rel="noreferrer">
              {social.icon === "github" ? <Github size={15} /> : <Linkedin size={15} />}
              {social.label}
              <ArrowUpRight size={13} />
            </a>
          ))}
          {socials.every((social) => !social.url) && (
            <span className="muted-note">Professional profile links to be added</span>
          )}
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
