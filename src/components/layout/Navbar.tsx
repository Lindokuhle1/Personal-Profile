import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { profile } from "../../data/profile";
import { ThemeToggle } from "../common/ThemeToggle";

const navigation = [
  { label: "About", href: "/#about" },
  { label: "Skills", href: "/#skills" },
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/#projects" },
  { label: "Education", href: "/#education" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="nav-shell">
        <Link className="brand" to="/" aria-label={`${profile.name} home`}>
          <span className="brand-mark">LN</span>
          <span>{profile.name}</span>
        </Link>

        <nav className={`primary-nav ${menuOpen ? "is-open" : ""}`} aria-label="Main navigation">
          {navigation.map((item) => (
            <Link key={item.href} to={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}
            </Link>
          ))}
          <Link className="mobile-contact" to="/#contact" onClick={() => setMenuOpen(false)}>
            Contact <ArrowUpRight size={15} />
          </Link>
        </nav>

        <div className="nav-actions">
          <ThemeToggle />
          <Link className="nav-contact" to="/#contact">
            Get in touch <ArrowUpRight size={15} />
          </Link>
          <button
            className="icon-button menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
}
