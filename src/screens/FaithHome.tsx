import { useState } from 'react';
import {
  ArrowsClockwise,
  BookOpen,
  BookmarkSimple,
  Briefcase,
  Code,
  Export,
  Gift,
  GraduationCap,
  Heart,
  Moon,
  QrCode,
  Sparkle,
  Sun,
  Target,
} from '@phosphor-icons/react';
import { go, type Route } from '../router';
import { useSettings } from '../state/settings';
import { useStudy } from '../state/study';
import { useUI } from '../state/ui';
import { shareOrCopy } from '../share';
import { appUrl } from '../link';

interface InspirationVerse {
  quote: string;
  fullText: string;
  refLabel: string;
  book: string;
  chapter: number;
  verse: number;
}

const INSPIRATIONS: InspirationVerse[] = [
  {
    quote: 'Todo lo que hagas, hazlo de corazón.',
    fullText: 'Y todo lo que hagáis, hacedlo de corazón, como para el Señor y no para los hombres.',
    refLabel: 'Colosenses 3:23',
    book: 'cl',
    chapter: 3,
    verse: 23,
  },
  {
    quote: 'Pon tus obras en manos del Señor y tus proyectos se cumplirán.',
    fullText: 'Encomienda a Jehová tus obras, y tus pensamientos serán afirmados.',
    refLabel: 'Proverbios 16:3',
    book: 'pv',
    chapter: 16,
    verse: 3,
  },
  {
    quote: 'Esfuérzate y sé valiente; Dios está contigo dondequiera que vayas.',
    fullText: 'Mira que te mando que te esfuerces y seas valiente; no temas ni desmayes, porque Jehová tu Dios estará contigo en dondequiera que vayas.',
    refLabel: 'Josué 1:9',
    book: 'js',
    chapter: 1,
    verse: 9,
  },
  {
    quote: 'Si necesitas sabiduría, pídela con fe y te será dada.',
    fullText: 'Y si alguno de vosotros tiene falta de sabiduría, pídala a Dios, el cual da a todos abundantemente y sin reproche, y le será dada.',
    refLabel: 'Santiago 1:5',
    book: 'tg',
    chapter: 1,
    verse: 5,
  },
  {
    quote: 'Que la gracia de Dios confirme cada obra de tus manos.',
    fullText: 'Sea la luz de Jehová nuestro Dios sobre nosotros, y la obra de nuestras manos confirma sobre nosotros.',
    refLabel: 'Salmos 90:17',
    book: 'sl',
    chapter: 90,
    verse: 17,
  },
  {
    quote: 'Planes de bienestar y esperanza para tu futuro.',
    fullText: 'Porque yo sé los pensamientos que tengo acerca de vosotros, dice Jehová, pensamientos de paz, y no de mal, para daros el fin que esperáis.',
    refLabel: 'Jeremías 29:11',
    book: 'jr',
    chapter: 29,
    verse: 11,
  },
];

interface ModuleCard {
  route: Route;
  title: string;
  subtitle: string;
  icon: typeof BookOpen;
  badge?: string;
}

export function FaithHome() {
  const theme = useSettings((s) => s.theme);
  const setTheme = useSettings((s) => s.set);
  const notify = useUI((s) => s.notify);

  const [verseIdx, setVerseIdx] = useState(0);
  const [savedVerses, setSavedVerses] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem('fc:saved-verses') || '[]');
    } catch {
      return [];
    }
  });
  const [imgError, setImgError] = useState(false);

  const currentVerse = INSPIRATIONS[verseIdx];
  const isBookmarked = savedVerses.includes(currentVerse.refLabel);

  const toggleTheme = () => {
    const isDark = document.documentElement.dataset.theme === 'dark';
    setTheme('theme', isDark ? 'light' : 'dark');
  };

  const nextVerse = (e: React.MouseEvent) => {
    e.stopPropagation();
    setVerseIdx((i) => (i + 1) % INSPIRATIONS.length);
  };

  const openVerseInBible = () => {
    useStudy.getState().goTo(currentVerse.book, currentVerse.chapter, currentVerse.verse);
    go('/bible');
  };

  const toggleBookmark = () => {
    let next: string[];
    if (isBookmarked) {
      next = savedVerses.filter((r) => r !== currentVerse.refLabel);
      notify('Inspiración quitada de guardados');
    } else {
      next = [...savedVerses, currentVerse.refLabel];
      // Also append to spiritual journal automatically if not already there
      try {
        const raw = JSON.parse(localStorage.getItem('fc:journal') || '[]');
        const exists = raw.some((item: { title?: string }) => item.title?.includes(currentVerse.refLabel));
        if (!exists) {
          raw.unshift({
            id: crypto.randomUUID(),
            type: 'versiculo',
            title: `Promesa guardada · ${currentVerse.refLabel}`,
            content: `"${currentVerse.fullText}" (${currentVerse.refLabel})`,
            date: new Date().toISOString().slice(0, 10),
            answered: false,
          });
          localStorage.setItem('fc:journal', JSON.stringify(raw));
        }
      } catch {}
      notify(`Guardado en tu Diario Espiritual (${currentVerse.refLabel})`);
    }
    setSavedVerses(next);
    localStorage.setItem('fc:saved-verses', JSON.stringify(next));
  };

  const handleShare = async () => {
    const res = await shareOrCopy({
      title: 'Faith & Code',
      text: `"${currentVerse.quote}" — ${currentVerse.refLabel} · Faith & Code`,
      url: appUrl(),
    });
    if (res === 'copied') notify('Enlace e inspiración copiados al portapapeles');
  };

  const modules: ModuleCard[] = [
    {
      route: '/bible',
      title: 'Mi Biblia',
      subtitle: 'Lectura y estudio',
      icon: BookOpen,
      badge: 'RVR1960 · Offline',
    },
    {
      route: '/journal',
      title: 'Mi diario espiritual',
      subtitle: 'Oraciones y gratitud',
      icon: Heart,
    },
    {
      route: '/toolbox',
      title: 'Dev Toolbox',
      subtitle: 'Herramientas de código',
      icon: Code,
      badge: 'IT-Tools',
    },
    {
      route: '/goals',
      title: 'Mis metas 2027',
      subtitle: 'Crecimiento personal',
      icon: Target,
    },
    {
      route: '/academy',
      title: 'Dev Academy',
      subtitle: 'Aprendizaje continuo',
      icon: GraduationCap,
    },
    {
      route: '/portfolio',
      title: 'Mi portafolio',
      subtitle: 'Proyectos profesionales',
      icon: Briefcase,
      badge: 'Editable',
    },
  ];

  const isDark = theme === 'dark' || (theme === 'auto' && document.documentElement.dataset.theme === 'dark');

  return (
    <div className="fc-shell">
      <div className="fc-container">
        {/* Header exacto a la imagen + acceso a sorpresa navideña y QR */}
        <header className="fc-header">
          <div className="fc-brand">
            <BookOpen size={24} weight="regular" className="fc-brand-icon" />
            <span>Faith &amp; Code</span>
          </div>
          <div className="fc-header-actions">
            <button
              type="button"
              className="fc-gift-pill"
              onClick={() => go('/christmas')}
              title="Ver tarjeta navideña y código QR"
            >
              <Gift size={17} weight="duotone" />
              <span>Tarjeta &amp; QR</span>
            </button>
            <button
              type="button"
              className="fc-icon-btn"
              onClick={toggleTheme}
              aria-label={isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
              title={isDark ? 'Modo claro' : 'Modo oscuro'}
            >
              {isDark ? <Moon size={22} weight="regular" /> : <Sun size={22} weight="regular" />}
            </button>
          </div>
        </header>

        {/* Hero Banner: Volcanes Payachatas (Parque Nacional Sajama, Bolivia) */}
        <section className="fc-hero" aria-label="Bienvenida Faith & Code">
          {!imgError ? (
            <img
              src="./sajama-bolivia.jpg"
              alt="Amanecer en los volcanes Payachatas, Parque Nacional Sajama, Bolivia"
              className="fc-hero-img"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="fc-hero-fallback" aria-hidden="true" />
          )}

          <div className="fc-hero-actions">
            <button
              type="button"
              onClick={handleShare}
              aria-label="Compartir aplicación"
              title="Compartir Faith & Code"
            >
              <Export size={18} weight="regular" />
            </button>
            <button
              type="button"
              onClick={toggleBookmark}
              aria-label="Guardar inspiración en Mi diario"
              title="Guardar versículo en Mi diario espiritual"
            >
              <BookmarkSimple size={18} weight={isBookmarked ? 'fill' : 'regular'} />
            </button>
          </div>

          <div className="fc-hero-card">
            <h1>Crea con propósito.</h1>
            <p>Un espacio para crecer en fe y talento.</p>
          </div>
        </section>

        {/* Tu inspiración del día */}
        <section className="fc-inspiration-card" onClick={openVerseInBible} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && openVerseInBible()}>
          <div className="fc-inspiration-top">
            <span className="fc-inspiration-label">Tu inspiración del día</span>
            <div className="fc-inspiration-controls">
              <button
                type="button"
                className="fc-mini-action"
                onClick={nextVerse}
                title="Ver otra promesa bíblica"
              >
                <ArrowsClockwise size={15} />
                <span>Otra promesa</span>
              </button>
            </div>
          </div>
          <h2 className="fc-inspiration-quote">{currentVerse.quote}</h2>
          <div className="fc-inspiration-foot">
            <span>Inspirado en {currentVerse.refLabel}</span>
            <span className="fc-read-link">Leer en Mi Biblia →</span>
          </div>
        </section>

        {/* Cuadrícula 2x3 idéntica al diseño propuesto */}
        <section className="fc-grid" aria-label="Módulos principales">
          {modules.map((mod) => {
            const Icon = mod.icon;
            return (
              <button
                key={mod.route}
                type="button"
                className="fc-module-card"
                onClick={() => go(mod.route)}
              >
                <div className="fc-module-top">
                  <Icon size={25} weight="regular" className="fc-module-icon" />
                  {mod.badge && <span className="fc-module-badge">{mod.badge}</span>}
                </div>
                <h3>{mod.title}</h3>
                <p>{mod.subtitle}</p>
              </button>
            );
          })}
        </section>

        {/* Tarjeta destacada de Regalo de Amigo Secreto + QR */}
        <section className="fc-christmas-banner" onClick={() => go('/christmas')} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && go('/christmas')}>
          <div className="fc-christmas-banner-left">
            <div className="fc-christmas-avatar">
              <img src="./regalo-navidad.jpg" alt="Feliz Navidad" />
            </div>
            <div>
              <strong>¡Tienes una sorpresa especial de Navidad! 🎄</strong>
              <p>Abre tu postal navideña personalizada y descarga el código QR de tu app.</p>
            </div>
          </div>
          <span className="fc-christmas-cta">
            <QrCode size={18} />
            <span>Abrir regalo</span>
          </span>
        </section>

        {/* Footer idéntico a la captura */}
        <footer className="fc-footer">
          <button type="button" className="fc-footer-link" onClick={() => go('/christmas')}>
            <Sparkle size={14} weight="fill" />
            <span>Con cariño, de tu amigo secreto (Rangi Valera) · Navidad 2026</span>
          </button>
        </footer>
      </div>
    </div>
  );
}
