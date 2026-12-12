import { ArrowDown, ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { profile } from "../../data/profile";
import { socials } from "../../data/socials";
import { CVLink } from "../common/CVLink";

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="hero section-wrap" id="top" aria-labelledby="hero-title">
      <motion.div
        className="hero-copy"
        initial={reduceMotion ? false : { opacity: 0, y: 18 }}
        animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: "easeOut" }}
      >
        <p className="eyebrow"><span className="eyebrow-mark" /> Technology · Telemetry · Insight</p>
        <p className="hero-name">{profile.name}</p>
        <h1 id="hero-title">
          {profile.role}
          <span className="hero-subtitle">
            Python Developer <i>/</i> Data Engineering <i>/</i> IoT Solutions
          </span>
        </h1>
        <p className="hero-intro">{profile.summary}</p>
        <div className="hero-actions">
          <CVLink />
          <a className="button button-secondary" href="#projects">
            View projects <ArrowDown size={16} />
          </a>
          <a className="hero-contact-link" href="#contact">
            Contact me <ArrowRight size={16} />
          </a>
        </div>
        <div className="hero-meta">
          <span><MapPin size={15} />{profile.location}</span>
          <div className="hero-socials">
            {socials.filter((social) => social.url).map((social) => (
              <a key={social.label} href={social.url} target="_blank" rel="noreferrer">
                {social.label} <ArrowUpRight size={13} />
              </a>
            ))}
            {socials.every((social) => !social.url) && (
              <span>GitHub & LinkedIn links to be added</span>
            )}
          </div>
        </div>
        {!profile.cvAvailable && (
          <p className="availability-note">
            Add your PDF to <code>public/files/</code> to enable CV downloads.
          </p>
        )}
      </motion.div>

      <motion.div
        className="hero-visual"
        initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }}
        animate={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
        transition={{ duration: 0.75, delay: 0.12, ease: "easeOut" }}
      >
        <div className="portrait-frame">
          <img
            className="portrait-photo"
            src={profile.image}
            alt={`Professional portrait of ${profile.name}`}
            width="960"
            height="1280"
            fetchPriority="high"
          />
          <div className="portrait-caption">
            <span className="online-indicator" />
            <span>Technology professional</span>
          </div>
          <div className="portrait-index">01 <span>/</span> CAPE TOWN</div>
        </div>
        <span className="visual-orbit orbit-a" aria-hidden="true" />
        <span className="visual-orbit orbit-b" aria-hidden="true" />
      </motion.div>
    </section>
  );
}
