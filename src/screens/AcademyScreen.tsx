import { useState } from 'react';
import {
  ArrowLeft,
  ArrowSquareOut,
  BookOpenText,
  CheckCircle,
  Circle,
  GraduationCap,
} from '@phosphor-icons/react';
import { go } from '../router';

interface Topic {
  id: string;
  title: string;
  detail: string;
}

interface ModuleTrack {
  name: string;
  badge: string;
  topics: Topic[];
}

const ROADMAP: ModuleTrack[] = [
  {
    name: '1. Interfaces Modernas & Diseño Web',
    badge: 'Frontend Base',
    topics: [
      { id: 'ac-1', title: 'HTML5 Semántico, SEO y Accesibilidad (a11y)', detail: 'Estructura limpia, ARIA roles y buenas prácticas web.' },
      { id: 'ac-2', title: 'CSS Grid, Flexbox y Diseño Responsivo Mobile-First', detail: 'Layouts adaptables, variables CSS y modo oscuro.' },
      { id: 'ac-3', title: 'Tailwind CSS & Sistemas de Componentes', detail: 'Estilizado ágil y consistente para aplicaciones reales.' },
    ],
  },
  {
    name: '2. JavaScript Avanzado & TypeScript',
    badge: 'Lenguaje Core',
    topics: [
      { id: 'ac-4', title: 'JavaScript Moderno (ES2025+), Promesas y Fetch API', detail: 'Asincronía, módulos ES, manipulación inmutable de datos.' },
      { id: 'ac-5', title: 'TypeScript Estricto en Proyectos Reales', detail: 'Interfaces, tipos genéricos, narrowing y seguridad en compilación.' },
    ],
  },
  {
    name: '3. React, Astro & Aplicaciones Offline (PWA)',
    badge: 'Arquitectura',
    topics: [
      { id: 'ac-6', title: 'React 19: Hooks, Estado Global (Zustand) y Rendimiento', detail: 'La misma arquitectura que impulsa esta app Faith & Code.' },
      { id: 'ac-7', title: 'Astro para Portafolios y Sitios Ultrarrápidos', detail: 'Arquitectura de islas con cero JS innecesario.' },
      { id: 'ac-8', title: 'Progressive Web Apps (Service Workers & IndexedDB)', detail: 'Aplicaciones instalables en móvil que funcionan sin internet.' },
    ],
  },
  {
    name: '4. Git, Backend APIs & Despliegue Profesional',
    badge: 'Full-Stack',
    topics: [
      { id: 'ac-9', title: 'Git, GitHub Actions & CI/CD Automatizado', detail: 'Flujos de ramas, Pull Requests y publicación continua en GitHub Pages.' },
      { id: 'ac-10', title: 'APIs REST, Node.js y Bases de Datos SQL / NoSQL', detail: 'Autenticación, validación de esquemas y seguridad.' },
    ],
  },
];

const RESOURCES = [
  {
    name: 'MDN Web Docs (Español)',
    desc: 'Documentación oficial y guías completas de HTML, CSS y JavaScript.',
    url: 'https://developer.mozilla.org/es/',
  },
  {
    name: 'Roadmap.sh — Rutas Interactivas',
    desc: 'Mapas visuales actualizados para Frontend, Full-Stack, React y TypeScript.',
    url: 'https://roadmap.sh/',
  },
  {
    name: 'React Docs Oficial (es.react.dev)',
    desc: 'Guía moderna interactiva con ejemplos prácticos de React.',
    url: 'https://es.react.dev/',
  },
  {
    name: 'Astro Docs (Español)',
    desc: 'Aprende a construir sitios y portafolios veloces con Astro.',
    url: 'https://docs.astro.build/es/',
  },
  {
    name: 'web.dev por Google',
    desc: 'Cursos gratuitos de rendimiento, accesibilidad, CSS moderno y PWAs.',
    url: 'https://web.dev/?hl=es',
  },
  {
    name: 'FreeCodeCamp en Español',
    desc: 'Certificaciones prácticas gratuitas de desarrollo web y algoritmos.',
    url: 'https://www.freecodecamp.org/espanol/',
  },
];

const STORAGE_KEY = 'fc:academy-done';

export function AcademyScreen() {
  const [completed, setCompleted] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '["ac-1","ac-2"]');
    } catch {
      return ['ac-1', 'ac-2'];
    }
  });

  const toggle = (id: string) => {
    const next = completed.includes(id) ? completed.filter((x) => x !== id) : [...completed, id];
    setCompleted(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  };

  const total = ROADMAP.reduce((acc, m) => acc + m.topics.length, 0);
  const pct = Math.round((completed.length / total) * 100);

  return (
    <div className="fc-shell">
      <div className="fc-container">
        <nav className="fc-page-nav">
          <button type="button" className="fc-back-btn" onClick={() => go('/')}>
            <ArrowLeft size={18} />
            <span>Inicio</span>
          </button>
          <span className="fc-badge">
            <GraduationCap size={15} /> {completed.length}/{total} temas ({pct}%)
          </span>
        </nav>

        <div className="fc-page-title-wrap" style={{ marginBottom: '18px' }}>
          <h1>Dev Academy</h1>
          <p>Ruta interactiva de aprendizaje continuo en Desarrollo Web para tu 2027.</p>
        </div>

        <div className="fc-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.9rem', fontWeight: 600 }}>
            <span>Tu avance en la ruta Web Developer</span>
            <span>{pct}% completado</span>
          </div>
          <div className="fc-progress-track">
            <div className="fc-progress-fill" style={{ width: `${pct}%` }} />
          </div>
        </div>

        {ROADMAP.map((track) => (
          <section key={track.name} className="fc-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', gap: '8px', flexWrap: 'wrap' }}>
              <h3 style={{ margin: 0, fontSize: '1.1rem' }}>{track.name}</h3>
              <span className="fc-badge">{track.badge}</span>
            </div>
            <div style={{ display: 'grid', gap: '9px' }}>
              {track.topics.map((topic) => {
                const isDone = completed.includes(topic.id);
                return (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => toggle(topic.id)}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '11px',
                      textAlign: 'left',
                      padding: '12px 14px',
                      borderRadius: '12px',
                      border: '1px solid var(--line)',
                      background: 'var(--bg)',
                      color: 'var(--fg)',
                      cursor: 'pointer',
                    }}
                  >
                    <span style={{ marginTop: '2px' }}>
                      {isDone ? (
                        <CheckCircle size={21} weight="fill" color="var(--accent)" />
                      ) : (
                        <Circle size={21} color="var(--muted)" />
                      )}
                    </span>
                    <div>
                      <strong style={{ display: 'block', fontSize: '0.94rem', textDecoration: isDone ? 'line-through' : 'none', opacity: isDone ? 0.72 : 1 }}>
                        {topic.title}
                      </strong>
                      <span style={{ fontSize: '0.84rem', color: 'var(--muted)' }}>{topic.detail}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        ))}

        <h2 style={{ fontSize: '1.25rem', margin: '24px 0 12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <BookOpenText size={22} /> Biblioteca gratuita recomendada
        </h2>
        <div className="fc-grid" style={{ marginTop: 0 }}>
          {RESOURCES.map((res) => (
            <a
              key={res.url}
              href={res.url}
              target="_blank"
              rel="noreferrer"
              className="fc-module-card"
              style={{ textDecoration: 'none' }}
            >
              <div className="fc-module-top" style={{ marginBottom: '8px' }}>
                <strong style={{ fontSize: '1rem', color: 'var(--fg)' }}>{res.name}</strong>
                <ArrowSquareOut size={18} color="var(--accent)" />
              </div>
              <p style={{ margin: 0, fontSize: '0.88rem' }}>{res.desc}</p>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
