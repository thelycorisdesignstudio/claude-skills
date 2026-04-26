import { useState } from 'react';
import { BEFORE_AFTER } from '../data/beforeAfter';

export default function BeforeAfter({ skillId }) {
  const [active, setActive] = useState('after');
  const data = BEFORE_AFTER[skillId];

  if (!data) return null;

  return (
    <div className="before-after">
      <div className="ba-header">
        <div className="ba-title">See it in action</div>
        <div className="ba-prompt">
          <span className="ba-prompt-label">Prompt:</span> "{data.prompt}"
        </div>
      </div>
      <div className="ba-tabs">
        <button
          className={`ba-tab ${active === 'before' ? 'active' : ''}`}
          onClick={() => setActive('before')}
        >
          {data.before.label}
        </button>
        <button
          className={`ba-tab ${active === 'after' ? 'active' : ''}`}
          onClick={() => setActive('after')}
        >
          {data.after.label}
        </button>
      </div>
      <div className="ba-panels">
        <div className={`ba-panel ${active === 'before' ? 'ba-panel-before' : 'ba-panel-after'}`}>
          <pre className="ba-output">{active === 'before' ? data.before.output : data.after.output}</pre>
        </div>
      </div>
    </div>
  );
}
