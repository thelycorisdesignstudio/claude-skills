import { useState, useMemo, useCallback } from 'react';
import { SKILLS, CATEGORIES } from '../data/skills';
import { formatNum } from '../data/helpers';

function scoreSkill(skill, query) {
  const q = query.toLowerCase();
  const words = q.split(/\s+/).filter(w => w.length > 2);
  let score = 0;

  for (const w of words) {
    if (skill.name.toLowerCase().includes(w)) score += 10;
    if (skill.description.toLowerCase().includes(w)) score += 5;
    if (skill.tags.some(t => t.toLowerCase().includes(w))) score += 8;
    if (skill.content?.toLowerCase().includes(w)) score += 2;
    const cat = CATEGORIES.find(c => c.id === skill.category);
    if (cat?.name.toLowerCase().includes(w)) score += 4;
  }

  return score;
}

export default function ReverseSearch({ onSelectSkill }) {
  const [query, setQuery] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const results = useMemo(() => {
    if (!submitted || !query.trim()) return [];
    return SKILLS
      .map(s => ({ skill: s, score: scoreSkill(s, query) }))
      .filter(r => r.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 8);
  }, [query, submitted]);

  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    setSubmitted(true);
  }, []);

  return (
    <div className="reverse-search">
      <form onSubmit={handleSubmit} className="rs-form">
        <textarea
          className="rs-input"
          placeholder="Describe what you're trying to do... e.g., 'I need to draft a contract for a freelance designer in Abu Dhabi' or 'optimize my PostgreSQL queries that are running slow'"
          value={query}
          onChange={(e) => { setQuery(e.target.value); setSubmitted(false); }}
          rows={3}
        />
        <button type="submit" className="rs-submit" disabled={!query.trim()}>
          Find matching skills
        </button>
      </form>

      {submitted && results.length > 0 && (
        <div className="rs-results">
          <div className="rs-results-label">
            Found {results.length} matching skill{results.length !== 1 ? 's' : ''}
          </div>
          {results.map(({ skill, score }) => {
            const cat = CATEGORIES.find(c => c.id === skill.category);
            return (
              <div
                key={skill.id}
                className="rs-result-card"
                onClick={() => onSelectSkill(skill)}
              >
                <div className="rs-result-icon" style={{ background: cat?.bg, color: cat?.color }}>
                  {cat?.icon || '*'}
                </div>
                <div className="rs-result-body">
                  <div className="rs-result-name">{skill.name}</div>
                  <div className="rs-result-desc">{skill.description}</div>
                  <div className="rs-result-meta">
                    {cat?.name} &middot; {formatNum(skill.downloads)} downloads &middot; Match: {Math.min(99, score * 3)}%
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {submitted && results.length === 0 && (
        <div className="rs-empty">
          No skills matched your description. Try different keywords or browse the full catalog.
        </div>
      )}
    </div>
  );
}
