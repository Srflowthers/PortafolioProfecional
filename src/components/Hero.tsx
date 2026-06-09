import { useState, useEffect } from 'react';
import { ArrowRight, Terminal, Code, Layers, Database } from 'lucide-react';
import { getTechIcon } from '../utils/techIcons';

export const Hero = () => {
  const [typedName, setTypedName] = useState('');
  const fullName = 'Jorge Pichulman';

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setTypedName(fullName.substring(0, index + 1));
      index++;
      if (index >= fullName.length) {
        clearInterval(interval);
      }
    }, 100); // Speed of typing (ms per character)

    return () => clearInterval(interval);
  }, []);

  const languages = ['JavaScript', 'TypeScript', 'PHP', 'Java', 'Python', 'C#'];
  const frameworks = ['React', 'Next.js', 'Laravel', 'Django', 'Visual .NET', 'React Native', 'n8n'];
  const databases = ['MySQL', 'PostgreSQL', 'SQLite', 'Firebase', 'SQL Server', 'Oracle Database', 'Strapi'];

  return (
    <section id="inicio" className="hero-section">
      <div className="hero-grid-layout">
        {/* Left Column: Text Content & CTAs */}
        <div className="hero-left-col">
          <h1 className="hero-title">
            <span style={{ display: 'inline-flex', alignItems: 'baseline', position: 'relative' }}>
              <span className="gradient-text font-outfit">
                {typedName}
              </span>
              <span className="typing-cursor">|</span>
            </span>
            <span className="hero-subtitle-role">
              Analista Programador
            </span>
          </h1>

          <p className="hero-subtitle-left">
            Especializado en diseñar, estructurar y programar soluciones digitales de alto rendimiento,
            enfocándome en crear <strong>proyectos escalables</strong> con tecnologías modernas, manteniendo siempre un <strong>código limpio</strong> y buenas prácticas.
            <br /><br />
            Me motiva seguir aprendiendo, compartir conocimientos y construir soluciones reales que dejen un impacto positivo en los proyectos y en la <strong>comunidad de desarrolladores</strong>.
          </p>

          <div className="hero-actions-left">
            <a href="#proyectos" className="btn-primary">
              <span>Ver Mis Proyectos</span>
              <ArrowRight size={18} className="btn-icon" />
            </a>
            <a href="#contacto" className="btn-secondary">
              <span>Contactar</span>
            </a>
          </div>
        </div>

        {/* Right Column: Interactive Tech Stack Card */}
        <div className="hero-right-col">
          <div className="tech-stack-container">
            <div className="tech-stack-header">
              <Code size={18} className="text-glow icon-cyan" />
              <h3>Stack Tecnológico</h3>
            </div>

            <div className="tech-section">
              <div className="tech-section-header">
                <Terminal size={14} className="tech-section-icon icon-purple" />
                <span className="tech-section-title">Lenguajes de Programación</span>
              </div>
              <div className="tech-tags-grid">
                {languages.map((lang, idx) => {
                  const iconUrl = getTechIcon(lang);
                  return (
                    <span key={idx} className="tech-tag-badge language-tag" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                      {iconUrl && <img src={iconUrl} alt={lang} style={{ width: '14px', height: '14px' }} />}
                      <span>{lang}</span>
                    </span>
                  );
                })}
              </div>
            </div>

            <div className="tech-section" style={{ marginTop: '1.5rem' }}>
              <div className="tech-section-header">
                <Layers size={14} className="tech-section-icon icon-cyan" />
                <span className="tech-section-title">Frameworks & Entornos</span>
              </div>
              <div className="tech-tags-grid">
                {frameworks.map((fw, idx) => {
                  const iconUrl = getTechIcon(fw);
                  return (
                    <span key={idx} className="tech-tag-badge framework-tag" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                      {iconUrl && <img src={iconUrl} alt={fw} style={{ width: '14px', height: '14px' }} />}
                      <span>{fw}</span>
                    </span>
                  );
                })}
              </div>
            </div>

            <div className="tech-section" style={{ marginTop: '1.5rem' }}>
              <div className="tech-section-header">
                <Database size={14} className="tech-section-icon icon-blue" />
                <span className="tech-section-title">Motores de Base de Datos</span>
              </div>
              <div className="tech-tags-grid">
                {databases.map((db, idx) => {
                  const iconUrl = getTechIcon(db);
                  return (
                    <span key={idx} className="tech-tag-badge database-tag" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                      {iconUrl && <img src={iconUrl} alt={db} style={{ width: '14px', height: '14px' }} />}
                      <span>{db}</span>
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
