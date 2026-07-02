import React from 'react';
import { useLocation, Link } from 'react-router-dom';

export default function GenericPage() {
  const location = useLocation();
  const pathName = location.pathname.split('/').pop().replace(/-/g, ' ');

  return (
    <div style={{ maxWidth: '1000px', margin: '100px auto', padding: '40px', textAlign: 'center', backgroundColor: '#f9f9f9', borderRadius: '12px', minHeight: '50vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
      <h1 style={{ fontSize: '3rem', fontWeight: 'bold', color: '#e42b26', textTransform: 'capitalize', marginBottom: '20px' }}>
        {pathName || 'Page'}
      </h1>
      <p style={{ fontSize: '1.2rem', color: '#666', marginBottom: '30px' }}>
        This is a local clone placeholder for <strong>{location.pathname}</strong>. All external redirections have been removed.
      </p>
      <Link to="/" style={{ padding: '15px 30px', backgroundColor: '#333', color: '#fff', textDecoration: 'none', borderRadius: '5px', fontWeight: 'bold' }}>
        &larr; Return Home
      </Link>
    </div>
  );
}
