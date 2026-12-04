import { useState } from 'react';
import { ChevronLeft, Calendar, Users, Send, Gift, Check } from 'lucide-react';
import { FloralBouquet } from '../components/BotanicalAccents';
import { EXPERIENCES } from '../data/appData';

const EVENT_TYPES = ['Wedding', 'Corporate', 'Private Party', 'Other'];
const GUEST_RANGES = [
  '10–25 Guests',
  '25–50 Guests',
  '50–100 Guests',
  '100–200 Guests',
  '200+ Guests',
];

export default function EventInquiryScreen({
  initialService = '',
  initialNote = '',
  initialReferral = false,
  initialReferralCode = '',
  onBack,
  onSubmit,
}) {
  const [eventDate, setEventDate] = useState('2025-05-18');
  const [guestCount, setGuestCount] = useState('');
  const [eventType, setEventType] = useState('Wedding');
  const [referralApplied, setReferralApplied] = useState(initialReferral);
  const [referredBy, setReferredBy] = useState(initialReferralCode);
  const [details, setDetails] = useState(
    initialService || initialNote
      ? [
          initialService ? `Interested in: ${initialService}` : '',
          initialNote ? `Preferred mocktail: ${initialNote}` : '',
        ]
          .filter(Boolean)
          .join('\n')
      : ''
  );

  const matchedExperience = EXPERIENCES.find((exp) => exp.title === initialService);
  const discountedPrice = matchedExperience
    ? Math.round(matchedExperience.price * 0.8)
    : null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      eventDate: eventDate || '2025-05-18',
      guestCount: guestCount || '50–100 Guests',
      eventType,
      referralApplied,
      referredBy: referralApplied ? referredBy.trim() : '',
      details,
    });
  };

  return (
    <div style={{ padding: '12px 18px 96px', position: 'relative', minHeight: '100%' }}>
      {/* Header */}
      <header
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 8,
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
          Event Inquiry
        </h1>
        <div style={{ width: 34 }} />
      </header>

      <p
        style={{
          textAlign: 'center',
          fontSize: 13.5,
          color: 'var(--text-secondary)',
          margin: '0 0 22px',
        }}
      >
        Let’s plan something beautiful together.
      </p>

      <form onSubmit={handleSubmit} style={{ position: 'relative', zIndex: 2 }}>
        {/* Event Date */}
        <label
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            fontSize: 13,
            fontWeight: 600,
            color: 'var(--text-primary)',
            marginBottom: 8,
          }}
        >
          <Calendar size={15} color="#5C6B43" />
          <span>Event Date</span>
        </label>
        <input
          type="date"
          value={eventDate}
          onChange={(e) => setEventDate(e.target.value)}
          required
          style={{
            width: '100%',
            padding: '13px 14px',
            borderRadius: 14,
            border: '1px solid var(--border-soft)',
            backgroundColor: '#FFFFFF',
            fontFamily: 'var(--font-sans)',
            fontSize: 14,
            color: 'var(--text-primary)',
            marginBottom: 16,
            outline: 'none',
          }}
        />

        {/* Estimated Guest Count */}
        <label
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            fontSize: 13,
            fontWeight: 600,
            color: 'var(--text-primary)',
            marginBottom: 8,
          }}
        >
          <Users size={15} color="#5C6B43" />
          <span>Estimated Guest Count</span>
        </label>
        <select
          value={guestCount}
          onChange={(e) => setGuestCount(e.target.value)}
          style={{
            width: '100%',
            padding: '13px 14px',
            borderRadius: 14,
            border: '1px solid var(--border-soft)',
            backgroundColor: '#FFFFFF',
            fontFamily: 'var(--font-sans)',
            fontSize: 14,
            color: guestCount ? 'var(--text-primary)' : 'var(--text-muted)',
            marginBottom: 18,
            outline: 'none',
          }}
        >
          <option value="">Select range</option>
          {GUEST_RANGES.map((range) => (
            <option key={range} value={range}>
              {range}
            </option>
          ))}
        </select>

        {/* Event Type */}
        <div
          style={{
            fontSize: 13,
            fontWeight: 600,
            color: 'var(--text-primary)',
            marginBottom: 10,
          }}
        >
          Event Type
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 10,
            marginBottom: 18,
          }}
        >
          {EVENT_TYPES.map((type) => {
            const active = eventType === type;
            return (
              <button
                key={type}
                type="button"
                onClick={() => setEventType(type)}
                style={{
                  padding: '11px 12px',
                  borderRadius: 14,
                  border: active
                    ? '1.5px solid var(--olive)'
                    : '1px solid var(--border-soft)',
                  backgroundColor: active ? '#EAE5DB' : '#F4EFE6',
                  color: 'var(--text-primary)',
                  fontFamily: 'var(--font-sans)',
                  fontSize: 13.5,
                  fontWeight: active ? 600 : 500,
                  cursor: 'pointer',
                  transition: 'all 0.15s ease',
                }}
              >
                {type}
              </button>
            );
          })}
        </div>

        {/* Referral Discount (20% Off) */}
        <div style={{ marginBottom: 18 }}>
          <button
            type="button"
            aria-pressed={referralApplied}
            onClick={() => setReferralApplied((prev) => !prev)}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: '12px 14px',
              borderRadius: 14,
              border: referralApplied
                ? '1.5px solid var(--olive)'
                : '1px solid var(--border-soft)',
              backgroundColor: referralApplied ? 'var(--olive-soft)' : '#FFFFFF',
              cursor: 'pointer',
              textAlign: 'left',
              transition: 'all 0.15s ease',
            }}
          >
            <div
              style={{
                width: 34,
                height: 34,
                borderRadius: '50%',
                backgroundColor: referralApplied ? 'var(--olive)' : 'var(--bg-linen)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Gift size={16} color={referralApplied ? '#FFFFFF' : '#5C6B43'} />
            </div>
            <div style={{ flex: 1 }}>
              <div
                style={{
                  fontSize: 13.5,
                  fontWeight: 600,
                  color: 'var(--text-primary)',
                }}
              >
                20% Off Referral Discount
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                {matchedExperience
                  ? `From $${matchedExperience.price} → $${discountedPrice} with referral`
                  : 'Apply 20% off when referred by a friend'}
              </div>
            </div>
            <div
              style={{
                width: 22,
                height: 22,
                borderRadius: '50%',
                border: referralApplied
                  ? 'none'
                  : '1.5px solid rgba(92, 107, 67, 0.35)',
                backgroundColor: referralApplied ? 'var(--olive)' : 'transparent',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              {referralApplied && <Check size={13} color="#FFFFFF" strokeWidth={2.6} />}
            </div>
          </button>

          {referralApplied && (
            <input
              type="text"
              value={referredBy}
              onChange={(e) => setReferredBy(e.target.value)}
              placeholder="Referrer's name or referral code (optional)"
              style={{
                width: '100%',
                marginTop: 8,
                padding: '11px 14px',
                borderRadius: 14,
                border: '1px solid var(--border-soft)',
                backgroundColor: '#FFFFFF',
                fontFamily: 'var(--font-sans)',
                fontSize: 13.5,
                color: 'var(--text-primary)',
                outline: 'none',
              }}
            />
          )}
        </div>

        {/* Additional Details */}
        <div
          style={{
            fontSize: 13,
            fontWeight: 600,
            color: 'var(--text-primary)',
            marginBottom: 8,
          }}
        >
          Additional Details
        </div>
        <textarea
          rows={4}
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          placeholder="Tell us more about your event..."
          style={{
            width: '100%',
            padding: '13px 14px',
            borderRadius: 16,
            border: '1px solid var(--border-soft)',
            backgroundColor: '#FFFFFF',
            fontFamily: 'var(--font-sans)',
            fontSize: 13.5,
            color: 'var(--text-primary)',
            resize: 'none',
            marginBottom: 20,
            outline: 'none',
          }}
        />

        <button
          type="submit"
          className="btn-olive"
          style={{ width: '100%', padding: '14px 20px', fontSize: 14.5 }}
        >
          <Send size={15} />
          <span>Submit Inquiry</span>
        </button>
      </form>

      <FloralBouquet
        style={{
          position: 'absolute',
          right: -24,
          bottom: 4,
          width: 170,
          opacity: 0.9,
        }}
      />
    </div>
  );
}
