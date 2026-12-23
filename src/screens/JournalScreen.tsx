import { useState } from 'react';
import {
  ArrowLeft,
  BookBookmark,
  CheckCircle,
  DownloadSimple,
  HandsPraying,
  Heart,
  Plus,
  Sparkle,
  Trash,
} from '@phosphor-icons/react';
import confetti from 'canvas-confetti';
import { go } from '../router';
import { useUI } from '../state/ui';

type EntryCategory = 'oracion' | 'gratitud' | 'testimonio' | 'versiculo';

interface JournalEntry {
  id: string;
  type: EntryCategory;
  title: string;
  content: string;
  date: string;
  answered: boolean;
}

const STORAGE_KEY = 'fc:journal';

const INITIAL_ENTRIES: JournalEntry[] = [
  {
    id: 'welcome-1',
    type: 'gratitud',
    title: 'Gracias Señor por un nuevo año de propósito',
    content: 'Agradecida por la vida, la familia, la fe y el talento para crear tecnología que bendiga y ayude a otras personas en este 2027.',
    date: '2026-12-24',
    answered: false,
  },
  {
    id: 'welcome-2',
    type: 'versiculo',
    title: 'Colosenses 3:23 · Mi lema para programar y vivir',
    content: '"Y todo lo que hagáis, hacedlo de corazón, como para el Señor y no para los hombres."',
    date: '2026-12-24',
    answered: true,
  },
];

const LABELS: Record<EntryCategory, { label: string; emoji: string }> = {
  oracion: { label: 'Oración', emoji: '🙏' },
  gratitud: { label: 'Gratitud', emoji: '💛' },
  testimonio: { label: 'Testimonio', emoji: '✨' },
  versiculo: { label: 'Promesa Bíblica', emoji: '📖' },
};

export function JournalScreen() {
  const notify = useUI((s) => s.notify);
  const [entries, setEntries] = useState<JournalEntry[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : INITIAL_ENTRIES;
    } catch {
      return INITIAL_ENTRIES;
    }
  });

  const [filter, setFilter] = useState<'all' | EntryCategory>('all');
  const [type, setType] = useState<EntryCategory>('oracion');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [showForm, setShowForm] = useState(false);

  const save = (next: JournalEntry[]) => {
    setEntries(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  };

  const addEntry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() && !content.trim()) return;
    const item: JournalEntry = {
      id: crypto.randomUUID(),
      type,
      title: title.trim() || LABELS[type].label,
      content: content.trim(),
      date: new Date().toISOString().slice(0, 10),
      answered: false,
    };
    save([item, ...entries]);
    setTitle('');
    setContent('');
    setShowForm(false);
    notify('Guardado en tu diario espiritual');
  };

  const toggleAnswered = (id: string) => {
    const next = entries.map((item) => {
      if (item.id !== id) return item;
      const nowAnswered = !item.answered;
      if (nowAnswered) {
        void confetti({ particleCount: 55, spread: 60, origin: { y: 0.7 } });
        notify('¡Gloria a Dios! Marcada como oración respondida ✨');
      }
      return { ...item, answered: nowAnswered };
    });
    save(next);
  };

  const removeEntry = (id: string) => {
    save(entries.filter((item) => item.id !== id));
    notify('Entrada eliminada');
  };

  const exportBackup = () => {
    const blob = new Blob([JSON.stringify(entries, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `diario-espiritual-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    notify('Respaldo descargado');
  };

  const visible = filter === 'all' ? entries : entries.filter((e) => e.type === filter);
  const answeredCount = entries.filter((e) => e.answered).length;

  return (
    <div className="fc-shell">
      <div className="fc-container">
        <nav className="fc-page-nav">
          <button type="button" className="fc-back-btn" onClick={() => go('/')}>
            <ArrowLeft size={18} />
            <span>Inicio</span>
          </button>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button type="button" className="fc-btn" onClick={exportBackup} title="Descargar copia local">
              <DownloadSimple size={17} />
              <span>Respaldo</span>
            </button>
            <button type="button" className="fc-btn fc-btn-primary" onClick={() => setShowForm((s) => !s)}>
              <Plus size={17} weight="bold" />
              <span>Nueva nota</span>
            </button>
          </div>
        </nav>

        <div className="fc-page-title-wrap" style={{ marginBottom: '18px' }}>
          <h1>Mi diario espiritual</h1>
          <p>
            Tus oraciones, motivos de gratitud y promesas quedan guardados de forma privada en tu dispositivo ({entries.length} registros · {answeredCount} respondidos).
          </p>
        </div>

        {showForm && (
          <form className="fc-card" onSubmit={addEntry}>
            <div className="fc-tabs" style={{ marginBottom: '12px' }}>
              {(Object.keys(LABELS) as EntryCategory[]).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`fc-tab ${type === cat ? 'active' : ''}`}
                  onClick={() => setType(cat)}
                >
                  <span>{LABELS[cat].emoji}</span>
                  <span>{LABELS[cat].label}</span>
                </button>
              ))}
            </div>
            <div style={{ display: 'grid', gap: '10px' }}>
              <input
                className="fc-input"
                placeholder="Título o motivo (ej. Sabiduría para mi nuevo proyecto web)"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
              <textarea
                className="fc-textarea"
                placeholder="Escribe tu oración, agradecimiento o reflexión personal..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                required
              />
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
                <button type="button" className="fc-btn" onClick={() => setShowForm(false)}>
                  Cancelar
                </button>
                <button type="submit" className="fc-btn fc-btn-primary">
                  Guardar en mi diario
                </button>
              </div>
            </div>
          </form>
        )}

        <div className="fc-tabs">
          <button type="button" className={`fc-tab ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>
            <Heart size={15} />
            <span>Todos ({entries.length})</span>
          </button>
          <button type="button" className={`fc-tab ${filter === 'oracion' ? 'active' : ''}`} onClick={() => setFilter('oracion')}>
            <HandsPraying size={15} />
            <span>Oraciones</span>
          </button>
          <button type="button" className={`fc-tab ${filter === 'gratitud' ? 'active' : ''}`} onClick={() => setFilter('gratitud')}>
            <Sparkle size={15} />
            <span>Gratitud</span>
          </button>
          <button type="button" className={`fc-tab ${filter === 'versiculo' ? 'active' : ''}`} onClick={() => setFilter('versiculo')}>
            <BookBookmark size={15} />
            <span>Promesas</span>
          </button>
        </div>

        {visible.length === 0 ? (
          <div className="fc-card" style={{ textAlign: 'center', padding: '38px 20px' }}>
            <p style={{ color: 'var(--muted)', margin: 0 }}>Aún no hay notas en esta categoría. ¡Escribe tu primera reflexión arriba!</p>
          </div>
        ) : (
          visible.map((item) => (
            <article key={item.id} className="fc-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px', marginBottom: '8px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                  <span className="fc-badge">
                    {LABELS[item.type].emoji} {LABELS[item.type].label}
                  </span>
                  <span style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>{item.date}</span>
                  {item.answered && (
                    <span className="fc-badge" style={{ borderColor: 'var(--accent)', color: 'var(--accent)' }}>
                      ✨ Respondida
                    </span>
                  )}
                </div>
                <div style={{ display: 'flex', gap: '6px' }}>
                  <button
                    type="button"
                    className="fc-icon-btn"
                    style={{ width: '32px', height: '32px', color: item.answered ? 'var(--accent)' : 'var(--muted)' }}
                    onClick={() => toggleAnswered(item.id)}
                    title={item.answered ? 'Desmarcar como respondida' : 'Marcar como oración respondida'}
                  >
                    <CheckCircle size={20} weight={item.answered ? 'fill' : 'regular'} />
                  </button>
                  <button
                    type="button"
                    className="fc-icon-btn"
                    style={{ width: '32px', height: '32px' }}
                    onClick={() => removeEntry(item.id)}
                    title="Eliminar entrada"
                  >
                    <Trash size={18} />
                  </button>
                </div>
              </div>
              <h3 style={{ margin: '4px 0 8px', fontSize: '1.1rem' }}>{item.title}</h3>
              <p style={{ margin: 0, lineHeight: 1.6, whiteSpace: 'pre-wrap', color: 'var(--fg)', opacity: 0.92 }}>{item.content}</p>
            </article>
          ))
        )}
      </div>
    </div>
  );
}
