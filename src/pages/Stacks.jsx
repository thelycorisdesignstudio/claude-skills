import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { STACKS, getUserStacks } from '../data/stacks';
import { SKILLS, CATEGORIES } from '../data/skills';
import { formatNum } from '../data/helpers';
import StackBuilder from '../components/StackBuilder';
import SkillModal from '../components/SkillModal';
import useSEO from '../hooks/useSEO';

const TOTAL_DOWNLOADS = SKILLS.reduce((s, k) => s + k.downloads, 0);

export default function Stacks({ showToast }) {
  const [showBuilder, setShowBuilder] = useState(false);
  const [userStacks, setUserStacks] = useState([]);
  const [selectedSkill, setSelectedSkill] = useState(null);

  useSEO({
    title: 'Skill Stacks — Combine Skills into Workflows',
    description: 'Build and share Skill Stacks — named bundles of 2-8 Claude AI skills that map to real workflows. The Dubai SaaS Founder Stack, The Freelance Developer Stack, and more.',
    path: '/stacks',
  });

  useEffect(() => {
    window.scrollTo(0, 0);
    setUserStacks(getUserStacks());
  }, [showBuilder]);

  useEffect(() => {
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

  const resolveSkills = useCallback((skillIds) => {
    return skillIds.map(id => SKILLS.find(s => s.id === id)).filter(Boolean);
  }, []);

  const allStacks = [...STACKS, ...userStacks];

  return (
    <div className="stacks-page">
      <nav aria-label="Main navigation">
        <Link to="/" className="nav-logo">
          <span className="logo-mark">SfC</span>
          Skillsfor<strong>Claude</strong>
        </Link>
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/browse">Browse</Link></li>
          <li><Link to="/guides">Guides</Link></li>
          <li><a className="active-link" aria-current="page">Stacks</a></li>
          <li><Link to="/anti-patterns">Anti-Patterns</Link></li>
          <li><Link to="/search">Find Skill</Link></li>
        </ul>
        <div className="nav-right-group">
          <a href="https://github.com/thelycorisdesignstudio/claude-skills" target="_blank" rel="noopener noreferrer" className="nav-github" aria-label="Star us on GitHub">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>
            <span>Star</span>
          </a>
          <button className="nav-cta" onClick={() => setShowBuilder(true)}>
            + Build a Stack
          </button>
        </div>
      </nav>

      <main>
        <section className="stacks-hero">
          <div className="container" style={{ position: 'relative', zIndex: 1 }}>
            <div className="eyebrow" style={{ justifyContent: 'center' }}>
              <span className="eyebrow-dot" />
              Workflows, not tasks
            </div>
            <h1 className="stacks-hero-title">
              Skill Stacks
            </h1>
            <p className="stacks-hero-sub">
              Real workflows rarely use one skill. Combine 2–8 skills into a named bundle
              that maps to an entire job. Share it. Reuse it. Build on it.
            </p>
            <button className="cta-btn-big" onClick={() => setShowBuilder(true)}>
              + Build your own stack
            </button>
          </div>
        </section>

        <section className="stacks-grid-section">
          <div className="container">
            {STACKS.filter(s => s.featured).length > 0 && (
              <>
                <div className="stacks-section-label reveal">Featured Stacks</div>
                <div className="stacks-grid">
                  {STACKS.filter(s => s.featured).map(stack => {
                    const resolved = resolveSkills(stack.skills);
                    return (
                      <div key={stack.id} className="stack-card featured reveal">
                        <div className="stack-card-head">
                          <span className="stack-icon">{stack.icon}</span>
                          <div>
                            <div className="stack-name">{stack.name}</div>
                            <div className="stack-author">by {stack.author}</div>
                          </div>
                        </div>
                        <p className="stack-desc">{stack.description}</p>
                        <div className="stack-skills">
                          {resolved.map(s => {
                            const cat = CATEGORIES.find(c => c.id === s.category);
                            return (
                              <div
                                key={s.id}
                                className="stack-skill-chip"
                                onClick={() => setSelectedSkill(s)}
                                style={{ '--chip-color': cat?.color }}
                              >
                                <span className="stack-skill-dot" style={{ background: cat?.color }} />
                                {s.name}
                              </div>
                            );
                          })}
                          {stack.skills.length > resolved.length && (
                            <span className="stack-skill-chip muted">
                              +{stack.skills.length - resolved.length} more
                            </span>
                          )}
                        </div>
                        <div className="stack-footer">
                          <span>{stack.skills.length} skills</span>
                          <span>{formatNum(stack.downloads)} downloads</span>
                          <div className="stack-tags">
                            {stack.tags.map(t => <span key={t} className="skill-tag">{t}</span>)}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            )}

            <div className="stacks-section-label reveal" style={{ marginTop: '3rem' }}>All Stacks</div>
            <div className="stacks-grid">
              {STACKS.filter(s => !s.featured).map(stack => {
                const resolved = resolveSkills(stack.skills);
                return (
                  <div key={stack.id} className="stack-card reveal">
                    <div className="stack-card-head">
                      <span className="stack-icon">{stack.icon}</span>
                      <div>
                        <div className="stack-name">{stack.name}</div>
                        <div className="stack-author">by {stack.author}</div>
                      </div>
                    </div>
                    <p className="stack-desc">{stack.description}</p>
                    <div className="stack-skills">
                      {resolved.slice(0, 4).map(s => {
                        const cat = CATEGORIES.find(c => c.id === s.category);
                        return (
                          <div
                            key={s.id}
                            className="stack-skill-chip"
                            onClick={() => setSelectedSkill(s)}
                          >
                            <span className="stack-skill-dot" style={{ background: cat?.color }} />
                            {s.name}
                          </div>
                        );
                      })}
                      {resolved.length > 4 && (
                        <span className="stack-skill-chip muted">+{resolved.length - 4} more</span>
                      )}
                    </div>
                    <div className="stack-footer">
                      <span>{stack.skills.length} skills</span>
                      <span>{formatNum(stack.downloads)} downloads</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {userStacks.length > 0 && (
              <>
                <div className="stacks-section-label reveal" style={{ marginTop: '3rem' }}>Your Stacks</div>
                <div className="stacks-grid">
                  {userStacks.map(stack => {
                    const resolved = resolveSkills(stack.skills);
                    return (
                      <div key={stack.id} className="stack-card user-stack reveal">
                        <div className="stack-card-head">
                          <span className="stack-icon">{stack.icon}</span>
                          <div>
                            <div className="stack-name">{stack.name}</div>
                            <div className="stack-author">by You</div>
                          </div>
                        </div>
                        <p className="stack-desc">{stack.description}</p>
                        <div className="stack-skills">
                          {resolved.map(s => (
                            <div key={s.id} className="stack-skill-chip" onClick={() => setSelectedSkill(s)}>
                              {s.name}
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </div>
        </section>
      </main>

      {showBuilder && (
        <StackBuilder onClose={() => setShowBuilder(false)} showToast={showToast} />
      )}

      {selectedSkill && (
        <SkillModal skill={selectedSkill} onClose={() => setSelectedSkill(null)} showToast={showToast} />
      )}
    </div>
  );
}
