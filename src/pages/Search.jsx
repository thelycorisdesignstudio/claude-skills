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
        <Link to="/browse" className="nav-cta">
          Browse skills &rarr;
        </Link>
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
