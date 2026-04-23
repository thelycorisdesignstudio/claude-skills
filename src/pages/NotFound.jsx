import { Link } from 'react-router-dom';
import useSEO from '../hooks/useSEO';

export default function NotFound() {
  useSEO({
    title: 'Page Not Found',
    description: 'The page you are looking for does not exist.',
    path: '/404',
  });

  return (
    <div className="landing-page">
      <nav aria-label="Main navigation">
        <Link to="/" className="nav-logo">
          <span className="logo-mark">SfC</span>
          Skillsfor<strong>Claude</strong>
        </Link>
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/browse">Browse</Link></li>
          <li><Link to="/guides">Guides</Link></li>
          <li><Link to="/shortcuts">Shortcuts</Link></li>
        </ul>
        <Link to="/browse" className="nav-cta">
          Browse skills &rarr;
        </Link>
      </nav>

      <main>
        <section style={{ padding: '12rem 2rem 6rem', textAlign: 'center', minHeight: '60vh' }}>
          <h1 className="section-title" style={{ fontSize: '4rem', marginBottom: '1rem' }}>404</h1>
          <h2 className="section-title">Page not found</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', maxWidth: 480, margin: '0 auto 2rem' }}>
            The page you're looking for doesn't exist or has been moved.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/" className="btn-primary">
              Go home &rarr;
            </Link>
            <Link to="/browse" className="btn-secondary">
              Browse skills
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
