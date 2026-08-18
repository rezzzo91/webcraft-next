import Link from 'next/link';

export default function PortfolioItem({ icon, category, title }) {
  return (
    <Link 
      href="/portfolio" 
      style={{ 
        textDecoration: 'none',
        display: 'block',
        background: 'var(--bg-secondary)',
        borderRadius: '15px',
        padding: '30px',
        textAlign: 'center',
        transition: 'all 0.3s ease',
        border: '1px solid var(--border)',
        cursor: 'pointer',
      }}
    >
      <div style={{ fontSize: '60px', marginBottom: '15px' }}>
        {icon}
      </div>
      <div>
        <div style={{ 
          fontSize: '14px', 
          color: 'var(--text-secondary)',
          textTransform: 'uppercase',
          letterSpacing: '1px',
          marginBottom: '5px',
        }}>
          {category}
        </div>
        <h3 style={{ fontSize: '20px', margin: 0 }}>
          {title}
        </h3>
      </div>
    </Link>
  );
}