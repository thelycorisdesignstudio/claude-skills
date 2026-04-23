import { useEffect } from 'react';
import { CATEGORIES } from '../data/skills';
import { formatNum, downloadSkillFile, copySkillContent, getSkillStats } from '../data/helpers';

export default function SkillModal({ skill, onClose, showToast }) {
  const cat = CATEGORIES.find((c) => c.id === skill.category);
  const accent = cat || { color: '#2563eb', bg: 'rgba(37,99,235,0.08)', icon: '*' };
  const stats = getSkillStats(skill);

  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handler);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handler);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const handleDownload = () => {
    downloadSkillFile(skill);
    showToast(`${skill.name} downloaded`);
  };

  const handleCopy = () => {
    copySkillContent(skill)
      .then(() => showToast('Copied to clipboard'))
      .catch(() => showToast('Copy failed - try download instead'));
  };

  const badgeEl =
    skill.badge === 'popular' ? <span className="skill-badge sb-popular">Popular</span> :
    skill.badge === 'new' ? <span className="skill-badge sb-new">New</span> :
    skill.badge === 'official' ? <span className="skill-badge sb-official">Official</span> : null;

  return (
    <div className="modal-backdrop" onClick={(e) => e.target === e.currentTarget && onClose()} role="presentation">
      <div className="modal" role="dialog" aria-modal="true" aria-label={skill.name}>
        <div className="modal-header">
          <button className="modal-close" onClick={onClose} aria-label="Close modal">&times;</button>
          <div className="modal-tag-row">
            <span className="skill-badge sb-official">{cat?.name || skill.category}</span>
            {badgeEl}
            {skill.tags.map((t) => (
              <span key={t} className="skill-tag">{t}</span>
            ))}
          </div>
          <div className="modal-title-row">
            <div className="modal-icon" style={{ background: accent.bg, color: accent.color }}>
              {accent.icon}
            </div>
            <div>
              <div className="modal-title">{skill.name}</div>
              <div className="modal-slug">skills/{skill.category}/{skill.id}/SKILL.md</div>
            </div>
          </div>
        </div>

        <div className="modal-body">
          <div className="modal-section">
            <div className="modal-section-label">What it does</div>
            <p>{skill.description}</p>
          </div>

          <div className="modal-meta-grid">
            <div className="mmg-item">
              <div className="mmg-label">Downloads</div>
              <div className="mmg-val">{formatNum(skill.downloads)}</div>
            </div>
            <div className="mmg-item">
              <div className="mmg-label">Updated</div>
              <div className="mmg-val">
                {new Date(skill.date).toLocaleDateString('en', { month: 'short', day: 'numeric' })}
              </div>
            </div>
            <div className="mmg-item">
              <div className="mmg-label">Format</div>
              <div className="mmg-val">.md</div>
            </div>
            <div className="mmg-item">
              <div className="mmg-label">License</div>
              <div className="mmg-val">MIT</div>
            </div>
            <div className="mmg-item">
              <div className="mmg-label">Depth</div>
              <div className="mmg-val">{stats.sections} sections</div>
            </div>
            <div className="mmg-item">
              <div className="mmg-label">Length</div>
              <div className="mmg-val">{formatNum(stats.words)} words</div>
            </div>
            <div className="mmg-item">
              <div className="mmg-label">Read Time</div>
              <div className="mmg-val">{stats.readMinutes} min</div>
            </div>
          </div>

          <div className="modal-section">
            <div className="modal-section-label">Preview</div>
            <div className="modal-code-block">
              {skill.content}
            </div>
          </div>
        </div>

        <div className="modal-actions">
          <button className="modal-btn primary" onClick={handleDownload}>
            &#8595; Download SKILL.md
          </button>
          <button className="modal-btn secondary" onClick={handleCopy}>
            &#9641; Copy contents
          </button>
        </div>
      </div>
    </div>
  );
}
