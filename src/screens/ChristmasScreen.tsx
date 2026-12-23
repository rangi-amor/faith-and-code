import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Confetti,
  Copy,
  DownloadSimple,
  Gift,
  Heart,
  QrCode,
  Sparkle,
} from '@phosphor-icons/react';
import confetti from 'canvas-confetti';
import QRCode from 'qrcode';
import { go } from '../router';
import { appUrl } from '../link';
import { useUI } from '../state/ui';

export function ChristmasScreen() {
  const notify = useUI((s) => s.notify);
  const [qrUrl, setQrUrl] = useState(() => appUrl());
  const [qrDataUrl, setQrDataUrl] = useState<string>('');

  useEffect(() => {
    // Gentle celebratory confetti on opening the Christmas gift
    void confetti({
      particleCount: 70,
      spread: 75,
      origin: { y: 0.6 },
      colors: ['#d4af37', '#b4443a', '#ffffff', '#7c5632'],
    });
  }, []);

  useEffect(() => {
    let active = true;
    const target = qrUrl.trim() || appUrl();
    QRCode.toDataURL(target, {
      width: 520,
      margin: 2,
      color: {
        dark: '#352a1e',
        light: '#fbf9f5',
      },
      errorCorrectionLevel: 'H',
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, [qrUrl]);

  const celebrate = () => {
    void confetti({
      particleCount: 110,
      spread: 90,
      origin: { y: 0.55 },
      colors: ['#d4af37', '#c53030', '#2f855a', '#ffffff'],
    });
  };

  const downloadPrintableQrCard = async () => {
    if (!qrDataUrl) return;
    const canvas = document.createElement('canvas');
    canvas.width = 800;
    canvas.height = 1000;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Warm cream background card
    ctx.fillStyle = '#f3eee4';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Inner bordered card
    ctx.fillStyle = '#fbf9f5';
    ctx.strokeStyle = '#d8cbb8';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.roundRect(48, 48, 704, 904, 36);
    ctx.fill();
    ctx.stroke();

    // Header texts
    ctx.fillStyle = '#7c5632';
    ctx.font = '600 24px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('🎄 REGALO ESPECIAL · NAVIDAD 2026 🎄', 400, 125);

    ctx.fillStyle = '#352a1e';
    ctx.font = 'bold 46px system-ui, sans-serif';
    ctx.fillText('Faith & Code', 400, 190);

    ctx.fillStyle = '#836c53';
    ctx.font = '400 24px system-ui, sans-serif';
    ctx.fillText('Crea con propósito · Fe, código y talento', 400, 235);

    // Draw QR image in center
    const img = new Image();
    img.src = qrDataUrl;
    await new Promise((resolve) => {
      img.onload = resolve;
    });
    ctx.drawImage(img, 160, 280, 480, 480);

    // Footer dedication
    ctx.fillStyle = '#352a1e';
    ctx.font = '600 24px system-ui, sans-serif';
    ctx.fillText('Escanea para abrir tu aplicación personal', 400, 820);

    ctx.fillStyle = '#836c53';
    ctx.font = 'italic 22px Georgia, serif';
    ctx.fillText('Con cariño, de parte de tu amigo secreto: Rangi Valera', 400, 870);

    ctx.fillStyle = '#9c866e';
    ctx.font = '400 17px monospace';
    const shortUrl = qrUrl.length > 56 ? `${qrUrl.slice(0, 53)}...` : qrUrl;
    ctx.fillText(shortUrl, 400, 915);

    const link = document.createElement('a');
    link.download = 'QR-Regalo-Faith-and-Code.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
    notify('¡Tarjeta QR lista y descargada en PNG!');
  };

  return (
    <div className="fc-shell">
      <div className="fc-container">
        <nav className="fc-page-nav">
          <button type="button" className="fc-back-btn" onClick={() => go('/')}>
            <ArrowLeft size={18} />
            <span>Ir a Faith &amp; Code</span>
          </button>
          <button type="button" className="fc-btn fc-btn-primary" onClick={celebrate}>
            <Confetti size={18} />
            <span>¡Feliz Navidad!</span>
          </button>
        </nav>

        {/* Postal Navideña Principal */}
        <section
          className="fc-card"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
            gap: '26px',
            alignItems: 'center',
            padding: '26px',
          }}
        >
          <div
            style={{
              borderRadius: '18px',
              overflow: 'hidden',
              boxShadow: '0 14px 36px rgba(53, 42, 30, 0.2)',
              border: '3px solid rgba(212, 175, 55, 0.45)',
            }}
          >
            <img
              src="./regalo-navidad.jpg"
              alt="¡Feliz Navidad! Salud, paz y prosperidad. De parte de Rangi Valera"
              style={{ display: 'block', width: '100%', height: 'auto' }}
            />
          </div>

          <div>
            <span className="fc-badge" style={{ marginBottom: '12px', color: 'var(--accent)', borderColor: 'var(--accent)' }}>
              <Gift size={14} weight="fill" /> Amigo Secreto · Navidad 2026
            </span>
            <h1 style={{ margin: '0 0 12px', fontSize: 'clamp(1.5rem, 2.8vw, 2rem)', lineHeight: 1.2 }}>
              ¡Feliz Navidad y un extraordinario 2027!
            </h1>
            <p style={{ lineHeight: 1.7, color: 'var(--fg)', opacity: 0.92, marginBottom: '14px' }}>
              Quise regalarte algo diferente, pensado especialmente para ti: un espacio digital propio donde se unen tus dos grandes pasiones: <strong>tu fe en Dios y tu talento en el desarrollo web</strong>.
            </p>
            <p style={{ lineHeight: 1.7, color: 'var(--fg)', opacity: 0.92, marginBottom: '16px' }}>
              Aquí tienes tu <strong>Biblia offline en español</strong>, tu <strong>diario espiritual</strong>, tus <strong>herramientas de código</strong>, tus <strong>metas para 2027</strong> y tu propio <strong>portafolio editable</strong> con código abierto para que lo hagas crecer todo lo que quieras.
            </p>
            <div
              style={{
                padding: '14px 16px',
                borderRadius: '14px',
                background: 'var(--bg)',
                borderLeft: '4px solid var(--accent)',
                marginBottom: '16px',
              }}
            >
              <p style={{ margin: 0, fontStyle: 'italic', fontFamily: 'var(--font-serif)', fontSize: '0.96rem' }}>
                “Y todo lo que hagáis, hacedlo de corazón, como para el Señor y no para los hombres.”
              </p>
              <small style={{ color: 'var(--muted)', fontWeight: 600 }}>— Colosenses 3:23</small>
            </div>
            <p style={{ margin: 0, fontWeight: 650, color: 'var(--accent)', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Heart size={18} weight="fill" /> Con mucho cariño, salud, paz y prosperidad — Rangi Valera
            </p>
          </div>
        </section>

        {/* Estudio de Código QR para compartir o imprimir junto con la postal */}
        <section className="fc-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
            <QrCode size={24} color="var(--accent)" />
            <h2 style={{ margin: 0, fontSize: '1.22rem' }}>Código QR de tu aplicación Faith &amp; Code</h2>
          </div>
          <p style={{ margin: '0 0 18px', fontSize: '0.92rem', color: 'var(--muted)' }}>
            Al escanear este código QR desde cualquier celular, se abrirá directamente <strong>Faith &amp; Code</strong> lista para instalar como aplicación móvil. Puedes pegar aquí el enlace final de GitHub Pages para descargar la tarjeta QR lista para entregar.
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '22px',
              alignItems: 'center',
            }}
          >
            <div style={{ display: 'grid', gap: '12px' }}>
              <label style={{ fontSize: '0.86rem', fontWeight: 600 }}>
                URL destino del Código QR (se actualiza en vivo):
              </label>
              <input
                className="fc-input fc-mono"
                value={qrUrl}
                onChange={(e) => setQrUrl(e.target.value)}
                placeholder="https://tu-usuario.github.io/faith-and-code/"
              />
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '4px' }}>
                <button type="button" className="fc-btn fc-btn-primary" onClick={() => void downloadPrintableQrCard()}>
                  <DownloadSimple size={18} />
                  <span>Descargar Tarjeta QR (PNG)</span>
                </button>
                <button
                  type="button"
                  className="fc-btn"
                  onClick={async () => {
                    await navigator.clipboard.writeText(qrUrl);
                    notify('Enlace copiado');
                  }}
                >
                  <Copy size={17} />
                  <span>Copiar URL</span>
                </button>
              </div>
              <small style={{ color: 'var(--muted)', lineHeight: 1.5 }}>
                <Sparkle size={13} /> Tip: Cuando esté publicado en GitHub Pages, esta casilla detectará automáticamente la URL pública del sitio.
              </small>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
              {qrDataUrl && (
                <div
                  style={{
                    padding: '16px',
                    borderRadius: '20px',
                    background: '#fbf9f5',
                    border: '1px solid var(--line)',
                    boxShadow: 'var(--shadow)',
                    textAlign: 'center',
                  }}
                >
                  <img
                    src={qrDataUrl}
                    alt="Código QR Faith & Code"
                    style={{ width: '210px', height: '210px', display: 'block' }}
                  />
                  <span style={{ display: 'block', marginTop: '6px', fontSize: '0.78rem', fontWeight: 700, color: '#352a1e' }}>
                    Faith &amp; Code · Navidad 2026
                  </span>
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
