import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { GUIDES } from '../data/guides';
import { SKILLS, CATEGORIES } from '../data/skills';
import { formatNum } from '../data/helpers';
import useSEO from '../hooks/useSEO';

const TOTAL_DOWNLOADS = SKILLS.reduce((s, k) => s + k.downloads, 0);

export default function Guides() {
  useSEO({
    title: 'Guides',
    description: 'Learn how to install, write, and master Claude AI skills. Tutorials from beginner to advanced — getting started, best practices, Claude Code CLI, API integration, and more.',
    path: '/guides',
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
    <div className="guides-page">
      {/* ── NAV ── */}
      <nav aria-label="Main navigation">
        <Link to="/" className="nav-logo">
          <span className="logo-mark">SfC</span>
          Skillsfor<strong>Claude</strong>
        </Link>
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/browse">Browse</Link></li>
          <li><a className="active-link" aria-current="page">Guides</a></li>
          <li><Link to="/stacks">Stacks</Link></li>
          <li><Link to="/anti-patterns">Anti-Patterns</Link></li>
          <li><Link to="/search">Find Skill</Link></li>
        </ul>
        <Link to="/browse" className="nav-cta">
          Browse skills &rarr;
        </Link>
      </nav>

      <main>
      {/* ── HERO ── */}
      <section className="guides-hero">
        <div className="guides-hero-bg" />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="eyebrow" style={{ justifyContent: 'center' }}>
            <span className="eyebrow-dot" />
            Learn &amp; master
          </div>
          <h1 className="guides-hero-title">
            The complete guide to<br /><strong>SkillsforClaude.</strong>
          </h1>
          <p className="guides-hero-sub">
            Everything you need to know — from installing your first skill to building
            organization-wide skill libraries. Practical, no-fluff tutorials.
          </p>
          <div className="guides-hero-stats">
            <span>{GUIDES.length} guides</span>
            <span className="hero-proof-dot" />
            <span>Beginner to advanced</span>
            <span className="hero-proof-dot" />
            <span>Updated regularly</span>
          </div>
        </div>
      </section>

      {/* ── GUIDE CARDS ── */}
      <section className="guides-list-section">
        <div className="container">
          {/* Fundamentals */}
          <div className="guides-category-label reveal">Fundamentals</div>
          <div className="guides-grid">
            {GUIDES.filter(g => g.category === 'Fundamentals').map((guide) => (
              <Link
                key={guide.slug}
                to={`/guides/${guide.slug}`}
                className="guide-card reveal"
              >
                <div className="guide-card-icon" style={{ background: guide.bg, color: guide.color }}>
                  {guide.icon}
                </div>
                <div className="guide-card-body">
                  <h3 className="guide-card-title">{guide.title}</h3>
                  <p className="guide-card-desc">{guide.subtitle}</p>
                  <div className="guide-card-meta">
                    <span className={`guide-difficulty ${guide.difficulty.toLowerCase()}`}>{guide.difficulty}</span>
                    <span className="guide-read-time">{guide.readTime}</span>
                  </div>
                </div>
                <div className="guide-card-arrow">&rarr;</div>
              </Link>
            ))}
          </div>

          {/* Integration */}
          <div className="guides-category-label reveal" style={{ marginTop: '3rem' }}>Integration</div>
          <div className="guides-grid">
            {GUIDES.filter(g => g.category === 'Integration').map((guide) => (
              <Link
                key={guide.slug}
                to={`/guides/${guide.slug}`}
                className="guide-card reveal"
              >
                <div className="guide-card-icon" style={{ background: guide.bg, color: guide.color }}>
                  {guide.icon}
                </div>
                <div className="guide-card-body">
                  <h3 className="guide-card-title">{guide.title}</h3>
                  <p className="guide-card-desc">{guide.subtitle}</p>
                  <div className="guide-card-meta">
                    <span className={`guide-difficulty ${guide.difficulty.toLowerCase()}`}>{guide.difficulty}</span>
                    <span className="guide-read-time">{guide.readTime}</span>
                  </div>
                </div>
                <div className="guide-card-arrow">&rarr;</div>
              </Link>
            ))}
          </div>

          {/* Advanced */}
          <div className="guides-category-label reveal" style={{ marginTop: '3rem' }}>Advanced</div>
          <div className="guides-grid">
            {GUIDES.filter(g => g.category === 'Advanced').map((guide) => (
              <Link
                key={guide.slug}
                to={`/guides/${guide.slug}`}
                className="guide-card reveal"
              >
                <div className="guide-card-icon" style={{ background: guide.bg, color: guide.color }}>
                  {guide.icon}
                </div>
                <div className="guide-card-body">
                  <h3 className="guide-card-title">{guide.title}</h3>
                  <p className="guide-card-desc">{guide.subtitle}</p>
                  <div className="guide-card-meta">
                    <span className={`guide-difficulty ${guide.difficulty.toLowerCase()}`}>{guide.difficulty}</span>
                    <span className="guide-read-time">{guide.readTime}</span>
                  </div>
                </div>
                <div className="guide-card-arrow">&rarr;</div>
              </Link>
            ))}
          </div>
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
              <div className="footer-col-title">Guides</div>
              {GUIDES.slice(0, 4).map(g => (
                <Link key={g.slug} to={`/guides/${g.slug}`}>{g.title}</Link>
              ))}
            </div>
            <div className="footer-col">
              <div className="footer-col-title">Resources</div>
              <Link to="/guides">All guides</Link>
              <Link to="/">Home</Link>
              <Link to="/browse">Browse skills</Link>
            </div>
          </div>
          <div className="footer-bottom">
            <span>SkillsforClaude &mdash; MIT License &mdash; A Lycoris Labs product</span>
            <span>{SKILLS.length} skills &middot; {CATEGORIES.length} categories &middot; {formatNum(TOTAL_DOWNLOADS)} downloads</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
