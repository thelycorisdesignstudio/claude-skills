import { useState, useCallback } from 'react';
import { SKILLS, CATEGORIES } from '../data/skills';
import { saveUserStack } from '../data/stacks';
import { formatNum } from '../data/helpers';

export default function StackBuilder({ onClose, showToast }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [selected, setSelected] = useState([]);
  const [search, setSearch] = useState('');

  const filtered = search.trim()
    ? SKILLS.filter(s =>
        s.name.toLowerCase().includes(search.toLowerCase()) ||
        s.tags.some(t => t.toLowerCase().includes(search.toLowerCase()))
      ).slice(0, 20)
    : SKILLS.slice(0, 20);

  const toggleSkill = useCallback((skillId) => {
    setSelected(prev =>
      prev.includes(skillId)
        ? prev.filter(id => id !== skillId)
        : prev.length < 8 ? [...prev, skillId] : prev
    );
  }, []);

  const handleSave = useCallback(() => {
    if (!name.trim() || selected.length < 2) {
      showToast('Name your stack and select at least 2 skills');
      return;
    }
    const stack = {
      id: `user-stack-${Date.now()}`,
      name: name.trim(),
      description: description.trim(),
      skills: selected,
      author: 'You',
      downloads: 0,
      tags: [],
      color: '#febc77',
      icon: '📦',
      featured: false,
      created: new Date().toISOString(),
    };
    saveUserStack(stack);
    showToast('Stack created!');
    onClose();
  }, [name, description, selected, showToast, onClose]);

  return (
    <div className="stack-builder-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="stack-builder-modal">
        <button className="modal-close" onClick={onClose}>&times;</button>
        <h3 className="sb-title">Build a Skill Stack</h3>
        <p className="sb-desc">Combine 2–8 skills into a named workflow bundle.</p>

        <div className="sb-field">
          <label>Stack name</label>
          <input
            placeholder="e.g., The Dubai SaaS Founder Stack"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="sb-field">
          <label>Description</label>
          <input
            placeholder="What workflow does this stack cover?"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <div className="sb-selected">
          <div className="sb-selected-label">
            Selected ({selected.length}/8)
          </div>
          <div className="sb-selected-chips">
            {selected.map(id => {
              const s = SKILLS.find(sk => sk.id === id);
              return s ? (
                <span key={id} className="sb-chip" onClick={() => toggleSkill(id)}>
                  {s.name} &times;
                </span>
              ) : null;
            })}
            {selected.length === 0 && <span className="sb-chip-empty">Search and add skills below</span>}
          </div>
        </div>

        <div className="sb-search">
          <input
            placeholder="Search skills to add..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="sb-skill-list">
          {filtered.map(s => {
            const isSelected = selected.includes(s.id);
            const cat = CATEGORIES.find(c => c.id === s.category);
            return (
              <div
                key={s.id}
                className={`sb-skill-item ${isSelected ? 'selected' : ''}`}
                onClick={() => toggleSkill(s.id)}
              >
                <div className="sb-skill-icon" style={{ background: cat?.bg, color: cat?.color }}>
                  {cat?.icon || '*'}
                </div>
                <div className="sb-skill-info">
                  <div className="sb-skill-name">{s.name}</div>
                  <div className="sb-skill-meta">{cat?.name} &middot; {formatNum(s.downloads)} downloads</div>
                </div>
                <div className={`sb-skill-check ${isSelected ? 'checked' : ''}`}>
                  {isSelected ? '✓' : '+'}
                </div>
              </div>
            );
          })}
        </div>

        <div className="sb-actions">
          <button className="modal-btn primary" onClick={handleSave}>
            Create Stack
          </button>
          <button className="modal-btn secondary" onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
