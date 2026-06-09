import type { SVGProps } from 'react';
import { Cpu, FileText } from 'lucide-react';

const GithubIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    width="18"
    height="18"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    width="18"
    height="18"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export const Navbar = () => {
  return (
    <header className="navbar-container">
      <div className="navbar-content">
        {/* Brand Logo */}
        <div className="navbar-logo">
          <Cpu className="logo-icon animate-pulse-slow" size={22} />
          <span className="logo-text">
            SrFlowthers
          </span>
        </div>

        {/* Navigation Links */}
        <nav className="navbar-links">
          <a href="#inicio" className="nav-link active">
            Inicio
          </a>
          <a href="#experiencia" className="nav-link">
            Experiencia
          </a>
          <a href="#proyectos" className="nav-link">
            Proyectos
          </a>
          <a href="#contacto" className="nav-link">
            Contacto
          </a>
        </nav>

        {/* Action Buttons / Social Links */}
        <div className="navbar-actions">
          <a
            href="https://github.com/Srflowthers"
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon-btn"
            title="GitHub"
          >
            <GithubIcon />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon-btn"
            title="LinkedIn"
          >
            <LinkedinIcon />
          </a>
          <a
            href="/CV_JorgePichulman_2026_6202.docx"
            download="CV_JorgePichulman_2026_6202.docx"
            className="cta-button"
          >
            <span>Descargar CV</span>
            <FileText size={14} className="cta-icon" />
          </a>
        </div>
      </div>
    </header>
  );
};
