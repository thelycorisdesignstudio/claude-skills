import { SKILL_VERSIONS } from '../data/versions';

export default function SkillChangelog({ skillId }) {
  const versions = SKILL_VERSIONS[skillId];
  if (!versions || versions.length === 0) return null;

  return (
    <div className="skill-changelog">
      <div className="changelog-title">Changelog</div>
      <div className="changelog-timeline">
        {versions.slice().reverse().map((v, i) => (
          <div key={v.version} className="changelog-entry">
            <div className="changelog-dot-line">
              <div className={`changelog-dot ${i === 0 ? 'latest' : ''}`} />
              {i < versions.length - 1 && <div className="changelog-line" />}
            </div>
            <div className="changelog-content">
              <div className="changelog-header">
                <span className="changelog-version">v{v.version}</span>
                <span className="changelog-date">
                  {new Date(v.date).toLocaleDateString('en', { month: 'short', day: 'numeric', year: 'numeric' })}
                </span>
              </div>
              <div className="changelog-summary">{v.summary}</div>
              <ul className="changelog-changes">
                {v.changes.map((c, j) => (
                  <li key={j} className={
                    c.startsWith('+') ? 'ch-add' :
                    c.startsWith('-') ? 'ch-remove' :
                    c.startsWith('~') ? 'ch-change' : ''
                  }>
                    {c.replace(/^[+\-~]\s*/, '')}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
