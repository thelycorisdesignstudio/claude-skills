import { useState, useRef, useCallback } from 'react';

export default function SkillReceipt({ skill, onClose }) {
  const [snippet, setSnippet] = useState('');
  const [generated, setGenerated] = useState(false);
  const canvasRef = useRef(null);

  const generateReceipt = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = 600, h = 400;
    canvas.width = w * 2;
    canvas.height = h * 2;
    ctx.scale(2, 2);

    const grad = ctx.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0, '#febc77');
    grad.addColorStop(0.2, '#edbb8b');
    grad.addColorStop(0.4, '#daba9f');
    grad.addColorStop(0.6, '#c4b9b2');
    grad.addColorStop(0.8, '#acb8c4');
    grad.addColorStop(1, '#8db7d7');

    ctx.fillStyle = '#1a1917';
    ctx.beginPath();
    ctx.roundRect(0, 0, w, h, 16);
    ctx.fill();

    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, 4);

    ctx.fillStyle = '#fbf9f7';
    ctx.font = 'bold 11px system-ui';
    ctx.fillText('SKILL RECEIPT', 32, 40);

    ctx.fillStyle = grad;
    ctx.fillRect(32, 52, 80, 2);

    ctx.fillStyle = '#fbf9f7';
    ctx.font = 'bold 20px system-ui';
    ctx.fillText(skill.name, 32, 88);

    ctx.fillStyle = '#a09e99';
    ctx.font = '13px system-ui';
    ctx.fillText(`skills/${skill.category}/${skill.id}`, 32, 110);

    if (snippet.trim()) {
      ctx.fillStyle = '#2a2825';
      ctx.beginPath();
      ctx.roundRect(24, 128, w - 48, 160, 8);
      ctx.fill();

      ctx.fillStyle = '#c4b9b2';
      ctx.font = '12px "JetBrains Mono", monospace';
      const lines = snippet.trim().split('\n').slice(0, 8);
      lines.forEach((line, i) => {
        ctx.fillText(line.substring(0, 60), 40, 156 + i * 18);
      });
    }

    ctx.fillStyle = '#a09e99';
    ctx.font = '11px system-ui';
    ctx.fillText(`Powered by ${skill.name} · skillsforclaude.thelycoris.com`, 32, h - 40);

    const date = new Date().toLocaleDateString('en', { month: 'short', day: 'numeric', year: 'numeric' });
    ctx.fillText(date, 32, h - 20);

    ctx.fillStyle = grad;
    ctx.fillRect(0, h - 4, w, 4);

    setGenerated(true);
  }, [skill, snippet]);

  const downloadReceipt = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `skill-receipt-${skill.id}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  }, [skill]);

  const copyReceipt = useCallback(async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    try {
      const blob = await new Promise(r => canvas.toBlob(r, 'image/png'));
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
    } catch {}
  }, []);

  return (
    <div className="receipt-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="receipt-modal">
        <button className="modal-close" onClick={onClose}>&times;</button>
        <h3 className="receipt-title">Generate Skill Receipt</h3>
        <p className="receipt-desc">
          Paste a snippet of Claude's output using this skill. We'll generate a shareable card.
        </p>
        <textarea
          className="receipt-input"
          placeholder="Paste your best Claude output here..."
          value={snippet}
          onChange={(e) => setSnippet(e.target.value)}
          rows={5}
        />
        <button className="receipt-gen-btn" onClick={generateReceipt}>
          Generate Receipt
        </button>
        <div className="receipt-canvas-wrap">
          <canvas ref={canvasRef} style={{ width: '100%', maxWidth: 600, display: generated ? 'block' : 'none' }} />
        </div>
        {generated && (
          <div className="receipt-actions">
            <button className="modal-btn primary" onClick={downloadReceipt}>Download PNG</button>
            <button className="modal-btn secondary" onClick={copyReceipt}>Copy to clipboard</button>
          </div>
        )}
      </div>
    </div>
  );
}
