import { useState } from 'react';
import {
  ArrowLeft,
  ArrowSquareOut,
  Briefcase,
  Code,
  EnvelopeSimple,
  GithubLogo,
  GraduationCap,
  LinkedinLogo,
  PencilSimple,
  Plus,
  Trash,
} from '@phosphor-icons/react';
import { go } from '../router';
import { useUI } from '../state/ui';

interface PortfolioProject {
  id: string;
  name: string;
  description: string;
  link: string;
  skills: string[];
}

interface PortfolioExperience {
  company: string;
  title: string;
  dateRange: string;
  bullets: string[];
}

interface PortfolioData {
  name: string;
  title: string;
  location: string;
  aboutMe: string;
  email: string;
  github: string;
  linkedin: string;
  skills: string[];
  projects: PortfolioProject[];
  experience: PortfolioExperience[];
  education: { school: string; degree: string; dateRange: string }[];
}

const STORAGE_KEY = 'fc:portfolio-config';

// Basado en la estructura de RyanFitzgerald/devportfolio (MIT License), adaptado en español
const DEFAULT_PORTFOLIO: PortfolioData = {
  name: 'Rebeca',
  title: 'Desarrolladora Web · Frontend & Full-Stack',
  location: 'Bolivia 🇧🇴',
  aboutMe:
    'Desarrolladora web apasionada por construir experiencias digitales limpias, accesibles y con propósito. Me encanta combinar diseño moderno, código mantenible y valores sólidos para crear soluciones que impacten positivamente a las personas.',
  email: 'hola@ejemplo.com',
  github: 'https://github.com/',
  linkedin: 'https://linkedin.com/',
  skills: ['HTML5 & CSS3', 'JavaScript', 'TypeScript', 'React', 'Tailwind CSS', 'Astro', 'Node.js', 'Git & GitHub'],
  projects: [
    {
      id: 'p-1',
      name: 'Faith & Code — Plataforma PWA Personal',
      description:
        'Aplicación progresiva (PWA) offline-first que integra estudio bíblico Reina-Valera 1960, caja de herramientas para desarrolladores, seguimiento de metas y diario personal.',
      link: '#/',
      skills: ['React 19', 'TypeScript', 'Vite PWA', 'IndexedDB'],
    },
    {
      id: 'p-2',
      name: 'Sistema Web Responsivo & UI Kit',
      description:
        'Diseño e implementación de componentes reutilizables con modo claro/oscuro, alto rendimiento en Lighthouse y experiencia móvil fluida.',
      link: 'https://github.com/',
      skills: ['Tailwind CSS', 'React', 'UI/UX'],
    },
  ],
  experience: [
    {
      company: 'Proyectos de Desarrollo Web',
      title: 'Frontend / Full-Stack Developer',
      dateRange: '2025 - Presente',
      bullets: [
        'Desarrollo de interfaces web modernas, responsivas y centradas en la experiencia del usuario.',
        'Integración de APIs REST, manejo de estado moderno y despliegue continuo con GitHub.',
      ],
    },
  ],
  education: [
    {
      school: 'Formación Profesional & Desarrollo de Software',
      degree: 'Ingeniería / Desarrollo de Aplicaciones Web',
      dateRange: 'En crecimiento continuo · 2027',
    },
  ],
};

export function PortfolioScreen() {
  const notify = useUI((s) => s.notify);
  const [data, setData] = useState<PortfolioData>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : DEFAULT_PORTFOLIO;
    } catch {
      return DEFAULT_PORTFOLIO;
    }
  });

  const [editing, setEditing] = useState(false);
  const [newSkill, setNewSkill] = useState('');
  const [projName, setProjName] = useState('');
  const [projDesc, setProjDesc] = useState('');
  const [projLink, setProjLink] = useState('');
  const [projSkills, setProjSkills] = useState('React, TypeScript');

  const save = (next: PortfolioData) => {
    setData(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  };

  const addSkill = () => {
    const s = newSkill.trim();
    if (!s || data.skills.includes(s)) return;
    save({ ...data, skills: [...data.skills, s] });
    setNewSkill('');
  };

  const removeSkill = (s: string) => {
    save({ ...data, skills: data.skills.filter((x) => x !== s) });
  };

  const addProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!projName.trim()) return;
    const proj: PortfolioProject = {
      id: crypto.randomUUID(),
      name: projName.trim(),
      description: projDesc.trim(),
      link: projLink.trim() || 'https://github.com/',
      skills: projSkills
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
    };
    save({ ...data, projects: [proj, ...data.projects] });
    setProjName('');
    setProjDesc('');
    setProjLink('');
    notify('Proyecto añadido a tu portafolio');
  };

  const removeProject = (id: string) => {
    save({ ...data, projects: data.projects.filter((p) => p.id !== id) });
  };

  return (
    <div className="fc-shell">
      <div className="fc-container">
        <nav className="fc-page-nav">
          <button type="button" className="fc-back-btn" onClick={() => go('/')}>
            <ArrowLeft size={18} />
            <span>Inicio</span>
          </button>
          <button
            type="button"
            className={`fc-btn ${editing ? 'fc-btn-primary' : ''}`}
            onClick={() => {
              setEditing((v) => !v);
              if (editing) notify('Cambios guardados en tu portafolio');
            }}
          >
            <PencilSimple size={17} />
            <span>{editing ? 'Terminar edición' : 'Personalizar portafolio'}</span>
          </button>
        </nav>

        {/* Hero estilo DevPortfolio */}
        <section
          className="fc-card"
          style={{
            padding: '32px 28px',
            background: 'linear-gradient(135deg, var(--surface) 0%, var(--surface-2) 100%)',
          }}
        >
          <span className="fc-badge" style={{ marginBottom: '12px' }}>
            {data.location} · Basado en DevPortfolio
          </span>
          {editing ? (
            <div style={{ display: 'grid', gap: '10px', marginTop: '8px' }}>
              <input
                className="fc-input"
                value={data.name}
                onChange={(e) => save({ ...data, name: e.target.value })}
                placeholder="Tu nombre"
              />
              <input
                className="fc-input"
                value={data.title}
                onChange={(e) => save({ ...data, title: e.target.value })}
                placeholder="Tu rol profesional"
              />
              <textarea
                className="fc-textarea"
                value={data.aboutMe}
                onChange={(e) => save({ ...data, aboutMe: e.target.value })}
                placeholder="Sobre ti..."
              />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '8px' }}>
                <input
                  className="fc-input"
                  value={data.email}
                  onChange={(e) => save({ ...data, email: e.target.value })}
                  placeholder="Email"
                />
                <input
                  className="fc-input"
                  value={data.github}
                  onChange={(e) => save({ ...data, github: e.target.value })}
                  placeholder="URL GitHub"
                />
                <input
                  className="fc-input"
                  value={data.linkedin}
                  onChange={(e) => save({ ...data, linkedin: e.target.value })}
                  placeholder="URL LinkedIn"
                />
              </div>
            </div>
          ) : (
            <>
              <h1 style={{ margin: '0 0 6px', fontSize: 'clamp(1.75rem, 3vw, 2.25rem)', letterSpacing: '-0.025em' }}>
                Hola, soy {data.name}
              </h1>
              <p style={{ margin: '0 0 14px', fontSize: '1.1rem', color: 'var(--accent)', fontWeight: 600 }}>
                {data.title}
              </p>
              <p style={{ margin: '0 0 20px', lineHeight: 1.65, color: 'var(--fg)', opacity: 0.9 }}>
                {data.aboutMe}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                <a href={`mailto:${data.email}`} className="fc-btn fc-btn-primary" style={{ textDecoration: 'none' }}>
                  <EnvelopeSimple size={17} /> Contactar
                </a>
                <a href={data.github} target="_blank" rel="noreferrer" className="fc-btn" style={{ textDecoration: 'none' }}>
                  <GithubLogo size={17} /> GitHub
                </a>
                <a href={data.linkedin} target="_blank" rel="noreferrer" className="fc-btn" style={{ textDecoration: 'none' }}>
                  <LinkedinLogo size={17} /> LinkedIn
                </a>
              </div>
            </>
          )}
        </section>

        {/* Habilidades Técnicas */}
        <section className="fc-card">
          <h2 style={{ margin: '0 0 12px', fontSize: '1.15rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Code size={20} color="var(--accent)" /> Tecnologías y Habilidades
          </h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {data.skills.map((skill) => (
              <span
                key={skill}
                className="fc-badge"
                style={{ padding: '6px 13px', fontSize: '0.85rem', color: 'var(--fg)' }}
              >
                {skill}
                {editing && (
                  <button
                    type="button"
                    onClick={() => removeSkill(skill)}
                    style={{ border: 'none', background: 'transparent', color: 'var(--danger)', cursor: 'pointer', marginLeft: '4px' }}
                  >
                    ×
                  </button>
                )}
              </span>
            ))}
          </div>
          {editing && (
            <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
              <input
                className="fc-input"
                placeholder="Nueva tecnología (ej. Next.js, PostgreSQL)..."
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
              />
              <button type="button" className="fc-btn" onClick={addSkill}>
                Añadir
              </button>
            </div>
          )}
        </section>

        {/* Proyectos Destacados */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '22px 0 12px' }}>
          <h2 style={{ margin: 0, fontSize: '1.22rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Briefcase size={21} color="var(--accent)" /> Proyectos Destacados
          </h2>
        </div>

        {editing && (
          <form className="fc-card" onSubmit={addProject}>
            <strong style={{ display: 'block', marginBottom: '10px' }}>Agregar nuevo proyecto</strong>
            <div style={{ display: 'grid', gap: '9px' }}>
              <input
                className="fc-input"
                placeholder="Nombre del proyecto"
                value={projName}
                onChange={(e) => setProjName(e.target.value)}
                required
              />
              <textarea
                className="fc-textarea"
                placeholder="Descripción de lo que construiste y el impacto..."
                value={projDesc}
                onChange={(e) => setProjDesc(e.target.value)}
                required
              />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                <input
                  className="fc-input"
                  placeholder="Enlace (GitHub o Demo)"
                  value={projLink}
                  onChange={(e) => setProjLink(e.target.value)}
                />
                <input
                  className="fc-input"
                  placeholder="Tecnologías separadas por coma"
                  value={projSkills}
                  onChange={(e) => setProjSkills(e.target.value)}
                />
              </div>
              <button type="submit" className="fc-btn fc-btn-primary" style={{ justifySelf: 'start' }}>
                <Plus size={16} /> Añadir proyecto
              </button>
            </div>
          </form>
        )}

        <div className="fc-grid" style={{ marginTop: 0, marginBottom: '18px' }}>
          {data.projects.map((proj) => (
            <article key={proj.id} className="fc-card" style={{ marginBottom: 0, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px' }}>
                  <h3 style={{ margin: '0 0 8px', fontSize: '1.08rem' }}>{proj.name}</h3>
                  {editing ? (
                    <button type="button" className="fc-icon-btn" style={{ width: '30px', height: '30px' }} onClick={() => removeProject(proj.id)}>
                      <Trash size={16} />
                    </button>
                  ) : (
                    <a href={proj.link} target={proj.link.startsWith('#') ? '_self' : '_blank'} rel="noreferrer" style={{ color: 'var(--accent)' }}>
                      <ArrowSquareOut size={19} />
                    </a>
                  )}
                </div>
                <p style={{ margin: '0 0 14px', fontSize: '0.9rem', color: 'var(--muted)', lineHeight: 1.55 }}>
                  {proj.description}
                </p>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {proj.skills.map((s) => (
                  <span key={s} className="fc-badge" style={{ fontSize: '0.73rem' }}>
                    {s}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* Experiencia & Formación */}
        <section className="fc-card">
          <h2 style={{ margin: '0 0 14px', fontSize: '1.15rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <GraduationCap size={21} color="var(--accent)" /> Trayectoria y Formación
          </h2>
          {data.experience.map((exp, idx) => (
            <div key={idx} style={{ marginBottom: '16px', paddingBottom: '14px', borderBottom: '1px solid var(--line)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '6px' }}>
                <strong>{exp.title} · {exp.company}</strong>
                <span style={{ fontSize: '0.84rem', color: 'var(--muted)' }}>{exp.dateRange}</span>
              </div>
              <ul style={{ margin: '8px 0 0', paddingLeft: '18px', color: 'var(--muted)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                {exp.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
          {data.education.map((edu, idx) => (
            <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '6px' }}>
              <div>
                <strong>{edu.degree}</strong>
                <div style={{ fontSize: '0.88rem', color: 'var(--muted)' }}>{edu.school}</div>
              </div>
              <span style={{ fontSize: '0.84rem', color: 'var(--muted)' }}>{edu.dateRange}</span>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
