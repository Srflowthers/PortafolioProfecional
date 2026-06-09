import { Briefcase, Calendar, Code2 } from 'lucide-react';
import { getTechIcon } from '../utils/techIcons';

interface ExperienceItem {
  id: number;
  role: string;
  company: string;
  period: string;
  description: string[];
  tags: string[];
}

export const Experience = () => {
  const experienceList: ExperienceItem[] = [
    {
      id: 1,
      role: 'Desarrollador Full Stack y QA (Práctica Profesional)',
      company: 'HazloÁgil | Santiago, Chile',
      period: 'Marzo 2026 – Mayo 2026',
      description: [
        'Participé en el desarrollo y mantenimiento de aplicaciones frontend y backend, resolviendo incidencias de integración, visualización de datos y mejoras funcionales.',
        'Colaboré en procesos de QA, identificando y documentando errores antes de su paso a producción.',
        'Diseñé la base de un flujo multi-etapa utilizando n8n, Strapi como base de datos y herramientas de agente MCP (Model Context Protocol) para filtrar y preparar requerimientos de Jira.',
      ],
      tags: ['React', 'Next.js', 'API REST', 'QA', 'Jira', 'n8n', 'Strapi', 'Agentes MCP', 'Git'],
    },
    {
      id: 2,
      role: 'Desarrollador Full Stack',
      company: 'Proyecto "Art-Otavalo" | San Javier, Chile',
      period: 'Febrero 2025 – Marzo 2025',
      description: [
        'Desarrollé una aplicación móvil de gestión de inventario para una tienda de ropa colegial, participando en todo el ciclo de vida del software.',
        'Implementé la administración de stock por temporada, tallas y colores, facilitando la planificación de reposición mediante análisis histórico de inventario.',
      ],
      tags: ['React Native', 'JavaScript', 'SQLite', 'Mobile'],
    },
    {
      id: 3,
      role: 'Desarrollador Full Stack',
      company: 'Proyecto Portafolio "Ultravioleta" | San Javier, Chile',
      period: 'Enero 2025 – Noviembre 2025',
      description: [
        'Desarrollé este sistema Full Stack bajo metodologías ágiles, abarcando desde la toma de requerimientos iniciales hasta el despliegue final.',
        'Construí un software web de gestión integral para una tienda de ropa con módulos de control de inventario por tallas, histórico de ventas y reportes de stock.',
      ],
      tags: ['PHP', 'Laravel', 'MySQL', 'JavaScript', 'HTML5', 'CSS3'],
    },
    {
      id: 4,
      role: 'Desarrollador Full Stack',
      company: 'Todoingco | Talca, Chile',
      period: 'Febrero 2024 – Septiembre 2024',
      description: [
        'Participé en el mantenimiento y mejora continua de sistemas web, desarrollando soluciones frontend y backend e integrando APIs REST para optimizar procesos.',
        'Actualicé funcionalidades y aseguré la correcta adaptación de la plataforma a las necesidades y requerimientos específicos de los clientes.',
      ],
      tags: ['PHP', 'Laravel', 'MySQL', 'API REST', 'JavaScript', 'HTML5', 'CSS3'],
    },
  ];

  return (
    <section id="experiencia" className="experience-section">
      <div className="section-header">
        <h2 className="section-title">Experiencia Profesional</h2>
        <p className="section-subtitle">
          Mi trayectoria estructurando soluciones digitales robustas y de alto impacto.
        </p>
      </div>

      <div className="experience-timeline">
        {experienceList.map((exp) => (
          <div key={exp.id} className="timeline-item">
            <div className="timeline-dot-wrapper">
              <div className="timeline-dot">
                <Briefcase size={16} />
              </div>
              <div className="timeline-line"></div>
            </div>

            <div className="timeline-content">
              <div className="window-header-bar">
                <div className="window-dots">
                  <span className="window-dot dot-red"></span>
                  <span className="window-dot dot-yellow"></span>
                  <span className="window-dot dot-green"></span>
                </div>
                <span className="window-title">{exp.company.split('|')[0].trim()}</span>
              </div>

              <div className="timeline-header">
                <div>
                  <h3 className="role-title">{exp.role}</h3>
                  <span className="company-name">{exp.company}</span>
                </div>
                <div className="period-badge">
                  <Calendar size={14} />
                  <span>{exp.period}</span>
                </div>
              </div>

              <ul className="responsibility-list">
                {exp.description.map((bullet, idx) => (
                  <li key={idx}>{bullet}</li>
                ))}
              </ul>

              <div className="experience-tags">
                <div className="tags-label">
                  <Code2 size={12} />
                  <span>Tecnologías:</span>
                </div>
                <div className="tags-container">
                  {exp.tags.map((tag, idx) => {
                    const iconUrl = getTechIcon(tag);
                    return (
                      <span key={idx} className="experience-tag" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                        {iconUrl && <img src={iconUrl} alt={tag} style={{ width: '12px', height: '12px' }} />}
                        <span>{tag}</span>
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
