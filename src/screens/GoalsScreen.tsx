import { useState } from 'react';
import { ArrowLeft, CheckSquare, Plus, Square, Target, Trash, Trophy } from '@phosphor-icons/react';
import confetti from 'canvas-confetti';
import { go } from '../router';
import { useUI } from '../state/ui';

interface GoalStep {
  id: string;
  text: string;
  done: boolean;
}

interface GoalItem {
  id: string;
  category: 'Fe' | 'Desarrollo Web' | 'Proyectos' | 'Personal';
  title: string;
  steps: GoalStep[];
}

const STORAGE_KEY = 'fc:goals-2027';

const INITIAL_GOALS: GoalItem[] = [
  {
    id: 'g-1',
    category: 'Fe',
    title: 'Constancia espiritual y estudio bíblico en 2027',
    steps: [
      { id: 's-1', text: 'Completar un plan de lectura del Nuevo Testamento en Mi Biblia', done: true },
      { id: 's-2', text: 'Registrar motivos de gratitud semanales en Mi diario espiritual', done: false },
      { id: 's-3', text: 'Memorizar 12 promesas bíblicas clave (1 por mes)', done: false },
    ],
  },
  {
    id: 'g-2',
    category: 'Desarrollo Web',
    title: 'Subir de nivel como Desarrolladora Web Full-Stack',
    steps: [
      { id: 's-4', text: 'Dominar React + TypeScript con arquitectura limpia', done: true },
      { id: 's-5', text: 'Desplegar 3 aplicaciones modernas en producción con CI/CD', done: false },
      { id: 's-6', text: 'Actualizar y publicar Mi Portafolio profesional', done: false },
    ],
  },
  {
    id: 'g-3',
    category: 'Proyectos',
    title: 'Crear un proyecto tecnológico con impacto positivo',
    steps: [
      { id: 's-7', text: 'Diseñar prototipo UI/UX enfocado en ayudar a mi comunidad', done: false },
      { id: 's-8', text: 'Publicar código open-source en mi GitHub', done: false },
    ],
  },
];

export function GoalsScreen() {
  const notify = useUI((s) => s.notify);
  const [goals, setGoals] = useState<GoalItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : INITIAL_GOALS;
    } catch {
      return INITIAL_GOALS;
    }
  });

  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<GoalItem['category']>('Desarrollo Web');
  const [newStepInputs, setNewStepInputs] = useState<Record<string, string>>({});

  const save = (next: GoalItem[]) => {
    setGoals(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  };

  const addGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const g: GoalItem = {
      id: crypto.randomUUID(),
      category: newCategory,
      title: newTitle.trim(),
      steps: [{ id: crypto.randomUUID(), text: 'Primer paso clave hacia esta meta', done: false }],
    };
    save([g, ...goals]);
    setNewTitle('');
    notify('Nueva meta 2027 agregada');
  };

  const toggleStep = (goalId: string, stepId: string) => {
    const next = goals.map((g) => {
      if (g.id !== goalId) return g;
      const steps = g.steps.map((s) => (s.id === stepId ? { ...s, done: !s.done } : s));
      const allDone = steps.length > 0 && steps.every((s) => s.done);
      const wasDone = g.steps.length > 0 && g.steps.every((s) => s.done);
      if (allDone && !wasDone) {
        void confetti({ particleCount: 80, spread: 70, origin: { y: 0.65 } });
        notify('🎉 ¡Meta 2027 completada! Sigue brillando.');
      }
      return { ...g, steps };
    });
    save(next);
  };

  const addStep = (goalId: string) => {
    const txt = (newStepInputs[goalId] || '').trim();
    if (!txt) return;
    const next = goals.map((g) =>
      g.id === goalId ? { ...g, steps: [...g.steps, { id: crypto.randomUUID(), text: txt, done: false }] } : g,
    );
    save(next);
    setNewStepInputs((prev) => ({ ...prev, [goalId]: '' }));
  };

  const deleteGoal = (goalId: string) => {
    save(goals.filter((g) => g.id !== goalId));
    notify('Meta eliminada');
  };

  const totalSteps = goals.reduce((acc, g) => acc + g.steps.length, 0);
  const doneSteps = goals.reduce((acc, g) => acc + g.steps.filter((s) => s.done).length, 0);
  const overallPct = totalSteps ? Math.round((doneSteps / totalSteps) * 100) : 0;

  return (
    <div className="fc-shell">
      <div className="fc-container">
        <nav className="fc-page-nav">
          <button type="button" className="fc-back-btn" onClick={() => go('/')}>
            <ArrowLeft size={18} />
            <span>Inicio</span>
          </button>
          <span className="fc-badge">
            <Trophy size={15} /> {overallPct}% avance global 2027
          </span>
        </nav>

        <div className="fc-page-title-wrap" style={{ marginBottom: '18px' }}>
          <h1>Mis metas 2027</h1>
          <p>Planifica con visión, constancia y propósito cada paso de tu año.</p>
        </div>

        <div className="fc-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.9rem', fontWeight: 600 }}>
            <span>Progreso general 2027</span>
            <span>
              {doneSteps} de {totalSteps} hitos completados ({overallPct}%)
            </span>
          </div>
          <div className="fc-progress-track">
            <div className="fc-progress-fill" style={{ width: `${overallPct}%` }} />
          </div>
        </div>

        <form className="fc-card" onSubmit={addGoal} style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <select
            className="fc-select"
            style={{ width: 'auto', minWidth: '155px' }}
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value as GoalItem['category'])}
          >
            <option value="Fe">🙏 Fe</option>
            <option value="Desarrollo Web">💻 Desarrollo Web</option>
            <option value="Proyectos">🚀 Proyectos</option>
            <option value="Personal">🌱 Personal</option>
          </select>
          <input
            className="fc-input"
            style={{ flex: 1, minWidth: '210px' }}
            placeholder="Agregar nueva meta para 2027..."
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
          />
          <button type="submit" className="fc-btn fc-btn-primary">
            <Plus size={17} weight="bold" />
            <span>Crear meta</span>
          </button>
        </form>

        {goals.map((goal) => {
          const done = goal.steps.filter((s) => s.done).length;
          const pct = goal.steps.length ? Math.round((done / goal.steps.length) * 100) : 0;
          return (
            <section key={goal.id} className="fc-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '10px' }}>
                <div>
                  <span className="fc-badge" style={{ marginBottom: '8px' }}>
                    <Target size={13} /> {goal.category} · {pct}%
                  </span>
                  <h3 style={{ margin: '0 0 10px', fontSize: '1.12rem' }}>{goal.title}</h3>
                </div>
                <button
                  type="button"
                  className="fc-icon-btn"
                  style={{ width: '32px', height: '32px' }}
                  onClick={() => deleteGoal(goal.id)}
                  title="Eliminar meta"
                >
                  <Trash size={17} />
                </button>
              </div>

              <div className="fc-progress-track" style={{ height: '7px', marginBottom: '14px' }}>
                <div className="fc-progress-fill" style={{ width: `${pct}%` }} />
              </div>

              <div style={{ display: 'grid', gap: '8px', marginBottom: '12px' }}>
                {goal.steps.map((step) => (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => toggleStep(goal.id, step.id)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      textAlign: 'left',
                      padding: '9px 12px',
                      borderRadius: '11px',
                      border: '1px solid var(--line)',
                      background: 'var(--bg)',
                      color: 'var(--fg)',
                      cursor: 'pointer',
                      textDecoration: step.done ? 'line-through' : 'none',
                      opacity: step.done ? 0.68 : 1,
                    }}
                  >
                    {step.done ? (
                      <CheckSquare size={20} weight="fill" color="var(--accent)" />
                    ) : (
                      <Square size={20} color="var(--muted)" />
                    )}
                    <span style={{ fontSize: '0.92rem' }}>{step.text}</span>
                  </button>
                ))}
              </div>

              <div style={{ display: 'flex', gap: '8px' }}>
                <input
                  className="fc-input"
                  placeholder="Añadir paso o sub-objetivo..."
                  value={newStepInputs[goal.id] || ''}
                  onChange={(e) => setNewStepInputs((prev) => ({ ...prev, [goal.id]: e.target.value }))}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      addStep(goal.id);
                    }
                  }}
                />
                <button type="button" className="fc-btn" onClick={() => addStep(goal.id)}>
                  Añadir
                </button>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
