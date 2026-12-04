import { Check, ArrowRight } from 'lucide-react';
import { FloralBouquet } from '../components/BotanicalAccents';

export default function InquirySubmittedScreen({ lastInquiry, onBackHome }) {
  return (
    <div
      style={{
        minHeight: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px 26px 120px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Confetti / Sparkle Circle */}
      <div style={{ position: 'relative', marginBottom: 26 }}>
        <svg
          width="170"
          height="130"
          viewBox="0 0 170 130"
          style={{ position: 'absolute', left: -39, top: -18, pointerEvents: 'none' }}
          aria-hidden="true"
        >
          <circle cx="24" cy="36" r="3" fill="#D49B92" />
          <circle cx="144" cy="30" r="3.5" fill="#9EB084" />
          <circle cx="38" cy="100" r="2.5" fill="#C9A86A" />
          <circle cx="136" cy="94" r="3" fill="#D49B92" />
          <rect x="16" y="64" width="8" height="3" rx="1.5" transform="rotate(-25 16 64)" fill="#B8C7A2" />
          <rect x="144" y="62" width="9" height="3" rx="1.5" transform="rotate(28 144 62)" fill="#E3B3A8" />
          <rect x="56" y="14" width="7" height="3" rx="1.5" transform="rotate(42 56 14)" fill="#C9A86A" />
          <rect x="112" y="16" width="7" height="3" rx="1.5" transform="rotate(-35 112 16)" fill="#9EB084" />
        </svg>

        <div
          style={{
            width: 92,
            height: 92,
            borderRadius: '50%',
            backgroundColor: '#BDC4B0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 10px 26px rgba(92,107,67,0.18)',
          }}
        >
          <Check size={42} color="#FFFFFF" strokeWidth={2.8} />
        </div>
      </div>

      <h1 className="serif-title" style={{ fontSize: 32, margin: '0 0 12px' }}>
        Inquiry Submitted!
      </h1>

      <p
        style={{
          fontSize: 14,
          lineHeight: 1.55,
          color: 'var(--text-secondary)',
          margin: '0 0 18px',
          maxWidth: 290,
        }}
      >
        Thank you for choosing Catwinkle Holley. We’ll be in touch shortly to
        confirm your event details.
      </p>

      {lastInquiry && (
        <div
          style={{
            background: '#FFFFFF',
            border: '1px solid var(--border-soft)',
            borderRadius: 16,
            padding: '10px 16px',
            marginBottom: 24,
            fontSize: 12.5,
            color: 'var(--text-secondary)',
          }}
        >
          <div>
            <strong style={{ color: 'var(--text-primary)' }}>
              {lastInquiry.eventType}
            </strong>{' '}
            • {lastInquiry.eventDate} • {lastInquiry.guestCount}
          </div>
          {lastInquiry.referralApplied && (
            <div
              style={{
                marginTop: 6,
                display: 'inline-block',
                backgroundColor: 'var(--olive-soft)',
                color: 'var(--olive-dark)',
                fontWeight: 600,
                fontSize: 11.5,
                padding: '3px 10px',
                borderRadius: 999,
              }}
            >
              20% Off Referral Discount Applied
              {lastInquiry.referredBy ? ` • ${lastInquiry.referredBy}` : ''}
            </div>
          )}
        </div>
      )}

      <button
        type="button"
        className="btn-olive"
        onClick={onBackHome}
        style={{ padding: '13px 28px', fontSize: 14.5 }}
      >
        <span>Back to Home</span>
        <ArrowRight size={16} />
      </button>

      <FloralBouquet
        style={{
          position: 'absolute',
          bottom: -6,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 240,
        }}
      />
    </div>
  );
}
