import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ANTI_PATTERNS } from '../data/antiPatterns';
import { SKILLS, CATEGORIES } from '../data/skills';
import { formatNum } from '../data/helpers';
import SkillModal from '../components/SkillModal';
import useSEO from '../hooks/useSEO';

const TOTAL_DOWNLOADS = SKILLS.reduce((s, k) => s + k.downloads, 0);

export default function AntiPatterns({ showToast }) {
  const [selectedSkill, setSelectedSkill] = useState(null);

  useSEO({
    title: 'Anti-Pattern Library — Teach Claude What NOT to Do',
    description: 'Skills that teach Claude what to avoid: no LinkedIn bait, no AI clichés, no hedging on technical decisions, no over-apologizing. Unique negative skills that are genuinely useful.',
    path: '/anti-patterns',
  });

  useEffect(() => {
    window.scrollTo(0, 0);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('visible');
        });
      },
      { threshold: 0.08 }
    );
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="anti-patterns-page">
      <nav aria-label="Main navigation">
        <Link to="/" className="nav-logo">
          <span className="logo-mark">SfC</span>
          Skillsfor<strong>Claude</strong>
        </Link>
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/browse">Browse</Link></li>
          <li><Link to="/guides">Guides</Link></li>
          <li><Link to="/stacks">Stacks</Link></li>
          <li><a className="active-link" aria-current="page">Anti-Patterns</a></li>
          <li><Link to="/search">Find Skill</Link></li>
        </ul>
        <div className="nav-right-group">
          <a href="https://github.com/thelycorisdesignstudio/claude-skills" target="_blank" rel="noopener noreferrer" className="nav-github" aria-label="Star us on GitHub">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>
            <span>Star</span>
          </a>
          <Link to="/browse" className="nav-cta">Browse skills &rarr;</Link>
        </div>
      </nav>

      <main>
        <section className="ap-hero">
          <div className="container" style={{ position: 'relative', zIndex: 1 }}>
            <div className="eyebrow" style={{ justifyContent: 'center' }}>
              <span className="eyebrow-dot" style={{ background: '#e11d48' }} />
              The opposite of skills
            </div>
            <h1 className="ap-hero-title">
              The Anti-Pattern<br /><strong>Library</strong>
            </h1>
            <p className="ap-hero-sub">
              Skills that teach Claude what <em>not</em> to do. No LinkedIn engagement bait.
              No AI clichés. No hedging on technical decisions. Every other catalog only ships
              positive skills — we ship the negative ones too.
            </p>
            <div className="ap-hero-stats">
              <span>{ANTI_PATTERNS.length} anti-patterns</span>
              <span className="hero-proof-dot" />
              <span>Genuinely useful</span>
              <span className="hero-proof-dot" />
              <span>Uniquely shareable</span>
            </div>
          </div>
        </section>

        <section className="ap-grid-section">
          <div className="container">
            <div className="ap-grid">
              {ANTI_PATTERNS.map((ap) => {
                const cat = CATEGORIES.find(c => c.id === ap.category);
                return (
                  <div
                    key={ap.id}
                    className="ap-card reveal"
                    onClick={() => setSelectedSkill(ap)}
                  >
                    <div className="ap-card-head">
                      <div className="ap-icon">&#9888;</div>
                      <span className="ap-badge">Anti-Pattern</span>
                    </div>
                    <div className="ap-card-name">{ap.name}</div>
                    <p className="ap-card-desc">{ap.description}</p>
                    <div className="ap-card-tags">
                      {ap.tags.map(t => <span key={t} className="skill-tag">{t}</span>)}
                    </div>
                    <div className="ap-card-footer">
                      <span>{formatNum(ap.downloads)} downloads</span>
                      <span className="sm-dot" />
                      <span>{cat?.name || ap.category}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="cta-section">
          <div className="container" style={{ position: 'relative', zIndex: 1 }}>
            <div className="section-label">Want positive skills too?</div>
            <h2 className="section-title">
              Browse the full catalog.<br /><strong>{SKILLS.length}+ expert skills.</strong>
            </h2>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/browse" className="cta-btn-big">
                Browse all skills &rarr;
              </Link>
            </div>
          </div>
        </section>
      </main>

      {selectedSkill && (
        <SkillModal skill={selectedSkill} onClose={() => setSelectedSkill(null)} showToast={showToast} />
      )}
    </div>
  );
}
