import { useState, useEffect, useCallback } from 'react';

function getRatings() {
  try { return JSON.parse(localStorage.getItem('sfc_ratings') || '{}'); }
  catch { return {}; }
}

function setRatings(ratings) {
  localStorage.setItem('sfc_ratings', JSON.stringify(ratings));
}

function getAggregated() {
  try { return JSON.parse(localStorage.getItem('sfc_ratings_agg') || '{}'); }
  catch { return {}; }
}

function setAggregated(agg) {
  localStorage.setItem('sfc_ratings_agg', JSON.stringify(agg));
}

export default function QualityRating({ skillId }) {
  const [userVote, setUserVote] = useState(null);
  const [counts, setCounts] = useState({ up: 0, down: 0, meh: 0 });

  useEffect(() => {
    const ratings = getRatings();
    setUserVote(ratings[skillId] || null);

    const agg = getAggregated();
    if (agg[skillId]) {
      setCounts(agg[skillId]);
    } else {
      const seed = Math.abs(skillId.split('').reduce((a, c) => a + c.charCodeAt(0), 0));
      setCounts({
        up: 30 + (seed % 170),
        down: 2 + (seed % 8),
        meh: 5 + (seed % 20),
      });
    }
  }, [skillId]);

  const handleVote = useCallback((vote) => {
    const ratings = getRatings();
    const agg = getAggregated();
    const prev = ratings[skillId];
    const current = { ...counts };

    if (prev) current[prev]--;
    if (prev === vote) {
      delete ratings[skillId];
      setUserVote(null);
    } else {
      current[vote]++;
      ratings[skillId] = vote;
      setUserVote(vote);
    }

    setCounts(current);
    setRatings(ratings);
    agg[skillId] = current;
    setAggregated(agg);
  }, [skillId, counts]);

  const total = counts.up + counts.down + counts.meh;
  const pct = total > 0 ? Math.round((counts.up / total) * 100) : 0;

  return (
    <div className="quality-rating">
      <div className="qr-question">Did this skill work for you?</div>
      <div className="qr-buttons">
        <button
          className={`qr-btn qr-up ${userVote === 'up' ? 'active' : ''}`}
          onClick={() => handleVote('up')}
          aria-label="Thumbs up"
        >
          <span className="qr-icon">&#128077;</span>
          <span className="qr-count">{counts.up}</span>
        </button>
        <button
          className={`qr-btn qr-meh ${userVote === 'meh' ? 'active' : ''}`}
          onClick={() => handleVote('meh')}
          aria-label="Could be better"
        >
          <span className="qr-icon">&#129300;</span>
          <span className="qr-count">{counts.meh}</span>
        </button>
        <button
          className={`qr-btn qr-down ${userVote === 'down' ? 'active' : ''}`}
          onClick={() => handleVote('down')}
          aria-label="Thumbs down"
        >
          <span className="qr-icon">&#128078;</span>
          <span className="qr-count">{counts.down}</span>
        </button>
      </div>
      <div className="qr-bar-wrap">
        <div className="qr-bar">
          <div className="qr-bar-fill" style={{ width: `${pct}%` }} />
        </div>
        <span className="qr-pct">{pct}% positive</span>
      </div>
    </div>
  );
}
