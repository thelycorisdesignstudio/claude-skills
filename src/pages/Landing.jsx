import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CATEGORIES, SKILLS } from '../data/skills';
import { GUIDES } from '../data/guides';
import { formatNum, downloadSkillFile, copySkillContent } from '../data/helpers';
import useSEO from '../hooks/useSEO';

const POPULAR_SKILLS = SKILLS.filter(s => s.badge === 'popular').slice(0, 6);
const TOTAL_DOWNLOADS = SKILLS.reduce((s, k) => s + k.downloads, 0);
const HAS_CATEGORY = (id) => CATEGORIES.some((c) => c.id === id);

export default function Landing() {
  const [previewSkill, setPreviewSkill] = useState(SKILLS.find(s => s.id === 'react-component'));
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  useSEO({
    title: null,
    description: `Browse, copy, and download ${SKILLS.length}+ expert SKILL.md files that turn Claude into a domain specialist. Code review, blog writing, legal drafts, data pipelines, and more. 100% free, MIT licensed.`,
    path: '/',
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) { e.target.classList.add('visible'); }
        });
      },
      { threshold: 0.08 }
    );
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCopyPreview = () => {
    copySkillContent(previewSkill)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      })
      .catch(() => {
        setCopied(false);
      });
  };

  const faqs = [
    { q: 'What exactly is a SKILL.md file?', a: 'A SKILL.md file is a markdown document that contains structured instructions, best practices, and examples for a specific domain. When placed in Claude\'s skill directory, Claude reads it and applies that expertise automatically whenever a relevant request comes in. Think of it as giving Claude a specialist brain for one specific job.' },
    { q: 'How do I install a skill into Claude Code?', a: 'Create a folder inside ~/.claude/skills/ (e.g., ~/.claude/skills/code-review/), then place the SKILL.md file inside it. Claude Code automatically detects and uses it. No restart needed. You can also paste the content directly into a project\'s system prompt or upload it via the Claude API.' },
    { q: 'Are these skills free to use?', a: 'Yes, 100%. Every skill is MIT licensed. You can use them commercially, modify them, redistribute them, or build on top of them. No attribution required (though appreciated).' },
    { q: 'Can I write my own skills?', a: 'Absolutely. Skills are just markdown files with a specific structure: frontmatter (name, description, trigger), followed by sections for core rules, output format, examples, and things to avoid. Browse existing skills for inspiration, then create your own for your specific workflows.' },
    { q: 'Do skills work with the Claude API?', a: 'Yes. You can include skill content as part of the system prompt when making API calls. The skills are designed to work everywhere Claude does: Claude Code CLI, Claude.ai projects, and the Anthropic API.' },
    { q: 'How are these different from regular prompts?', a: 'Skills are persistent and structured. A prompt is a one-time instruction. A skill lives in your Claude setup and activates automatically when relevant. Skills also follow a tested format with rules, examples, and anti-patterns that produce consistently better results than ad-hoc prompting.' },
  ];

  return (
    <div className="landing-page">
      {/* ── VISIONFUND ANIMATED GRADIENT BACKGROUND ──────── */}
      <div className="vf-gradient-bg" aria-hidden="true">
        <div className="vf-gradient-blob vf-blob-1" />
        <div className="vf-gradient-blob vf-blob-2" />
        <div className="vf-gradient-blob vf-blob-3" />
        <div className="vf-gradient-blob vf-blob-4" />
        <div className="vf-gradient-blob vf-blob-5" />
      </div>

      {/* ── NAV ──────────────────────────────────────────── */}
      <nav aria-label="Main navigation">
        <Link to="/" className="nav-logo">
          <span className="logo-mark">SfC</span>
          Skillsfor<strong>Claude</strong>
        </Link>
        <ul className="nav-links">
          <li><a href="#preview" onClick={(e) => { e.preventDefault(); scrollTo('preview'); }}>Preview</a></li>
          <li><a href="#categories" onClick={(e) => { e.preventDefault(); scrollTo('categories'); }}>Categories</a></li>
          <li><Link to="/guides">Guides</Link></li>
          <li><Link to="/stacks">Stacks</Link></li>
          <li><Link to="/anti-patterns">Anti-Patterns</Link></li>
          <li><Link to="/search">Find Skill</Link></li>
        </ul>
        <div className="nav-right-group">
          <a href="https://github.com/thelycorisdesignstudio/claude-skills" target="_blank" rel="noopener noreferrer" className="nav-github" aria-label="Star us on GitHub">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>
            <span>Star</span>
          </a>
          <Link to="/browse" className="nav-cta">
            Browse skills &rarr;
          </Link>
        </div>
      </nav>

      <main>
      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-noise" />
        <div className="hero-orb hero-orb-1" />
        <div className="hero-orb hero-orb-2" />
        <div className="hero-orb hero-orb-3" />

        <div className="hero-content">
          <div className="eyebrow">
            <span className="eyebrow-dot" />
            Open-source skill catalog for Claude &middot; by Lycoris Labs
          </div>
          <h1 className="hero-title">
            <span className="hero-title-line">
              <span className="hero-title-line-inner">Give Claude</span>
            </span>
            <span className="hero-title-line">
              <span className="hero-title-line-inner"><strong>real expertise.</strong></span>
            </span>
          </h1>
          <p className="hero-sub">
            Drop-in SKILL.md files that turn Claude into a domain specialist — from
            senior code reviews to legal contract drafting. Browse. Copy. Done.
          </p>
          <div className="hero-actions">
            <Link to="/browse" className="btn-primary">
              Browse {SKILLS.length} skills &rarr;
            </Link>
            <a href="#preview" className="btn-secondary" onClick={(e) => { e.preventDefault(); scrollTo('preview'); }}>
              See a live preview
            </a>
          </div>
          <div className="hero-proof">
            <span>100% free</span>
            <span className="hero-proof-dot" />
            <span>MIT licensed</span>
            <span className="hero-proof-dot" />
            <span>Works with Claude Code &amp; API</span>
            <span className="hero-proof-dot" />
            <span>No sign-up</span>
          </div>
        </div>

        <div className="hero-stats">
          <div>
            <div className="hs-val"><strong>{SKILLS.length}</strong></div>
            <div className="hs-key">Expert Skills</div>
          </div>
          <div>
            <div className="hs-val"><strong>{CATEGORIES.length}</strong></div>
            <div className="hs-key">Categories</div>
          </div>
          <div>
            <div className="hs-val"><strong>{Math.round(TOTAL_DOWNLOADS / 1000)}k</strong></div>
            <div className="hs-key">Downloads</div>
          </div>
          <div>
            <div className="hs-val"><strong>34k</strong></div>
            <div className="hs-key">Site Visits</div>
          </div>
        </div>

        {/* Floating skill previews behind hero */}
        <div className="hero-float-cards">
          {POPULAR_SKILLS.slice(0, 4).map((s, i) => {
            const cat = CATEGORIES.find(c => c.id === s.category);
            return (
              <div key={s.id} className={`hero-float-card hfc-${i + 1}`}>
                <div className="hfc-icon" style={{ background: cat?.bg, color: cat?.color }}>{cat?.icon}</div>
                <div>
                  <div className="hfc-name">{s.name}</div>
                  <div className="hfc-dl">{formatNum(s.downloads)} downloads</div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <div className="vf-gradient-bar" style={{ margin: '0 auto', maxWidth: '1200px' }} />

      {/* ── LIVE PREVIEW ─────────────────────────────────── */}
      <section id="preview" className="preview-section">
        <div className="container">
          <div className="section-label reveal">Try before you install</div>
          <h2 className="section-title reveal">
            Preview any skill.<br /><strong>Copy it in one click.</strong>
          </h2>
          <p className="section-body reveal" style={{ marginBottom: '3rem' }}>
            Every skill is a plain markdown file. Read the full content before you commit.
            Click any skill below to see what Claude gets when you install it.
          </p>

          <div className="preview-layout reveal">
            <div className="preview-picker">
              <div className="preview-picker-title">Popular skills</div>
              {POPULAR_SKILLS.map(s => {
                const cat = CATEGORIES.find(c => c.id === s.category);
                return (
                  <div
                    key={s.id}
                    className={`preview-pick${previewSkill.id === s.id ? ' active' : ''}`}
                    onClick={() => { setPreviewSkill(s); setCopied(false); }}
                  >
                    <div className="pp-icon" style={{ background: cat?.bg, color: cat?.color }}>{cat?.icon}</div>
                    <div>
                      <div className="pp-name">{s.name}</div>
                      <div className="pp-cat">{cat?.name}</div>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="preview-code-wrap">
              <div className="preview-code-header">
                <div className="preview-code-dots">
                  <span /><span /><span />
                </div>
                <span className="preview-code-filename">
                  {previewSkill.id}.SKILL.md
                </span>
                <div className="preview-code-actions">
                  <button className="preview-copy-btn" onClick={handleCopyPreview}>
                    {copied ? 'Copied!' : 'Copy'}
                  </button>
                  <button className="preview-dl-btn" onClick={() => downloadSkillFile(previewSkill)}>
                    Download
                  </button>
                </div>
              </div>
              <pre className="preview-code">
                {previewSkill.content.substring(0, 1600)}{previewSkill.content.length > 1600 ? '\n\n... (click Copy or Download for full content)' : ''}
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* ── WHAT IS A SKILL ──────────────────────────────── */}
      <section id="what" className="what-section">
        <div className="container">
          <div className="section-label reveal">What's a skill</div>
          <h2 className="section-title reveal">
            A markdown file that<br /><strong>teaches Claude a craft.</strong>
          </h2>

          <div className="what-grid reveal">
            <div className="what-text">
              <h3>One file. One job. Surgical focus.</h3>
              <p>
                A Claude skill is a single <code style={{ background: 'var(--surface)', padding: '2px 6px', borderRadius: 4, fontSize: 13 }}>SKILL.md</code> file
                packed with condensed expertise — domain rules, edge cases, output formats,
                and real examples — for one specific task.
              </p>
              <p>
                When Claude reads a skill, it doesn't just follow instructions. It absorbs the mental model of a specialist:
                how a senior engineer reviews code, how a lawyer structures an NDA, how a data engineer designs a pipeline.
              </p>
              <p>
                No fine-tuning. No prompting gymnastics. No re-explaining the same standards every session.
                Write it once. Use it forever.
              </p>

              <div className="what-benefits">
                <div className="what-benefit">
                  <div className="wb-icon">01</div>
                  <div>
                    <strong>Persistent</strong>
                    <span>Skills stay active across all your conversations</span>
                  </div>
                </div>
                <div className="what-benefit">
                  <div className="wb-icon">02</div>
                  <div>
                    <strong>Composable</strong>
                    <span>Install as many skills as you need — they don't conflict</span>
                  </div>
                </div>
                <div className="what-benefit">
                  <div className="wb-icon">03</div>
                  <div>
                    <strong>Editable</strong>
                    <span>Tweak any skill to match your exact workflow</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="what-code">
              <span className="wc-com">---</span>{'\n'}
              <span className="wc-key">name:</span> <span className="wc-str">Senior Code Review</span>{'\n'}
              <span className="wc-key">trigger:</span> <span className="wc-str">When asked to</span>{'\n'}
              {'  '}<span className="wc-str">review code or a pull request</span>{'\n'}
              <span className="wc-com">---</span>{'\n\n'}
              <span className="wc-tag"># Senior Code Review</span>{'\n\n'}
              Review in this priority order:{'\n\n'}
              <span className="wc-key">1.</span> <strong style={{ color: '#fff' }}>Correctness</strong> — trace{'\n'}
              {'   '}logic for happy path + edge case{'\n'}
              <span className="wc-key">2.</span> <strong style={{ color: '#fff' }}>Security</strong> — injection,{'\n'}
              {'   '}auth, secrets, CSRF, XSS{'\n'}
              <span className="wc-key">3.</span> <strong style={{ color: '#fff' }}>Performance</strong> — N+1,{'\n'}
              {'   '}unnecessary work, memory leaks{'\n'}
              <span className="wc-key">4.</span> <strong style={{ color: '#fff' }}>Readability</strong> — naming,{'\n'}
              {'   '}function size, abstraction level{'\n'}
              <span className="wc-key">5.</span> <strong style={{ color: '#fff' }}>Testing</strong> — what's NOT{'\n'}
              {'   '}tested? Behavior vs implementation?{'\n\n'}
              <span className="wc-com">## Output format</span>{'\n'}
              {'Summary → Critical → Important → Minor'}{'\n'}
              {'Each issue: line ref + why + fix'}
            </div>
          </div>
        </div>
      </section>

      {/* ── CATEGORIES ───────────────────────────────────── */}
      <section id="categories" className="categories-section">
        <div className="container">
          <div className="section-label reveal">Browse by category</div>
          <h2 className="section-title reveal">
            Pick a discipline.<br /><strong>Get the toolkit.</strong>
          </h2>
          <p className="section-body reveal">
            Every skill is tagged, categorized, and built with real domain knowledge. No
            AI-generated filler. Real expertise from people who ship.
          </p>
          <div className="cat-grid">
            {CATEGORIES.map((c) => {
              const count = SKILLS.filter((s) => s.category === c.id).length;
              return (
                <Link
                  key={c.id}
                  to={`/browse/${c.id}`}
                  className="cat-card reveal"
                  style={{ color: c.color }}
                >
                  <div className="cat-icon" style={{ background: c.bg, color: c.color }}>
                    {c.icon}
                  </div>
                  <div className="cat-name">{c.name}</div>
                  <div className="cat-count">{count} skills</div>
                  <div className="cat-arrow">&rarr;</div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS (Terminal style) ────────────────── */}
      <section id="how-it-works" className="howto-section">
        <div className="container">
          <div className="howto-grid">
            <div className="howto-text">
              <div className="section-label reveal">How to use a skill</div>
              <h2 className="section-title reveal">
                Three commands from<br /><strong>zero to expert.</strong>
              </h2>
              <div className="howto-steps">
                <div className="howto-step reveal">
                  <div className="howto-num">01</div>
                  <div>
                    <h4>Find a skill</h4>
                    <p>Browse the catalog, search by keyword, or filter by category. Preview the full SKILL.md before you commit.</p>
                  </div>
                </div>
                <div className="howto-step reveal">
                  <div className="howto-num">02</div>
                  <div>
                    <h4>Copy or download</h4>
                    <p>One click — no account, no payment. Copy to clipboard or download as a .md file. Everything is MIT licensed.</p>
                  </div>
                </div>
                <div className="howto-step reveal">
                  <div className="howto-num">03</div>
                  <div>
                    <h4>Drop it in</h4>
                    <p>Place the file in your Claude skills directory. Claude picks it up automatically and uses it whenever relevant.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="howto-terminal reveal">
              <div className="terminal-chrome">
                <div className="terminal-dots">
                  <span className="td-r" /><span className="td-y" /><span className="td-g" />
                </div>
                <span className="terminal-title">Terminal</span>
              </div>
              <div className="terminal-body">
                <div className="tl"><span className="t-prompt">~</span> <span className="t-dim"># Create a skills directory</span></div>
                <div className="tl"><span className="t-prompt">~</span> mkdir -p <span className="t-str">~/.claude/skills/code-review</span></div>
                <div className="tl">&nbsp;</div>
                <div className="tl"><span className="t-prompt">~</span> <span className="t-dim"># Download a skill from SkillsforClaude</span></div>
                <div className="tl"><span className="t-prompt">~</span> cp ~/Downloads/<span className="t-str">code-review.SKILL.md</span> \</div>
                <div className="tl">{'     '}<span className="t-str">~/.claude/skills/code-review/SKILL.md</span></div>
                <div className="tl">&nbsp;</div>
                <div className="tl"><span className="t-prompt">~</span> <span className="t-dim"># That's it. Claude now reviews code</span></div>
                <div className="tl"><span className="t-prompt">~</span> <span className="t-dim"># like a principal engineer.</span></div>
                <div className="tl">&nbsp;</div>
                <div className="tl"><span className="t-prompt">~</span> claude <span className="t-str">"review this PR for security issues"</span></div>
                <div className="tl">&nbsp;</div>
                <div className="tl t-success">
                  Skill loaded: Senior Code Review (v1.0.0)
                </div>
                <div className="tl t-success">
                  Reviewing with principal-engineer rigor...
                </div>
                <div className="tl">&nbsp;</div>
                <div className="tl"><span className="t-cursor" /></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURED PACKS ───────────────────────────────── */}
      <section id="featured" className="featured-section">
        <div className="container">
          <div className="section-label reveal">Featured packs</div>
          <h2 className="section-title reveal">
            Curated bundles for<br /><strong>common roles.</strong>
          </h2>

          <div className="packs-grid">
            <Link to="/browse/coding" className="pack-card big reveal">
              <div>
                <div className="pack-tag">Editor's pick</div>
                <h3 className="pack-title">The Full-Stack<br />Engineer Pack</h3>
                <p className="pack-desc">
                  Production React components, senior code reviews, REST API design, Dockerfile
                  optimization, CI/CD pipelines, Terraform modules, and SQL optimization.
                  Everything you need to ship with Claude as your pair programmer.
                </p>
              </div>
              <div className="pack-footer">
                <span>{SKILLS.filter(s => ['coding', 'devops', 'backend'].includes(s.category)).length} skills</span>
                <span className="pack-cta">Explore pack &rarr;</span>
              </div>
            </Link>

            <Link to="/browse/writing" className="pack-card reveal">
              <div className="pack-tag">Content</div>
              <h3 className="pack-title">Writer's Toolkit</h3>
              <p className="pack-desc">
                Blog posts that people finish reading, cold emails that get replies, and technical docs developers actually use.
              </p>
              <div className="pack-footer">
                <span>{SKILLS.filter(s => ['writing', 'marketing'].includes(s.category)).length} skills</span>
                <span className="pack-cta">Open &rarr;</span>
              </div>
            </Link>

            <Link to="/browse/business" className="pack-card reveal">
              <div className="pack-tag">Founders</div>
              <h3 className="pack-title">Zero-to-Pitch</h3>
              <p className="pack-desc">
                Pitch decks, OKRs, competitive analysis, market sizing, and user research scripts.
              </p>
              <div className="pack-footer">
                <span>{SKILLS.filter(s => ['business', 'research'].includes(s.category)).length} skills</span>
                <span className="pack-cta">Open &rarr;</span>
              </div>
            </Link>

            {HAS_CATEGORY('communication') && (
              <Link to="/browse/communication" className="pack-card reveal">
                <div className="pack-tag">Communication</div>
                <h3 className="pack-title">Leadership Comms Pack</h3>
                <p className="pack-desc">
                  Meeting facilitation, stakeholder updates, hard-conversation scripts, and negotiation templates for high-trust collaboration.
                </p>
                <div className="pack-footer">
                  <span>{SKILLS.filter(s => s.category === 'communication').length} skills</span>
                  <span className="pack-cta">Open &rarr;</span>
                </div>
              </Link>
            )}

            {HAS_CATEGORY('research') && (
              <Link to="/browse/research" className="pack-card reveal">
                <div className="pack-tag">Research</div>
                <h3 className="pack-title">Insight Builder Kit</h3>
                <p className="pack-desc">
                  User interviews, competitive studies, synthesis templates, and decision-ready insight frameworks.
                </p>
                <div className="pack-footer">
                  <span>{SKILLS.filter(s => s.category === 'research').length} skills</span>
                  <span className="pack-cta">Open &rarr;</span>
                </div>
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* ── BEFORE / AFTER ───────────────────────────────── */}
      <section className="compare-section">
        <div className="container">
          <div className="section-label reveal" style={{ textAlign: 'center' }}>The difference</div>
          <h2 className="section-title reveal" style={{ textAlign: 'center' }}>
            Claude without skills vs.<br /><strong>Claude with skills.</strong>
          </h2>
          <div className="compare-grid reveal">
            <div className="compare-card compare-before">
              <div className="compare-label">Without skills</div>
              <div className="compare-body">
                <div className="cb-line">"Review this code"</div>
                <div className="cb-result">
                  <p>Generic feedback. Misses security patterns. Rubber-stamps instead of catching real issues. No consistent review framework.</p>
                  <ul>
                    <li>Vague suggestions: "consider adding error handling"</li>
                    <li>Misses N+1 queries and SQL injection</li>
                    <li>No structured output — just a wall of text</li>
                    <li>Different quality every time</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="compare-card compare-after">
              <div className="compare-label">With skills</div>
              <div className="compare-body">
                <div className="cb-line">"Review this code"</div>
                <div className="cb-result">
                  <p>Principal-engineer rigor. Prioritized by severity. Security, performance, correctness checked systematically.</p>
                  <ul>
                    <li>Structured: Critical &rarr; Important &rarr; Minor</li>
                    <li>Catches injection, N+1, race conditions</li>
                    <li>Line-specific refs with fix suggestions</li>
                    <li>Same high standard every single time</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── GUIDES PREVIEW ──────────────────────────────── */}
      <section id="guides" className="guides-preview-section">
        <div className="container">
          <div className="section-label reveal" style={{ textAlign: 'center' }}>Learn &amp; master</div>
          <h2 className="section-title reveal" style={{ textAlign: 'center' }}>
            In-depth guides to<br /><strong>use skills wisely.</strong>
          </h2>
          <p className="section-body reveal" style={{ textAlign: 'center', margin: '0 auto 3rem' }}>
            From getting started to advanced patterns — practical, no-fluff tutorials
            that help you get the most out of SkillsforClaude.
          </p>
          <div className="guides-preview-grid">
            {GUIDES.slice(0, 3).map((guide) => (
              <Link
                key={guide.slug}
                to={`/guides/${guide.slug}`}
                className="guide-preview-card reveal"
              >
                <div className="gpc-icon" style={{ background: guide.bg, color: guide.color }}>
                  {guide.icon}
                </div>
                <div className="gpc-category">{guide.category}</div>
                <h3 className="gpc-title">{guide.title}</h3>
                <p className="gpc-desc">{guide.subtitle}</p>
                <div className="gpc-meta">
                  <span className={`guide-difficulty ${guide.difficulty.toLowerCase()}`}>{guide.difficulty}</span>
                  <span className="guide-read-time">{guide.readTime}</span>
                </div>
                <div className="gpc-cta">Read guide &rarr;</div>
              </Link>
            ))}
          </div>
          <div className="guides-preview-more reveal">
            <Link to="/guides" className="btn-secondary">
              View all {GUIDES.length} guides &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────────── */}
      <section className="testimonials-section">
        <div className="container">
          <div className="section-label reveal" style={{ textAlign: 'center' }}>What people say</div>
          <h2 className="section-title reveal" style={{ textAlign: 'center' }}>
            Used by developers,<br /><strong>writers, and teams.</strong>
          </h2>
          <div className="testimonials-grid">
            <div className="testimonial-card reveal">
              <div className="testimonial-quote">
                "The code review skill caught a SQL injection vulnerability that our entire team missed.
                It's like having a principal engineer on call 24/7."
              </div>
              <div className="testimonial-author">
                <div className="testimonial-avatar" style={{ background: 'rgba(37,99,235,0.1)', color: '#2563eb' }}>JM</div>
                <div>
                  <div className="testimonial-name">Jake Morrison</div>
                  <div className="testimonial-role">Senior Engineer, Fintech Startup</div>
                </div>
              </div>
            </div>
            <div className="testimonial-card reveal">
              <div className="testimonial-quote">
                "I write 3-4 blog posts per week now. The blog writing skill nails the structure every time —
                hooks, examples, conclusions. My editor barely has to touch them."
              </div>
              <div className="testimonial-author">
                <div className="testimonial-avatar" style={{ background: 'rgba(37,99,235,0.1)', color: '#2563eb' }}>SA</div>
                <div>
                  <div className="testimonial-name">Sarah Adeyemi</div>
                  <div className="testimonial-role">Content Lead, B2B SaaS</div>
                </div>
              </div>
            </div>
            <div className="testimonial-card reveal">
              <div className="testimonial-quote">
                "We installed the NDA and contract review skills across our entire legal team.
                Consistency went from 60% to 95%. It paid for itself in the first week."
              </div>
              <div className="testimonial-author">
                <div className="testimonial-avatar" style={{ background: 'rgba(37,99,235,0.1)', color: '#2563eb' }}>DK</div>
                <div>
                  <div className="testimonial-name">David Kim</div>
                  <div className="testimonial-role">General Counsel, Series B</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── USE CASES ────────────────────────────────────── */}
      <section className="use-cases-section">
        <div className="container">
          <div className="section-label reveal" style={{ textAlign: 'center' }}>Real-world scenarios</div>
          <h2 className="section-title reveal" style={{ textAlign: 'center' }}>
            How teams use<br /><strong>SkillsforClaude daily.</strong>
          </h2>
          <div className="use-cases-grid">
            <div className="use-case-card reveal">
              <div className="uc-num">01</div>
              <h3 className="uc-title">Morning PR Reviews</h3>
              <p className="uc-desc">
                Engineering teams install the Code Review skill to triage PRs before standup.
                Claude flags critical issues, security gaps, and performance bottlenecks —
                so human reviewers focus on architecture and design.
              </p>
              <div className="uc-skills">
                <span>Senior Code Review</span>
                <span>REST API Design</span>
              </div>
            </div>
            <div className="use-case-card reveal">
              <div className="uc-num">02</div>
              <h3 className="uc-title">Content Pipeline</h3>
              <p className="uc-desc">
                Marketing teams use the Blog Writing and Cold Email skills to maintain a
                consistent content cadence. First drafts come out structured and on-brand,
                cutting editing time by 60%.
              </p>
              <div className="uc-skills">
                <span>Long-form Blog Writing</span>
                <span>Cold Email That Converts</span>
              </div>
            </div>
            <div className="use-case-card reveal">
              <div className="uc-num">03</div>
              <h3 className="uc-title">Fundraise Sprint</h3>
              <p className="uc-desc">
                Founders use the Pitch Deck, Market Sizing, and Competitive Analysis skills
                together when preparing for investor meetings. Three skills that compose into
                a complete fundraising toolkit.
              </p>
              <div className="uc-skills">
                <span>Seed Stage Pitch Deck</span>
                <span>Market Sizing</span>
                <span>Competitive Analysis</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────── */}
      <section id="faq" className="faq-section">
        <div className="container-sm">
          <div className="section-label reveal" style={{ textAlign: 'center' }}>FAQ</div>
          <h2 className="section-title reveal" style={{ textAlign: 'center' }}>
            Common questions,<br /><strong>straight answers.</strong>
          </h2>

          <div className="faq-list">
            {faqs.map((f, i) => (
              <div
                key={i}
                className={`faq-item reveal${openFaq === i ? ' open' : ''}`}
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
              >
                <div className="faq-q">
                  <span>{f.q}</span>
                  <span className="faq-toggle">{openFaq === i ? '\u2212' : '+'}</span>
                </div>
                <div className="faq-a">{f.a}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="vf-gradient-bar" style={{ margin: '0 auto', maxWidth: '1200px' }} />

      {/* ── CTA ──────────────────────────────────────────── */}
      {/* ── OPEN SOURCE / GITHUB SECTION ── */}
      <section className="github-section reveal">
        <div className="container">
          <div className="github-card">
            <div className="github-card-content">
              <div className="github-icon-wrap">
                <svg width="32" height="32" viewBox="0 0 16 16" fill="currentColor"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>
              </div>
              <div>
                <h3 className="github-card-title">100% open source. MIT licensed.</h3>
                <p className="github-card-desc">
                  Every skill, the entire site, and all the tooling is open source on GitHub.
                  Star the repo to support the project and stay updated with new skill releases.
                </p>
              </div>
            </div>
            <div className="github-card-actions">
              <a
                href="https://github.com/thelycorisdesignstudio/claude-skills"
                target="_blank"
                rel="noopener noreferrer"
                className="github-star-btn"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M8 .25a.75.75 0 01.673.418l1.882 3.815 4.21.612a.75.75 0 01.416 1.279l-3.046 2.97.719 4.192a.75.75 0 01-1.088.791L8 12.347l-3.766 1.98a.75.75 0 01-1.088-.79l.72-4.194L.818 6.374a.75.75 0 01.416-1.28l4.21-.611L7.327.668A.75.75 0 018 .25z"/></svg>
                Star on GitHub
              </a>
              <a
                href="https://github.com/thelycorisdesignstudio/claude-skills"
                target="_blank"
                rel="noopener noreferrer"
                className="github-repo-link"
              >
                thelycorisdesignstudio/claude-skills
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="section-label">Stop re-explaining the basics</div>
          <h2 className="section-title">
            Give Claude the<br /><strong>expertise it's missing.</strong>
          </h2>
          <p>
            Open the catalog. Find the skills your work needs. Ship better, faster.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/browse" className="cta-btn-big">
              Browse {SKILLS.length} skills &rarr;
            </Link>
          </div>
        </div>
      </section>

      </main>

      {/* ── FOOTER ───────────────────────────────────────── */}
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
              <Link to="/browse/backend">Backend &amp; APIs</Link>
            </div>
            <div className="footer-col">
              <div className="footer-col-title">More</div>
              <Link to="/browse/frontend">Frontend Development</Link>
              <Link to="/browse/devops">DevOps &amp; Infra</Link>
              <Link to="/browse/marketing">Marketing &amp; Growth</Link>
              <Link to="/browse/communication">Communication</Link>
              <Link to="/browse/research">Research &amp; Analysis</Link>
            </div>
            <div className="footer-col">
              <div className="footer-col-title">Resources</div>
              <Link to="/guides">All guides</Link>
              <Link to="/guides/getting-started">Getting started</Link>
              <Link to="/guides/writing-skills">Write your own</Link>
              <Link to="/guides/best-practices">Best practices</Link>
              <a href="#faq" onClick={(e) => { e.preventDefault(); scrollTo('faq'); }}>FAQ</a>
            </div>
          </div>
          <div className="footer-bottom">
            <span>SkillsforClaude &mdash; MIT License &mdash; A Lycoris Labs product</span>
            <span>{SKILLS.length} skills &middot; {CATEGORIES.length} categories &middot; {formatNum(TOTAL_DOWNLOADS)} downloads &middot; 34,000+ visits</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
