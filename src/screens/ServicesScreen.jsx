import { ChevronLeft, ArrowRight, Sparkles } from 'lucide-react';
import { BotanicalSprig } from '../components/BotanicalAccents';

export default function ServicesScreen({
  experiences,
  onSelectExperience,
  onBack,
  onInquire,
}) {
  return (
    <div style={{ padding: '12px 18px 28px' }}>
      <header
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 10,
        }}
      >
        <button
          type="button"
          onClick={onBack}
          aria-label="Back"
          style={{
            background: 'none',
            border: 'none',
            padding: 6,
            cursor: 'pointer',
            color: 'var(--text-primary)',
          }}
        >
          <ChevronLeft size={22} />
        </button>
        <h1 className="serif-title" style={{ fontSize: 22, margin: 0 }}>
          Our Services
        </h1>
        <div style={{ width: 34 }} />
      </header>

      <div
        style={{
          position: 'relative',
          textAlign: 'center',
          padding: '6px 12px 18px',
        }}
      >
        <BotanicalSprig
          style={{ position: 'absolute', left: -12, top: -6, width: 70 }}
        />
        <BotanicalSprig
          flip
          style={{ position: 'absolute', right: -12, top: -6, width: 70 }}
        />
        <div
          style={{
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: '0.14em',
            color: 'var(--olive)',
            marginBottom: 4,
          }}
        >
          CATWINKLE HOLLEY &amp; MIXIN &amp; FIXIN
        </div>
        <h2 className="serif-title" style={{ fontSize: 26, margin: '0 0 6px' }}>
          Curated Beverage Packages
        </h2>
        <p
          style={{
            fontSize: 12.5,
            color: 'var(--text-secondary)',
            margin: 0,
            lineHeight: 1.4,
          }}
        >
          Serving Sanford &amp; Central Florida with glam dry-hire bartending,
          mocktail towers &amp; bespoke event styling.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {experiences.map((exp) => (
          <div
            key={exp.id}
            onClick={() => onSelectExperience(exp)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter') onSelectExperience(exp);
            }}
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: 20,
              overflow: 'hidden',
              boxShadow: 'var(--shadow-card)',
              border: '1px solid rgba(92,107,67,0.1)',
              cursor: 'pointer',
            }}
          >
            <div style={{ position: 'relative', height: 128 }}>
              <img
                src={exp.image}
                alt={exp.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              <span
                style={{
                  position: 'absolute',
                  bottom: 10,
                  right: 12,
                  background: 'rgba(251,248,243,0.94)',
                  color: 'var(--text-primary)',
                  padding: '4px 12px',
                  borderRadius: 999,
                  fontSize: 12.5,
                  fontWeight: 700,
                }}
              >
                {exp.priceLabel}
              </span>
            </div>
            <div style={{ padding: '14px 16px' }}>
              <h3 className="serif-title" style={{ fontSize: 21, margin: '0 0 4px' }}>
                {exp.title}
              </h3>
              <p
                style={{
                  fontSize: 12.5,
                  color: 'var(--text-secondary)',
                  margin: '0 0 12px',
                  lineHeight: 1.45,
                }}
              >
                {exp.description}
              </p>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <span
                  style={{
                    fontSize: 12.5,
                    fontWeight: 600,
                    color: 'var(--olive)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 4,
                  }}
                >
                  View Package Details <ArrowRight size={13} />
                </span>
                <button
                  type="button"
                  className="btn-olive"
                  onClick={(e) => {
                    e.stopPropagation();
                    onInquire(exp);
                  }}
                  style={{ padding: '7px 12px', fontSize: 12 }}
                >
                  <Sparkles size={12} />
                  <span>Book</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
