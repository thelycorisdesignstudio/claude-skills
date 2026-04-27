import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { GUIDES } from '../data/guides';
import { SKILLS, CATEGORIES } from '../data/skills';
import { formatNum } from '../data/helpers';
import useSEO from '../hooks/useSEO';

const TOTAL_DOWNLOADS = SKILLS.reduce((s, k) => s + k.downloads, 0);

function renderMarkdown(md) {
  // Simple markdown renderer for guide content
  const lines = md.split('\n');
  const html = [];
  let inCodeBlock = false;
  let codeContent = '';
  let codeLang = '';
  let inList = false;
  let listItems = [];
  let inTable = false;
  let tableRows = [];
  let tableHeader = false;

  const flushList = () => {
    if (listItems.length) {
      html.push(`<ul class="gd-list">${listItems.join('')}</ul>`);
      listItems = [];
      inList = false;
    }
  };

  const flushTable = () => {
    if (tableRows.length) {
      const header = tableRows[0];
      const body = tableRows.slice(1);
      html.push(`<div class="gd-table-wrap"><table class="gd-table"><thead>${header}</thead><tbody>${body.join('')}</tbody></table></div>`);
      tableRows = [];
      inTable = false;
    }
  };

  const escapeHtml = (str) => str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  const inlineFormat = (text) => {
    return text
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.+?)\*/g, '<em>$1</em>')
      .replace(/`(.+?)`/g, '<code class="gd-inline-code">$1</code>')
      .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2" class="gd-link">$1</a>');
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // Code blocks
    if (line.startsWith('```')) {
      if (inCodeBlock) {
        html.push(`<pre class="gd-code-block"><code>${escapeHtml(codeContent.trim())}</code></pre>`);
        inCodeBlock = false;
        codeContent = '';
        codeLang = '';
      } else {
        flushList();
        flushTable();
        inCodeBlock = true;
        codeLang = line.slice(3).trim();
      }
      continue;
    }

    if (inCodeBlock) {
      codeContent += line + '\n';
      continue;
    }

    // Table rows
    if (line.startsWith('|') && line.endsWith('|')) {
      flushList();
      const cells = line.split('|').filter(c => c.trim()).map(c => c.trim());
      // Check if separator row
      if (cells.every(c => /^[-:]+$/.test(c))) {
        tableHeader = true;
        continue;
      }
      if (!inTable) {
        inTable = true;
        tableRows.push(`<tr>${cells.map(c => `<th>${inlineFormat(c)}</th>`).join('')}</tr>`);
      } else {
        tableRows.push(`<tr>${cells.map(c => `<td>${inlineFormat(c)}</td>`).join('')}</tr>`);
      }
      continue;
    } else if (inTable) {
      flushTable();
    }

    // Headers
    if (line.startsWith('### ')) {
      flushList();
      html.push(`<h4 class="gd-h3">${inlineFormat(line.slice(4))}</h4>`);
      continue;
    }
    if (line.startsWith('## ')) {
      flushList();
      html.push(`<h3 class="gd-h2">${inlineFormat(line.slice(3))}</h3>`);
      continue;
    }

    // List items
    if (line.match(/^[-*] /)) {
      inList = true;
      const content = line.replace(/^[-*] /, '');
      // Check for checkbox
      if (content.startsWith('[ ] ')) {
        listItems.push(`<li class="gd-check">${inlineFormat(content.slice(4))}</li>`);
      } else {
        listItems.push(`<li>${inlineFormat(content)}</li>`);
      }
      continue;
    }

    // Numbered list
    if (line.match(/^\d+\. /)) {
      const content = line.replace(/^\d+\. /, '');
      if (!inList) {
        inList = true;
      }
      listItems.push(`<li>${inlineFormat(content)}</li>`);
      continue;
    }

    if (inList && line.trim() === '') {
      flushList();
      continue;
    }

    if (inList && line.startsWith('   ')) {
      // continuation of list item
      if (listItems.length) {
        listItems[listItems.length - 1] = listItems[listItems.length - 1].replace('</li>', ` ${inlineFormat(line.trim())}</li>`);
      }
      continue;
    }

    flushList();

    // Empty line
    if (line.trim() === '') {
      continue;
    }

    // Paragraph
    html.push(`<p class="gd-p">${inlineFormat(line)}</p>`);
  }

  flushList();
  flushTable();

  return html.join('\n');
}

export default function GuideDetail() {
  const { slug } = useParams();
  const guide = GUIDES.find(g => g.slug === slug);
  const guideIndex = GUIDES.findIndex(g => g.slug === slug);
  const prevGuide = guideIndex > 0 ? GUIDES[guideIndex - 1] : null;
  const nextGuide = guideIndex < GUIDES.length - 1 ? GUIDES[guideIndex + 1] : null;

  useSEO({
    title: guide ? guide.title : 'Guide Not Found',
    description: guide ? `${guide.subtitle} — ${guide.difficulty} level, ${guide.readTime} read.` : 'The requested guide could not be found.',
    path: `/guides/${slug}`,
    type: 'article',
    article: guide ? {
      author: 'Lycoris Labs',
      section: guide.category,
      tags: ['Claude AI', 'SKILL.md', guide.category, guide.difficulty],
    } : null,
    jsonLd: guide ? {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: guide.title,
      description: guide.subtitle,
      author: { '@type': 'Organization', name: 'Lycoris Labs' },
      publisher: { '@type': 'Organization', name: 'Lycoris Labs', url: 'https://skillsforclaude.thelycoris.com' },
      url: `https://skillsforclaude.thelycoris.com/guides/${slug}`,
      inLanguage: 'en',
      isAccessibleForFree: true,
      proficiencyLevel: guide.difficulty,
      timeRequired: guide.readTime.replace(' read', ''),
      about: { '@type': 'Thing', name: 'Claude AI Skills' },
    } : null,
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!guide) {
    return (
      <div className="guides-page">
        <nav aria-label="Main navigation">
          <Link to="/" className="nav-logo">
            <span className="logo-mark">SfC</span>
            Skillsfor<strong>Claude</strong>
          </Link>
          <Link to="/guides" className="nav-cta">
            All guides &rarr;
          </Link>
        </nav>
        <main>
          <section style={{ padding: '12rem 2rem 6rem', textAlign: 'center' }}>
            <h2 className="section-title">Guide not found</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
              The guide you're looking for doesn't exist.
            </p>
            <Link to="/guides" className="btn-primary">
              Browse all guides &rarr;
            </Link>
          </section>
        </main>
      </div>
    );
  }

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
          <li><Link to="/guides" className="active-link">Guides</Link></li>
          <li><Link to="/shortcuts">Shortcuts</Link></li>
        </ul>
        <Link to="/browse" className="nav-cta">
          Browse skills &rarr;
        </Link>
      </nav>

      <main>
      {/* ── GUIDE HEADER ── */}
      <section className="guide-detail-hero">
        <div className="container-sm">
          <div className="guide-breadcrumb">
            <Link to="/guides">Guides</Link>
            <span>/</span>
            <span>{guide.category}</span>
          </div>
          <div className="guide-detail-meta-row">
            <span className={`guide-difficulty ${guide.difficulty.toLowerCase()}`}>{guide.difficulty}</span>
            <span className="guide-read-time">{guide.readTime}</span>
          </div>
          <h1 className="guide-detail-title">{guide.title}</h1>
          <p className="guide-detail-sub">{guide.subtitle}</p>
        </div>
      </section>

      {/* ── GUIDE CONTENT ── */}
      <section className="guide-detail-content">
        <div className="container-sm">
          <article
            className="guide-body"
            dangerouslySetInnerHTML={{ __html: renderMarkdown(guide.content) }}
          />
        </div>
      </section>

      {/* ── NAV BETWEEN GUIDES ── */}
      <section className="guide-nav-section">
        <div className="container-sm">
          <div className="guide-nav-grid">
            {prevGuide ? (
              <Link to={`/guides/${prevGuide.slug}`} className="guide-nav-card">
                <div className="guide-nav-dir">&larr; Previous</div>
                <div className="guide-nav-title">{prevGuide.title}</div>
              </Link>
            ) : <div />}
            {nextGuide ? (
              <Link to={`/guides/${nextGuide.slug}`} className="guide-nav-card next">
                <div className="guide-nav-dir">Next &rarr;</div>
                <div className="guide-nav-title">{nextGuide.title}</div>
              </Link>
            ) : <div />}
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
