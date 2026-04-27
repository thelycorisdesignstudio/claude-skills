import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { SKILLS, CATEGORIES } from '../data/skills';
import { formatNum } from '../data/helpers';
import ReverseSearch from '../components/ReverseSearch';
import SkillModal from '../components/SkillModal';
import useSEO from '../hooks/useSEO';

export default function Search({ showToast }) {
  const [selectedSkill, setSelectedSkill] = useState(null);

  useSEO({
    title: 'Find the Right Skill — Reverse Search',
    description: 'Describe what you\'re trying to do and we\'ll find the Claude AI skill that fits. Paste a prompt, get a skill recommendation. Powered by intelligent matching.',
    path: '/search',
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="search-page">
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
          <li><Link to="/anti-patterns">Anti-Patterns</Link></li>
          <li><a className="active-link" aria-current="page">Find Skill</a></li>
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
        <section className="search-hero">
          <div className="container" style={{ position: 'relative', zIndex: 1 }}>
            <div className="eyebrow" style={{ justifyContent: 'center' }}>
              <span className="eyebrow-dot" />
              Reverse discovery
            </div>
            <h1 className="search-hero-title">
              Describe your task.<br /><strong>We'll find the skill.</strong>
            </h1>
            <p className="search-hero-sub">
              Don't know which skill you need? Describe what you're trying to accomplish
              in plain language. We'll match you with the best skills from our catalog
              of {SKILLS.length}+ expert skills.
            </p>
          </div>
        </section>

        <section className="search-main">
          <div className="container">
            <ReverseSearch onSelectSkill={setSelectedSkill} />
          </div>
        </section>

        <section className="search-examples">
          <div className="container">
            <div className="search-examples-title">Try these examples</div>
            <div className="search-examples-grid">
              {[
                'I need to draft a contract for a freelance designer in Abu Dhabi',
                'Help me write a pitch deck for my Series A fundraise',
                'My PostgreSQL queries are running slow on a 2M row table',
                'I want to set up a CI/CD pipeline for my Node.js app',
                'Write a blog post about remote work that doesn\'t sound like AI',
                'Review my React component for performance issues',
              ].map((ex, i) => (
                <div key={i} className="search-example-card">
                  <span className="search-ex-icon">&#8981;</span>
                  <span>{ex}</span>
                </div>
              ))}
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
