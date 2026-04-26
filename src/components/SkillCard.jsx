import { CATEGORIES } from '../data/skills';
import { formatNum, downloadSkillFile, getSkillStats } from '../data/helpers';
import SkillDNA from './SkillDNA';

export default function SkillCard({ skill, onClick, showToast }) {
  const cat = CATEGORIES.find((c) => c.id === skill.category);
  const accent = cat || { color: '#2563eb', bg: 'rgba(37,99,235,0.08)', icon: '*' };
  const stats = getSkillStats(skill);

  const badge =
    skill.badge === 'popular' ? <span className="skill-badge sb-popular">Popular</span> :
    skill.badge === 'new' ? <span className="skill-badge sb-new">New</span> :
    skill.badge === 'official' ? <span className="skill-badge sb-official">Official</span> : null;

  const handleDownload = (e) => {
    e.stopPropagation();
    downloadSkillFile(skill);
    showToast(`${skill.name} downloaded`);
  };

  return (
    <div
      className="skill-card"
      style={{ '--accent': accent.color, '--accent-bg': accent.bg }}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={`Open ${skill.name} details`}
    >
      <div className="skill-head">
        <div className="skill-icon" style={{ background: accent.bg, color: accent.color }}>
          {accent.icon}
        </div>
        <div className="skill-head-right">
          {badge}
          <SkillDNA skill={skill} compact />
        </div>
      </div>
      <div className="skill-name">{skill.name}</div>
      <div className="skill-desc">{skill.description}</div>
      <div className="skill-tags">
        {skill.tags.map((t) => (
          <span key={t} className="skill-tag">{t}</span>
        ))}
      </div>
      <div className="skill-footer">
        <div className="skill-meta">
          <span>{formatNum(skill.downloads)} &darr;</span>
          <span className="sm-dot" />
          <span>{stats.readMinutes}m read</span>
        </div>
        <button className="skill-download" onClick={handleDownload}>
          <span>&darr;</span> Get
        </button>
      </div>
    </div>
  );
}
