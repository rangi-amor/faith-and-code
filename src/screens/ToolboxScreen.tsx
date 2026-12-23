import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BracketsCurly,
  Copy,
  Fingerprint,
  Key,
  MagnifyingGlass,
  Palette,
  Sparkle,
} from '@phosphor-icons/react';
import { go } from '../router';
import { useUI } from '../state/ui';

type ToolId = 'json' | 'css' | 'codec' | 'uuid' | 'regex';

function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const clean = hex.replace('#', '').trim();
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) return null;
  return {
    r: parseInt(clean.slice(0, 2), 16),
    g: parseInt(clean.slice(2, 4), 16),
    b: parseInt(clean.slice(4, 6), 16),
  };
}

export function ToolboxScreen() {
  const notify = useUI((s) => s.notify);
  const [activeTool, setActiveTool] = useState<ToolId>('json');

  // 1. JSON Studio
  const [jsonInput, setJsonInput] = useState(
    '{\n  "proyecto": "Faith & Code",\n  "pais": "Bolivia",\n  "stack": ["React", "TypeScript", "Vite", "PWA"],\n  "activo": true\n}',
  );
  const [jsonError, setJsonError] = useState<string | null>(null);

  // 2. CSS Gradient & Color converter
  const [colorA, setColorA] = useState('#f3c4dc');
  const [colorB, setColorB] = useState('#474d7a');
  const [angle, setAngle] = useState(135);

  // 3. Base64 / URL / JWT Codec
  const [codecInput, setCodecInput] = useState('Crea con propósito — Colosenses 3:23');
  const [codecMode, setCodecMode] = useState<'b64enc' | 'b64dec' | 'urlenc' | 'urldec' | 'jwt'>('b64enc');

  // 4. UUID & SHA-256 Hash
  const [uuids, setUuids] = useState<string[]>(() => [crypto.randomUUID(), crypto.randomUUID(), crypto.randomUUID()]);
  const [hashInput, setHashInput] = useState('faith-and-code-2027');
  const [sha256, setSha256] = useState('');

  // 5. Regex Tester
  const [regexPattern, setRegexPattern] = useState('([a-zA-Z0-9._-]+)@([a-zA-Z0-9.-]+\\.[a-zA-Z]{2,})');
  const [regexFlags, setRegexFlags] = useState('g');
  const [regexText, setRegexText] = useState('Contacto dev: hola@faithandcode.bo y soporte@boliviadev.org');

  const copy = async (txt: string, label = 'Copiado al portapapeles') => {
    try {
      await navigator.clipboard.writeText(txt);
      notify(label);
    } catch {
      notify('No se pudo copiar');
    }
  };

  const formatJson = (spaces: number) => {
    try {
      const parsed = JSON.parse(jsonInput);
      setJsonInput(JSON.stringify(parsed, null, spaces));
      setJsonError(null);
      notify(spaces === 0 ? 'JSON minificado' : 'JSON formateado y válido ✓');
    } catch (err) {
      setJsonError((err as Error).message);
    }
  };

  const cssCode = `background: linear-gradient(${angle}deg, ${colorA} 0%, ${colorB} 100%);`;
  const rgbA = hexToRgb(colorA);
  const rgbB = hexToRgb(colorB);

  const codecOutput = useMemo(() => {
    try {
      if (codecMode === 'b64enc') {
        return btoa(unescape(encodeURIComponent(codecInput)));
      }
      if (codecMode === 'b64dec') {
        return decodeURIComponent(escape(atob(codecInput.trim())));
      }
      if (codecMode === 'urlenc') {
        return encodeURIComponent(codecInput);
      }
      if (codecMode === 'urldec') {
        return decodeURIComponent(codecInput);
      }
      if (codecMode === 'jwt') {
        const parts = codecInput.trim().split('.');
        if (parts.length < 2) return 'Pega un token JWT válido (header.payload.signature)';
        const decodePart = (p: string) =>
          JSON.parse(decodeURIComponent(escape(atob(p.replace(/-/g, '+').replace(/_/g, '/')))));
        return JSON.stringify({ header: decodePart(parts[0]), payload: decodePart(parts[1]) }, null, 2);
      }
      return '';
    } catch (e) {
      return `Error al procesar: ${(e as Error).message}`;
    }
  }, [codecInput, codecMode]);

  const computeSha256 = async (val: string) => {
    setHashInput(val);
    const buf = new TextEncoder().encode(val);
    const hashBuf = await crypto.subtle.digest('SHA-256', buf);
    const hex = Array.from(new Uint8Array(hashBuf))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
    setSha256(hex);
  };

  const regexMatches = useMemo(() => {
    try {
      const re = new RegExp(regexPattern, regexFlags.includes('g') ? regexFlags : `${regexFlags}g`);
      return Array.from(regexText.matchAll(re)).map((m) => ({
        full: m[0],
        index: m.index ?? 0,
        groups: m.slice(1),
      }));
    } catch (e) {
      return { error: (e as Error).message };
    }
  }, [regexPattern, regexFlags, regexText]);

  return (
    <div className="fc-shell">
      <div className="fc-container">
        <nav className="fc-page-nav">
          <button type="button" className="fc-back-btn" onClick={() => go('/')}>
            <ArrowLeft size={18} />
            <span>Inicio</span>
          </button>
          <span className="fc-badge">
            <Sparkle size={14} /> Inspirado en IT-Tools · 100% Local
          </span>
        </nav>

        <div className="fc-page-title-wrap" style={{ marginBottom: '18px' }}>
          <h1>Dev Toolbox</h1>
          <p>Utilidades esenciales de desarrollo web que corren 100% en tu navegador sin enviar datos a servidores.</p>
        </div>

        <div className="fc-tabs">
          <button type="button" className={`fc-tab ${activeTool === 'json' ? 'active' : ''}`} onClick={() => setActiveTool('json')}>
            <BracketsCurly size={16} />
            <span>JSON Studio</span>
          </button>
          <button type="button" className={`fc-tab ${activeTool === 'css' ? 'active' : ''}`} onClick={() => setActiveTool('css')}>
            <Palette size={16} />
            <span>CSS &amp; Colores</span>
          </button>
          <button type="button" className={`fc-tab ${activeTool === 'codec' ? 'active' : ''}`} onClick={() => setActiveTool('codec')}>
            <Key size={16} />
            <span>Base64 · URL · JWT</span>
          </button>
          <button type="button" className={`fc-tab ${activeTool === 'uuid' ? 'active' : ''}`} onClick={() => { setActiveTool('uuid'); void computeSha256(hashInput); }}>
            <Fingerprint size={16} />
            <span>UUID &amp; SHA-256</span>
          </button>
          <button type="button" className={`fc-tab ${activeTool === 'regex' ? 'active' : ''}`} onClick={() => setActiveTool('regex')}>
            <MagnifyingGlass size={16} />
            <span>Probador Regex</span>
          </button>
        </div>

        {activeTool === 'json' && (
          <section className="fc-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
              <strong>Formateador, Validador y Minificador JSON</strong>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button type="button" className="fc-btn fc-btn-primary" onClick={() => formatJson(2)}>
                  Embellecer (2 espacios)
                </button>
                <button type="button" className="fc-btn" onClick={() => formatJson(0)}>
                  Minificar
                </button>
                <button type="button" className="fc-btn" onClick={() => copy(jsonInput, 'JSON copiado')}>
                  <Copy size={16} /> Copiar
                </button>
              </div>
            </div>
            <textarea
              className="fc-textarea fc-mono"
              style={{ minHeight: '240px' }}
              value={jsonInput}
              onChange={(e) => {
                setJsonInput(e.target.value);
                setJsonError(null);
              }}
            />
            {jsonError && (
              <p style={{ color: 'var(--danger)', marginTop: '10px', fontSize: '0.88rem', fontWeight: 600 }}>
                ⚠ JSON inválido: {jsonError}
              </p>
            )}
          </section>
        )}

        {activeTool === 'css' && (
          <section className="fc-card">
            <strong>Generador de Gradientes CSS &amp; Conversor RGB</strong>
            <div
              style={{
                height: '140px',
                borderRadius: '14px',
                margin: '14px 0',
                background: `linear-gradient(${angle}deg, ${colorA} 0%, ${colorB} 100%)`,
                boxShadow: 'inset 0 0 0 1px rgba(0,0,0,0.08)',
              }}
            />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '12px', marginBottom: '14px' }}>
              <label style={{ display: 'grid', gap: '6px', fontSize: '0.86rem' }}>
                <span>Color inicial ({colorA}) {rgbA ? `· rgb(${rgbA.r}, ${rgbA.g}, ${rgbA.b})` : ''}</span>
                <input type="color" value={colorA} onChange={(e) => setColorA(e.target.value)} style={{ width: '100%', height: '40px', border: 'none', borderRadius: '8px', cursor: 'pointer' }} />
              </label>
              <label style={{ display: 'grid', gap: '6px', fontSize: '0.86rem' }}>
                <span>Color final ({colorB}) {rgbB ? `· rgb(${rgbB.r}, ${rgbB.g}, ${rgbB.b})` : ''}</span>
                <input type="color" value={colorB} onChange={(e) => setColorB(e.target.value)} style={{ width: '100%', height: '40px', border: 'none', borderRadius: '8px', cursor: 'pointer' }} />
              </label>
              <label style={{ display: 'grid', gap: '6px', fontSize: '0.86rem' }}>
                <span>Ángulo: {angle}°</span>
                <input type="range" min={0} max={360} value={angle} onChange={(e) => setAngle(Number(e.target.value))} />
              </label>
            </div>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <input className="fc-input fc-mono" readOnly value={cssCode} />
              <button type="button" className="fc-btn fc-btn-primary" onClick={() => copy(cssCode, 'CSS copiado')}>
                <Copy size={16} /> Copiar CSS
              </button>
            </div>
          </section>
        )}

        {activeTool === 'codec' && (
          <section className="fc-card">
            <div className="fc-tabs" style={{ marginBottom: '12px' }}>
              <button type="button" className={`fc-tab ${codecMode === 'b64enc' ? 'active' : ''}`} onClick={() => setCodecMode('b64enc')}>
                Base64 Codificar
              </button>
              <button type="button" className={`fc-tab ${codecMode === 'b64dec' ? 'active' : ''}`} onClick={() => setCodecMode('b64dec')}>
                Base64 Decodificar
              </button>
              <button type="button" className={`fc-tab ${codecMode === 'urlenc' ? 'active' : ''}`} onClick={() => setCodecMode('urlenc')}>
                URL Encode
              </button>
              <button type="button" className={`fc-tab ${codecMode === 'urldec' ? 'active' : ''}`} onClick={() => setCodecMode('urldec')}>
                URL Decode
              </button>
              <button type="button" className={`fc-tab ${codecMode === 'jwt' ? 'active' : ''}`} onClick={() => setCodecMode('jwt')}>
                Inspector JWT
              </button>
            </div>
            <div style={{ display: 'grid', gap: '12px' }}>
              <textarea
                className="fc-textarea fc-mono"
                placeholder={codecMode === 'jwt' ? 'Pega aquí tu token eyJhbGciOi...' : 'Escribe el texto aquí...'}
                value={codecInput}
                onChange={(e) => setCodecInput(e.target.value)}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <strong style={{ fontSize: '0.88rem' }}>Resultado:</strong>
                <button type="button" className="fc-btn" onClick={() => copy(codecOutput)}>
                  <Copy size={15} /> Copiar resultado
                </button>
              </div>
              <textarea className="fc-textarea fc-mono" readOnly value={codecOutput} />
            </div>
          </section>
        )}

        {activeTool === 'uuid' && (
          <section className="fc-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <strong>Generador UUID v4 Criptográfico</strong>
              <button
                type="button"
                className="fc-btn fc-btn-primary"
                onClick={() => setUuids([crypto.randomUUID(), crypto.randomUUID(), crypto.randomUUID(), crypto.randomUUID()])}
              >
                Generar nuevos UUIDs
              </button>
            </div>
            <div style={{ display: 'grid', gap: '8px', marginBottom: '20px' }}>
              {uuids.map((id) => (
                <div key={id} style={{ display: 'flex', gap: '8px' }}>
                  <input className="fc-input fc-mono" readOnly value={id} />
                  <button type="button" className="fc-btn" onClick={() => copy(id, 'UUID copiado')}>
                    <Copy size={15} />
                  </button>
                </div>
              ))}
            </div>

            <strong style={{ display: 'block', marginBottom: '8px' }}>Generador Hash SHA-256 (WebCrypto)</strong>
            <input
              className="fc-input"
              placeholder="Texto para hashear..."
              value={hashInput}
              onChange={(e) => void computeSha256(e.target.value)}
              style={{ marginBottom: '10px' }}
            />
            <div style={{ display: 'flex', gap: '8px' }}>
              <input className="fc-input fc-mono" readOnly value={sha256 || 'Escribe arriba para calcular SHA-256'} />
              <button type="button" className="fc-btn" onClick={() => copy(sha256, 'Hash SHA-256 copiado')}>
                <Copy size={15} />
              </button>
            </div>
          </section>
        )}

        {activeTool === 'regex' && (
          <section className="fc-card">
            <strong style={{ display: 'block', marginBottom: '12px' }}>Probador de Expresiones Regulares (JavaScript / TypeScript)</strong>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
              <input
                className="fc-input fc-mono"
                style={{ flex: 1 }}
                placeholder="Patrón Regex"
                value={regexPattern}
                onChange={(e) => setRegexPattern(e.target.value)}
              />
              <input
                className="fc-input fc-mono"
                style={{ width: '90px' }}
                placeholder="Flags (gi)"
                value={regexFlags}
                onChange={(e) => setRegexFlags(e.target.value)}
              />
            </div>
            <textarea
              className="fc-textarea"
              value={regexText}
              onChange={(e) => setRegexText(e.target.value)}
              placeholder="Texto de prueba..."
            />
            <div style={{ marginTop: '14px' }}>
              {'error' in regexMatches ? (
                <p style={{ color: 'var(--danger)', fontSize: '0.88rem' }}>⚠ Error en Regex: {regexMatches.error}</p>
              ) : (
                <div style={{ display: 'grid', gap: '8px' }}>
                  <strong style={{ fontSize: '0.88rem' }}>Coincidencias encontradas ({regexMatches.length}):</strong>
                  {regexMatches.map((m, idx) => (
                    <div key={idx} className="fc-mono" style={{ padding: '8px 12px', borderRadius: '10px', background: 'var(--bg)', border: '1px solid var(--line)' }}>
                      <div>Match #{idx + 1} (pos {m.index}): <b>{m.full}</b></div>
                      {m.groups.length > 0 && <div style={{ color: 'var(--muted)', fontSize: '0.8rem' }}>Grupos: {JSON.stringify(m.groups)}</div>}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
