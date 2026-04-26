import { useState, useEffect } from 'react';
import { CATEGORIES } from '../data/skills';
import { formatNum, downloadSkillFile, copySkillContent, getSkillStats } from '../data/helpers';
import SkillDNA from './SkillDNA';
import BeforeAfter from './BeforeAfter';
import QualityRating from './QualityRating';
import SkillChangelog from './SkillChangelog';
import LocaleVariants from './LocaleVariants';
import SkillReceipt from './SkillReceipt';
import RemixEditor from './RemixEditor';

export default function SkillModal({ skill, onClose, showToast }) {
  const cat = CATEGORIES.find((c) => c.id === skill.category);
  const accent = cat || { color: '#2563eb', bg: 'rgba(37,99,235,0.08)', icon: '*' };
  const stats = getSkillStats(skill);
  const [showReceipt, setShowReceipt] = useState(false);
  const [showRemix, setShowRemix] = useState(false);
  const [activeTab, setActiveTab] = useState('preview');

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
      <div className="modal modal-enhanced" role="dialog" aria-modal="true" aria-label={skill.name}>
        <div className="modal-header">
          <button className="modal-close" onClick={onClose} aria-label="Close modal">&times;</button>
          <div className="modal-tag-row">
            <span className="skill-badge sb-official">{cat?.name || skill.category}</span>
            {badgeEl}
            {skill.type === 'anti-pattern' && <span className="skill-badge sb-anti">Anti-Pattern</span>}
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
            <SkillDNA skill={skill} compact />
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

          {/* Skill DNA (full) */}
          <SkillDNA skill={skill} />

          {/* Before/After Demo */}
          <BeforeAfter skillId={skill.id} />

          {/* Tab navigation for content sections */}
          <div className="modal-tabs">
            <button className={`modal-tab ${activeTab === 'preview' ? 'active' : ''}`} onClick={() => setActiveTab('preview')}>Preview</button>
            <button className={`modal-tab ${activeTab === 'changelog' ? 'active' : ''}`} onClick={() => setActiveTab('changelog')}>Changelog</button>
            <button className={`modal-tab ${activeTab === 'locales' ? 'active' : ''}`} onClick={() => setActiveTab('locales')}>Variants</button>
          </div>

          {activeTab === 'preview' && (
            <div className="modal-section">
              <div className="modal-code-block">
                {skill.content}
              </div>
            </div>
          )}

          {activeTab === 'changelog' && (
            <SkillChangelog skillId={skill.id} />
          )}

          {activeTab === 'locales' && (
            <LocaleVariants skillId={skill.id} />
          )}

          {/* Quality Rating */}
          <QualityRating skillId={skill.id} />
        </div>

        <div className="modal-actions">
          <button className="modal-btn primary" onClick={handleDownload}>
            &#8595; Download SKILL.md
          </button>
          <button className="modal-btn secondary" onClick={handleCopy}>
            &#9641; Copy contents
          </button>
          <button className="modal-btn tertiary" onClick={() => setShowRemix(true)}>
            &#9881; Remix
          </button>
          <button className="modal-btn tertiary" onClick={() => setShowReceipt(true)}>
            &#9634; Receipt
          </button>
        </div>
      </div>

      {showReceipt && (
        <SkillReceipt skill={skill} onClose={() => setShowReceipt(false)} />
      )}

      {showRemix && (
        <RemixEditor skill={skill} onClose={() => setShowRemix(false)} showToast={showToast} />
      )}
    </div>
  );
}
