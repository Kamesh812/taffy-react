import { Link, useLocation } from 'react-router-dom';

// Temporary route target for inner pages until Phase 4 replaces it.
export default function ComingSoon() {
  const { pathname } = useLocation();
  return (
    <section className="container section" style={{ minHeight: '40vh', textAlign: 'center' }}>
      <h1 className="h-section">This page is built in Phase 4</h1>
      <p style={{ marginTop: 15, fontSize: 15 }}>{pathname}</p>
      <p style={{ marginTop: 30 }}>
        <Link to="/" className="text-button">Back to home</Link>
      </p>
    </section>
  );
}
