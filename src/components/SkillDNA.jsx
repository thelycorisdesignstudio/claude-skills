import { useMemo } from 'react';
import { computeSkillDNA, DNA_LABELS } from '../data/skillDNA';

export default function SkillDNA({ skill, compact = false }) {
  const dna = useMemo(() => computeSkillDNA(skill), [skill]);

  if (compact) {
    return (
      <div className="dna-compact" title={`Skill quality: ${dna.overall}%`}>
        {DNA_LABELS.map(({ key, color }) => (
          <div
            key={key}
            className="dna-bar-mini"
            style={{
              height: `${Math.max(4, dna[key] * 0.2)}px`,
              background: color,
            }}
          />
        ))}
      </div>
    );
  }

  return (
    <div className="skill-dna">
      <div className="dna-title">Skill DNA</div>
      <div className="dna-bars">
        {DNA_LABELS.map(({ key, label, color }) => (
          <div key={key} className="dna-row">
            <span className="dna-label">{label}</span>
            <div className="dna-track">
              <div
                className="dna-fill"
                style={{ width: `${dna[key]}%`, background: color }}
              />
            </div>
            <span className="dna-val">{dna[key]}</span>
          </div>
        ))}
      </div>
      <div className="dna-overall">
        Overall: <strong>{dna.overall}%</strong>
      </div>
    </div>
  );
}
