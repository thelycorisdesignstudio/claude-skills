import { useState, useCallback } from 'react';
import { downloadSkillFile } from '../data/helpers';

export default function RemixEditor({ skill, onClose, showToast }) {
  const [content, setContent] = useState(skill.content);
  const [name, setName] = useState(`${skill.name} (Remix)`);
  const [saved, setSaved] = useState(false);

  const handleSave = useCallback(() => {
    const remixed = {
      ...skill,
      id: `${skill.id}-remix-${Date.now()}`,
      name,
      content,
      badge: 'new',
      date: new Date().toISOString().slice(0, 10),
      downloads: 0,
      remixOf: skill.id,
    };

    const existing = JSON.parse(localStorage.getItem('sfc_remixes') || '[]');
    existing.push(remixed);
    localStorage.setItem('sfc_remixes', JSON.stringify(existing));
    setSaved(true);
    showToast('Remix saved to your workspace');
  }, [skill, name, content, showToast]);

  const handleDownload = useCallback(() => {
    downloadSkillFile({ ...skill, id: `${skill.id}-remix`, name, content });
    showToast(`${name} downloaded`);
  }, [skill, name, content, showToast]);

  return (
    <div className="remix-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="remix-modal">
        <button className="modal-close" onClick={onClose}>&times;</button>
        <div className="remix-header">
          <div className="remix-badge">Remixing</div>
          <h3 className="remix-origin">
            Forked from <strong>{skill.name}</strong>
          </h3>
        </div>

        <div className="remix-field">
          <label className="remix-label">Skill name</label>
          <input
            className="remix-name-input"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="remix-field">
          <label className="remix-label">Skill content</label>
          <textarea
            className="remix-editor"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={20}
          />
        </div>

        <div className="remix-actions">
          <button className="modal-btn primary" onClick={handleSave} disabled={saved}>
            {saved ? 'Saved to workspace' : 'Save remix'}
          </button>
          <button className="modal-btn secondary" onClick={handleDownload}>
            Download .SKILL.md
          </button>
          <button className="modal-btn tertiary" onClick={onClose}>
            Cancel
          </button>
        </div>

        <div className="remix-credit">
          Original: {skill.name} by {skill.badge === 'official' ? 'Lycoris Labs' : 'Community'}
        </div>
      </div>
    </div>
  );
}
