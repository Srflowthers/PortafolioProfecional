import type { ReactNode } from 'react';
import { Smartphone, Globe, Cpu, ArrowUpRight } from 'lucide-react';
import { getTechIcon } from '../utils/techIcons';

interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  tags: string[];
  icon: ReactNode;
  link: string;
}

export const Projects = () => {
  const projectsList: Project[] = [
    {
      id: 1,
      title: 'Proyecto "Art-Otavalo"',
      category: 'Desarrollo Móvil',
      description:
        'Aplicación móvil de gestión de inventario para una tienda de ropa colegial, permitiendo administrar stock por temporadas, tallas y colores, facilitando la reposición.',
      tags: ['React Native', 'Capacitor', 'JavaScript', 'SQLite', 'Mobile'],
      icon: <Smartphone className="project-icon-svg" />,
      link: '#',
    },
    {
      id: 2,
      title: 'Sistema "Ultravioleta"',
      category: 'Desarrollo Web & Full Stack',
      description:
        'Software web de gestión integral para una tienda de ropa con control de inventario detallado por tallas, historial de ventas integradas y reportes avanzados de stock.',
      tags: ['PHP', 'Laravel', 'MySQL', 'JavaScript', 'HTML5', 'CSS3'],
      icon: <Globe className="project-icon-svg" />,
      link: '#',
    },
    {
      id: 3,
      title: 'Filtro de Requerimientos Jira & IA',
      category: 'Backend & Inteligencia Artificial',
      description:
        'Diseño y estructuración de un flujo multi-etapa que filtra y prepara requerimientos de Jira para ser procesados autónomamente por un agente de Inteligencia Artificial.',
      tags: ['Python', 'n8n', 'Jira API', 'OpenAI', 'Agentes IA'],
      icon: <Cpu className="project-icon-svg" />,
      link: '#',
    },
  ];

  return (
    <section id="proyectos" className="projects-section">
      <div className="section-header">
        <h2 className="section-title">Proyectos Personales</h2>
        <p className="section-subtitle">
          Desarrollos independientes y aplicaciones prácticas diseñadas con enfoque lógico.
        </p>
      </div>

      <div className="projects-grid">
        {projectsList.map((project) => (
          <div key={project.id} className="project-card">
            <div className="project-card-header">
              <div className="project-card-icon">{project.icon}</div>
              <span className="project-card-category">{project.category}</span>
            </div>

            <h3 className="project-card-title">{project.title}</h3>
            <p className="project-card-description">{project.description}</p>

            <div className="project-card-tags">
              {project.tags.map((tag, idx) => {
                const iconUrl = getTechIcon(tag);
                return (
                  <span key={idx} className="project-tag" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                    {iconUrl && <img src={iconUrl} alt={tag} style={{ width: '12px', height: '12px' }} />}
                    <span>{tag}</span>
                  </span>
                );
              })}
            </div>

            <a
              href={project.link}
              className="project-link"
              onClick={(e) => e.preventDefault()}
            >
              <span>Ver detalles</span>
              <ArrowUpRight size={16} />
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};
