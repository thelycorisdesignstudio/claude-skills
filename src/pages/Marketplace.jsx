import { useState, useEffect, useMemo, useCallback } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { CATEGORIES, SKILLS } from '../data/skills';
import SkillCard from '../components/SkillCard';
import SkillModal from '../components/SkillModal';
import useSEO from '../hooks/useSEO';

const ITEMS_PER_PAGE = 24;

export default function Marketplace({ showToast }) {
  const { categoryId } = useParams();
  const navigate = useNavigate();

  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState(categoryId || 'all');
  const [collection, setCollection] = useState(null);
  const [sort, setSort] = useState('popular');
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);
  const [selectedSkill, setSelectedSkill] = useState(null);

  const seoTitle = categoryId
    ? `${CATEGORIES.find(c => c.id === categoryId)?.name || 'Browse'} Skills`
    : 'Browse All Skills';
  const seoDesc = categoryId
    ? `Browse expert ${CATEGORIES.find(c => c.id === categoryId)?.name || ''} SKILL.md files for Claude AI. Download free, MIT-licensed skills.`
    : `Browse all ${SKILLS.length}+ expert SKILL.md files for Claude AI. Filter by category, search by keyword. Free and open source.`;
  const seoJsonLd = categoryId ? {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: `${CATEGORIES.find(c => c.id === categoryId)?.name || 'Browse'} Skills for Claude AI`,
    description: seoDesc,
    url: `https://skillsforclaude.thelycoris.com/browse/${categoryId}`,
    isPartOf: { '@type': 'WebSite', name: 'SkillsforClaude', url: 'https://skillsforclaude.thelycoris.com' },
    provider: { '@type': 'Organization', name: 'Lycoris Labs' },
  } : null;

  useSEO({
    title: seoTitle,
    description: seoDesc,
    path: categoryId ? `/browse/${categoryId}` : '/browse',
    jsonLd: seoJsonLd,
  });

  useEffect(() => {
    if (categoryId && categoryId !== activeCategory) {
      setActiveCategory(categoryId);
      setCollection(null);
      setVisibleCount(ITEMS_PER_PAGE);
    } else if (!categoryId && activeCategory !== 'all') {
      setActiveCategory('all');
      setCollection(null);
      setVisibleCount(ITEMS_PER_PAGE);
    }
  }, [categoryId, activeCategory]);

  useEffect(() => {
    const handler = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        document.getElementById('searchInput')?.focus();
      }
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, []);

  const filtered = useMemo(() => {
    let list = [...SKILLS];
    const q = search.toLowerCase().trim();

    if (activeCategory !== 'all') {
      list = list.filter((s) => s.category === activeCategory);
    }

    if (collection === 'popular') list = list.filter((s) => s.downloads > 2000);
    if (collection === 'new') list = list.filter((s) => s.badge === 'new');
    if (collection === 'official') list = list.filter((s) => s.badge === 'official');

    if (q) {
      list = list.filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.description.toLowerCase().includes(q) ||
          s.tags.some((t) => t.toLowerCase().includes(q)) ||
          (CATEGORIES.find((c) => c.id === s.category)?.name.toLowerCase().includes(q))
      );
    }

    if (sort === 'popular' || sort === 'downloads') list.sort((a, b) => b.downloads - a.downloads);
    if (sort === 'new') list.sort((a, b) => new Date(b.date) - new Date(a.date));
    if (sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name));

    return list;
  }, [search, activeCategory, collection, sort]);

  const shown = filtered.slice(0, visibleCount);

  const handleCategoryClick = useCallback((catId) => {
    setActiveCategory(catId);
    setCollection(null);
    setVisibleCount(ITEMS_PER_PAGE);
    navigate(catId === 'all' ? '/browse' : `/browse/${catId}`, { replace: true });
  }, [navigate]);

  const handleCollectionClick = useCallback((coll) => {
    setCollection(coll);
    setActiveCategory('all');
    setVisibleCount(ITEMS_PER_PAGE);
    navigate('/browse', { replace: true });
  }, [navigate]);

  const activeCat = CATEGORIES.find((c) => c.id === activeCategory);
  const contentTitle = collection
    ? { popular: 'Most popular', new: 'Recently added', official: 'Official skills' }[collection]
    : activeCategory === 'all'
      ? 'All skills'
      : activeCat?.name || 'All skills';
  const contentSub = collection
    ? { popular: 'Skills the community reaches for most', new: 'Fresh skills added recently', official: 'Core skills maintained by Lycoris Labs' }[collection]
    : activeCategory === 'all'
      ? 'Every skill in the catalog'
      : `${activeCat?.name} skills — curated for your workflow`;

  return (
    <div style={{ minHeight: '100vh', background: 'var(--surface)' }}>
      {/* APP NAV */}
      <nav className="app-nav" aria-label="Main navigation">
        <Link to="/" className="app-logo">
          <span className="logo-mark">SfC</span>
          Skillsfor<strong>Claude</strong>
        </Link>
        <div className="app-search">
          <span className="app-search-icon">&#8981;</span>
          <input
            type="text"
            id="searchInput"
            placeholder={`Search ${SKILLS.length} skills... try 'react', 'sql', 'pitch deck'`}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <span className="app-search-kbd">&#8984;K</span>
        </div>
        <div className="app-nav-right">
          <div className="app-counter">
            <strong>{filtered.length}</strong> skills
          </div>
          <a href="https://github.com/thelycorisdesignstudio/claude-skills" target="_blank" rel="noopener noreferrer" className="nav-github" aria-label="Star us on GitHub">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>
            <span>Star</span>
          </a>
          <Link to="/" className="back-btn">&larr; Home</Link>
        </div>
      </nav>

      <div className="marketplace">
        {/* SIDEBAR */}
        <aside className="sidebar" aria-label="Filter skills">
          <div className="sidebar-section">
            <div className="sidebar-title">Collections</div>
            <Link
              to="/browse"
              className={`filter-item${activeCategory === 'all' && !collection ? ' active' : ''}`}
              onClick={(e) => { e.preventDefault(); handleCategoryClick('all'); }}
            >
              <span className="fi-label">
                <span className="fi-dot" style={{ background: 'var(--text-primary)' }} />
                All skills
              </span>
              <span className="fi-count">{SKILLS.length}</span>
            </Link>
            <div
              className={`filter-item${collection === 'popular' ? ' active' : ''}`}
              onClick={() => handleCollectionClick('popular')}
            >
              <span className="fi-label">
                <span className="fi-dot" style={{ background: 'var(--amber-400)' }} />
                Most popular
              </span>
              <span className="fi-count">{SKILLS.filter((s) => s.downloads > 2000).length}</span>
            </div>
            <div
              className={`filter-item${collection === 'new' ? ' active' : ''}`}
              onClick={() => handleCollectionClick('new')}
            >
              <span className="fi-label">
                <span className="fi-dot" style={{ background: 'var(--teal-400)' }} />
                Recently added
              </span>
              <span className="fi-count">{SKILLS.filter((s) => s.badge === 'new').length}</span>
            </div>
            <div
              className={`filter-item${collection === 'official' ? ' active' : ''}`}
              onClick={() => handleCollectionClick('official')}
            >
              <span className="fi-label">
                <span className="fi-dot" style={{ background: 'var(--blue-900)' }} />
                Official
              </span>
              <span className="fi-count">{SKILLS.filter((s) => s.badge === 'official').length}</span>
            </div>
          </div>

          <div className="sidebar-section">
            <div className="sidebar-title">Categories</div>
            {CATEGORIES.map((c) => (
              <Link
                key={c.id}
                to={`/browse/${c.id}`}
                className={`filter-item${activeCategory === c.id && !collection ? ' active' : ''}`}
                onClick={(e) => { e.preventDefault(); handleCategoryClick(c.id); }}
              >
                <span className="fi-label">
                  <span className="fi-dot" style={{ background: c.color }} />
                  {c.name}
                </span>
                <span className="fi-count">{SKILLS.filter((s) => s.category === c.id).length}</span>
              </Link>
            ))}
          </div>
        </aside>

        {/* CONTENT */}
        <main className="content" role="main">
          <div className="content-head">
            <div>
              <h1 className="content-title">{contentTitle}</h1>
              <p className="content-sub">{contentSub}</p>
            </div>
            <div className="sort-row">
              <span className="sort-label">Sort</span>
              <select
                className="sort-select"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
              >
                <option value="popular">Most popular</option>
                <option value="new">Newest first</option>
                <option value="name">A &rarr; Z</option>
              </select>
            </div>
          </div>

          <div className="skills-grid">
            {shown.length === 0 ? (
              <div className="empty-state">
                <h3>No skills match your filter</h3>
                <p>Try clearing your search or picking a different category.</p>
              </div>
            ) : (
              shown.map((s) => (
                <SkillCard
                  key={s.id}
                  skill={s}
                  onClick={() => setSelectedSkill(s)}
                  showToast={showToast}
                />
              ))
            )}
          </div>

          {filtered.length > visibleCount && (
            <div className="load-more-wrap">
              <button className="load-more" onClick={() => setVisibleCount((v) => v + ITEMS_PER_PAGE)}>
                Load more skills
              </button>
            </div>
          )}
        </main>
      </div>

      {selectedSkill && (
        <SkillModal
          skill={selectedSkill}
          onClose={() => setSelectedSkill(null)}
          showToast={showToast}
        />
      )}
    </div>
  );
}
