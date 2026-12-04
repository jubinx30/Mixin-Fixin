import {
  ChevronLeft,
  Heart,
  ClipboardList,
  Award,
  UserCheck,
  ArrowRight,
  Check,
} from 'lucide-react';

export default function ExperienceDetailScreen({
  experience,
  isSaved,
  onToggleSave,
  onBack,
  onInquire,
}) {
  const getHighlightIcon = (type) => {
    if (type === 'menu') return <ClipboardList size={17} color="#5C6B43" />;
    if (type === 'presentation') return <Award size={17} color="#5C6B43" />;
    return <UserCheck size={17} color="#5C6B43" />;
  };

  return (
    <div style={{ paddingBottom: 28 }}>
      {/* Top Hero Image */}
      <div style={{ position: 'relative', height: 265, overflow: 'hidden' }}>
        <img
          src={experience.image}
          alt={experience.title}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(to bottom, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0) 40%, rgba(251,248,243,0.92) 100%)',
          }}
        />
        <button
          type="button"
          onClick={onBack}
          aria-label="Back"
          style={{
            position: 'absolute',
            top: 16,
            left: 16,
            width: 36,
            height: 36,
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.88)',
            border: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            boxShadow: 'var(--shadow-soft)',
          }}
        >
          <ChevronLeft size={20} color="#2D2A26" />
        </button>

        <button
          type="button"
          onClick={onToggleSave}
          aria-label="Save experience"
          style={{
            position: 'absolute',
            top: 16,
            right: 16,
            width: 36,
            height: 36,
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.88)',
            border: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            boxShadow: 'var(--shadow-soft)',
          }}
        >
          <Heart
            size={18}
            color={isSaved ? '#A63A3A' : '#2D2A26'}
            fill={isSaved ? '#A63A3A' : 'none'}
          />
        </button>
      </div>

      {/* Content */}
      <div style={{ padding: '4px 20px 0' }}>
        <h1
          className="serif-title"
          style={{
            fontSize: 30,
            lineHeight: 1.1,
            textAlign: 'center',
            margin: '0 0 10px',
          }}
        >
          {experience.title}
        </h1>
        <p
          style={{
            fontSize: 13.5,
            lineHeight: 1.5,
            color: 'var(--text-secondary)',
            textAlign: 'center',
            margin: '0 0 20px',
          }}
        >
          {experience.description}
        </p>

        {/* Highlights */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
            marginBottom: 20,
            padding: '0 10px',
          }}
        >
          {experience.highlights.map((item) => (
            <div
              key={item.label}
              style={{ display: 'flex', alignItems: 'center', gap: 14 }}
            >
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: '50%',
                  background: 'var(--olive-soft)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                {getHighlightIcon(item.icon)}
              </div>
              <span
                style={{
                  fontSize: 14,
                  fontWeight: 500,
                  color: 'var(--text-primary)',
                }}
              >
                {item.label}
              </span>
            </div>
          ))}
        </div>

        {/* Price */}
        <div
          style={{
            textAlign: 'center',
            marginBottom: 14,
            fontSize: 15,
            color: 'var(--text-secondary)',
          }}
        >
          From{' '}
          <strong style={{ fontSize: 21, color: 'var(--text-primary)' }}>
            ${experience.price}
          </strong>
        </div>

        {/* CTA */}
        <button
          type="button"
          className="btn-olive"
          onClick={() => onInquire(experience)}
          style={{ width: '100%', padding: '14px 20px', fontSize: 14.5 }}
        >
          <span>Inquire About This Service</span>
          <ArrowRight size={16} />
        </button>

        {/* What's Included */}
        <div style={{ marginTop: 22 }}>
          <h2
            className="serif-title"
            style={{ fontSize: 20, margin: '0 0 10px' }}
          >
            What’s Included?
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {experience.included.map((line) => (
              <div
                key={line}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  fontSize: 13.5,
                  color: 'var(--text-secondary)',
                }}
              >
                <Check size={15} color="#5C6B43" strokeWidth={2.4} />
                <span>{line}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
