import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { SHORTCUTS } from '../data/shortcuts';
import { SKILLS, CATEGORIES } from '../data/skills';
import { formatNum } from '../data/helpers';
import useSEO from '../hooks/useSEO';

const TOTAL_DOWNLOADS = SKILLS.reduce((s, k) => s + k.downloads, 0);

const CATEGORY_META = {
  navigation: { label: 'Navigation', icon: '\u2192', color: 'var(--blue-600)', bg: 'var(--blue-50)' },
  editing:    { label: 'Editing', icon: '\u270E', color: 'var(--teal-600)', bg: 'var(--teal-50)' },
  search:     { label: 'Search', icon: '\u2315', color: 'var(--purple-600)', bg: 'var(--purple-50)' },
  terminal:   { label: 'Terminal', icon: '>', color: 'var(--gray-800)', bg: 'var(--gray-50)' },
  workflow:    { label: 'Workflow', icon: '\u21BB', color: 'var(--amber-600)', bg: 'var(--amber-50)' },
  advanced:   { label: 'Advanced', icon: '\u2699', color: 'var(--rose-600)', bg: 'var(--rose-50)' },
};

const CATEGORY_ORDER = ['navigation', 'editing', 'search', 'terminal', 'workflow', 'advanced'];

export default function Shortcuts() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  useSEO({
    title: 'Claude Code Shortcuts & Tips',
    description: `Master ${SHORTCUTS.length} keyboard shortcuts, slash commands, and hidden features for Claude Code. Navigation, editing, search, terminal, workflow, and advanced tips.`,
    path: '/shortcuts',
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

  const filtered = SHORTCUTS.filter((s) => {
    const q = search.toLowerCase().trim();
    const matchesSearch =
      !q ||
      s.title.toLowerCase().includes(q) ||
      s.description.toLowerCase().includes(q) ||
      s.shortcut.toLowerCase().includes(q) ||
      s.tip.toLowerCase().includes(q);
    const matchesCategory = activeCategory === 'all' || s.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const groupedCategories = CATEGORY_ORDER.filter((cat) =>
    filtered.some((s) => s.category === cat)
  );

  return (
    <div className="sc-page">
      {/* ── NAV ── */}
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
          <li><a className="active-link" aria-current="page">Shortcuts</a></li>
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
      {/* ── HERO ── */}
      <section className="sc-hero">
        <div className="sc-hero-bg" />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="eyebrow" style={{ justifyContent: 'center' }}>
            <span className="eyebrow-dot" />
            Keyboard shortcuts &amp; tips
          </div>
          <h1 className="sc-hero-title">
            Claude Code shortcuts<br />&amp; <strong>tips.</strong>
          </h1>
          <p className="sc-hero-sub">
            Master the keyboard shortcuts, slash commands, and hidden features that make
            Claude Code feel like a superpower. Stop clicking, start shipping.
          </p>
          <div className="sc-hero-stats">
            <span>{SHORTCUTS.length} shortcuts</span>
            <span className="hero-proof-dot" />
            <span>{CATEGORY_ORDER.length} categories</span>
            <span className="hero-proof-dot" />
            <span>Beginner to advanced</span>
          </div>
        </div>
      </section>

      {/* ── FILTER BAR ── */}
      <section className="sc-filter-section">
        <div className="container">
          <div className="sc-filter-bar reveal">
            <div className="sc-search-wrap">
              <span className="sc-search-icon">&#8981;</span>
              <input
                type="text"
                className="sc-search-input"
                placeholder="Search shortcuts, commands, tips..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              {search && (
                <button className="sc-search-clear" onClick={() => setSearch('')}>
                  &times;
                </button>
              )}
            </div>
            <div className="sc-category-pills">
              <button
                className={`sc-pill${activeCategory === 'all' ? ' sc-pill-active' : ''}`}
                onClick={() => setActiveCategory('all')}
              >
                All
              </button>
              {CATEGORY_ORDER.map((cat) => {
                const meta = CATEGORY_META[cat];
                const count = SHORTCUTS.filter((s) => s.category === cat).length;
                return (
                  <button
                    key={cat}
                    className={`sc-pill${activeCategory === cat ? ' sc-pill-active' : ''}`}
                    onClick={() => setActiveCategory(cat)}
                    style={
                      activeCategory === cat
                        ? { background: meta.bg, color: meta.color, borderColor: meta.color }
                        : {}
                    }
                  >
                    {meta.label}
                    <span className="sc-pill-count">{count}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="sc-results-count reveal">
            {filtered.length === SHORTCUTS.length
              ? `Showing all ${SHORTCUTS.length} shortcuts`
              : `${filtered.length} shortcut${filtered.length !== 1 ? 's' : ''} found`}
          </div>
        </div>
      </section>

      {/* ── SHORTCUT CARDS BY CATEGORY ── */}
      <section className="sc-list-section">
        <div className="container">
          {filtered.length === 0 ? (
            <div className="sc-empty reveal">
              <h3>No shortcuts match your search</h3>
              <p>Try a different keyword or clear your filters.</p>
            </div>
          ) : (
            groupedCategories.map((cat) => {
              const meta = CATEGORY_META[cat];
              const items = filtered.filter((s) => s.category === cat);
              return (
                <div key={cat} className="sc-category-group">
                  <div className="sc-category-header reveal">
                    <div
                      className="sc-category-icon"
                      style={{ background: meta.bg, color: meta.color }}
                    >
                      {meta.icon}
                    </div>
                    <div>
                      <h2 className="sc-category-title">{meta.label}</h2>
                      <span className="sc-category-count">
                        {items.length} shortcut{items.length !== 1 ? 's' : ''}
                      </span>
                    </div>
                  </div>
                  <div className="sc-grid">
                    {items.map((shortcut) => (
                      <div key={shortcut.id} className="sc-card reveal">
                        <div className="sc-card-top">
                          <kbd className="sc-kbd">{shortcut.shortcut}</kbd>
                          <span
                            className="sc-card-badge"
                            style={{ background: meta.bg, color: meta.color }}
                          >
                            {meta.label}
                          </span>
                        </div>
                        <h3 className="sc-card-title">{shortcut.title}</h3>
                        <p className="sc-card-desc">{shortcut.description}</p>
                        <div className="sc-card-tip">
                          <span className="sc-tip-label">Pro tip</span>
                          <span className="sc-tip-text">{shortcut.tip}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="cta-section">
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="section-label">Ready to get started?</div>
          <h2 className="section-title">
            Browse the catalog.<br /><strong>Find your first skill.</strong>
          </h2>
          <p>
            {SKILLS.length} expert skills across {CATEGORIES.length} categories. Open-source and free.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/browse" className="cta-btn-big">
              Browse {SKILLS.length} skills &rarr;
            </Link>
          </div>
        </div>
      </section>

      </main>

      {/* ── FOOTER ── */}
      <footer className="landing-footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <div className="footer-logo">
                <span className="logo-mark" style={{ width: 24, height: 24, fontSize: 9 }}>SfC</span>
                Skillsfor<strong>Claude</strong>
              </div>
              <p className="footer-tagline">
                The open catalog of expert skills for Claude. A Lycoris Labs product.
              </p>
            </div>
            <div className="footer-col">
              <div className="footer-col-title">Catalog</div>
              <Link to="/browse">All skills</Link>
              <Link to="/browse/coding">Code &amp; Engineering</Link>
              <Link to="/browse/writing">Writing &amp; Content</Link>
              <Link to="/browse/business">Business &amp; Strategy</Link>
            </div>
            <div className="footer-col">
              <div className="footer-col-title">Learn</div>
              <Link to="/guides">All guides</Link>
              <Link to="/shortcuts">Shortcuts &amp; tips</Link>
              <Link to="/browse">Browse skills</Link>
            </div>
            <div className="footer-col">
              <div className="footer-col-title">Resources</div>
              <Link to="/guides">Guides</Link>
              <Link to="/">Home</Link>
              <Link to="/browse">Browse skills</Link>
            </div>
          </div>
          <div className="footer-bottom">
            <span>A Lycoris Labs product</span>
            <span>{SKILLS.length} skills &middot; {CATEGORIES.length} categories &middot; {formatNum(TOTAL_DOWNLOADS)} downloads</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
