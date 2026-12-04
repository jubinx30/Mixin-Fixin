import { useState } from 'react';
import {
  Bell,
  ArrowRight,
  Wine,
  Leaf,
  CalendarDays,
  Sparkles,
  ShieldCheck,
  MapPin,
} from 'lucide-react';
import { BrandCrest } from '../components/BotanicalAccents';

export default function HomeScreen({
  experiences,
  onNavigate,
  onOpenExperience,
  onOpenNotifications,
  unreadCount,
}) {
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const featuredList = experiences.slice(0, 3);
  const currentFeatured = featuredList[featuredIndex] || experiences[0];

  return (
    <div style={{ padding: '14px 18px 24px' }}>
      {/* Header */}
      <header
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 14,
        }}
      >
        <BrandCrest />
        <button
          type="button"
          onClick={onOpenNotifications}
          aria-label="Notifications"
          style={{
            width: 38,
            height: 38,
            borderRadius: '50%',
            background: '#FFFFFF',
            border: '1px solid var(--border-soft)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            position: 'relative',
            boxShadow: 'var(--shadow-soft)',
          }}
        >
          <Bell size={18} color="#2D2A26" strokeWidth={1.8} />
          {unreadCount > 0 && (
            <span
              style={{
                position: 'absolute',
                top: 8,
                right: 9,
                width: 7,
                height: 7,
                borderRadius: '50%',
                backgroundColor: '#5C6B43',
                border: '1.5px solid #FFFFFF',
              }}
            />
          )}
        </button>
      </header>

      {/* Hero Card */}
      <section
        style={{
          position: 'relative',
          borderRadius: 24,
          overflow: 'hidden',
          background: 'linear-gradient(125deg, #FBF8F3 46%, #F2E4DC 100%)',
          minHeight: 266,
          padding: '20px 18px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          marginBottom: 18,
          boxShadow: 'var(--shadow-card)',
          border: '1px solid rgba(92,107,67,0.1)',
        }}
      >
        <img
          src="/images/hero-bartending.jpg"
          alt="Ca'twinkle Holley bartending at a luxury garden event"
          style={{
            position: 'absolute',
            right: -10,
            top: 0,
            width: '62%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: '70% 20%',
            maskImage: 'linear-gradient(to left, rgba(0,0,0,1) 52%, rgba(0,0,0,0) 100%)',
            WebkitMaskImage:
              'linear-gradient(to left, rgba(0,0,0,1) 52%, rgba(0,0,0,0) 100%)',
            pointerEvents: 'none',
          }}
        />

        <div style={{ position: 'relative', zIndex: 2, maxWidth: '66%' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
              backgroundColor: 'rgba(232, 237, 224, 0.9)',
              color: 'var(--olive-dark)',
              padding: '4px 10px',
              borderRadius: 999,
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: '0.1em',
              marginBottom: 10,
            }}
          >
            <Sparkles size={11} />
            <span>MIXIN &amp; FIXIN • EST. 2021</span>
          </div>

          <h1
            className="serif-title"
            style={{
              fontSize: 33,
              lineHeight: 1.02,
              margin: '0 0 8px',
              fontWeight: 600,
            }}
          >
            Elevate
            <br />
            Your Event
          </h1>
          <p
            style={{
              fontSize: 13,
              lineHeight: 1.45,
              color: 'var(--text-secondary)',
              margin: '0 0 14px',
            }}
          >
            Bespoke botanical mocktails, glam mobile bartending &amp; custom
            event styling across Central Florida.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
            <button
              type="button"
              className="btn-olive"
              onClick={() => onNavigate('services')}
              style={{ padding: '10px 15px', fontSize: 12.5 }}
            >
              <span>Explore Our Services</span>
              <ArrowRight size={14} />
            </button>
            <button
              type="button"
              className="btn-outline-pill"
              onClick={() => onNavigate('menus')}
              style={{ padding: '9px 13px', fontSize: 12 }}
            >
              <span>View Menu</span>
            </button>
          </div>
        </div>

        {/* Bottom Trust / Highlights Strip */}
        <div
          style={{
            position: 'relative',
            zIndex: 2,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 8,
            padding: '8px 10px',
            borderRadius: 12,
            backgroundColor: 'rgba(251, 248, 243, 0.84)',
            backdropFilter: 'blur(4px)',
            border: '1px solid rgba(92,107,67,0.12)',
            fontSize: 11,
            fontWeight: 600,
            color: 'var(--text-secondary)',
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            <ShieldCheck size={13} color="#5C6B43" />
            Licensed &amp; Insured
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            <MapPin size={13} color="#5C6B43" />
            Sanford, FL
          </span>
          <span style={{ color: 'var(--olive-dark)' }}>From $300</span>
        </div>
      </section>

      {/* 3 Quick Actions */}
      <section
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 10,
          marginBottom: 22,
        }}
      >
        <QuickActionTile
          icon={<Wine size={21} color="#5C6B43" strokeWidth={1.7} />}
          label="Our Services"
          onClick={() => onNavigate('services')}
        />
        <QuickActionTile
          icon={<Leaf size={21} color="#5C6B43" strokeWidth={1.7} />}
          label="Signature Menus"
          onClick={() => onNavigate('menus')}
        />
        <QuickActionTile
          icon={<CalendarDays size={21} color="#5C6B43" strokeWidth={1.7} />}
          label="Inquire Now"
          onClick={() => onNavigate('inquiry')}
        />
      </section>

      {/* Featured Experience */}
      <section>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 12,
          }}
        >
          <h2 className="serif-title" style={{ fontSize: 22, margin: 0 }}>
            Featured Experience
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('services')}
            style={{
              background: 'none',
              border: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
              fontSize: 12.5,
              fontWeight: 500,
              color: 'var(--text-secondary)',
              cursor: 'pointer',
              padding: 0,
            }}
          >
            <span>View All</span>
            <ArrowRight size={13} />
          </button>
        </div>

        {/* Featured Card */}
        <div
          role="button"
          tabIndex={0}
          onClick={() => onOpenExperience(currentFeatured)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') onOpenExperience(currentFeatured);
          }}
          style={{
            position: 'relative',
            borderRadius: 20,
            overflow: 'hidden',
            height: 156,
            cursor: 'pointer',
            boxShadow: 'var(--shadow-card)',
            background: '#EFEAE0',
          }}
        >
          <img
            src={currentFeatured.image}
            alt={currentFeatured.title}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(90deg, rgba(251,248,243,0.12) 0%, rgba(251,248,243,0.88) 45%, rgba(251,248,243,0.94) 100%)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              padding: '16px 18px 16px 42%',
            }}
          >
            <h3
              className="serif-title"
              style={{ fontSize: 20, lineHeight: 1.15, margin: '0 0 6px' }}
            >
              {currentFeatured.title}
            </h3>
            <p
              style={{
                fontSize: 12,
                color: 'var(--text-secondary)',
                margin: 0,
                lineHeight: 1.35,
              }}
            >
              {currentFeatured.shortDesc}
            </p>
          </div>
        </div>

        {/* Carousel Dots */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: 6,
            marginTop: 12,
          }}
        >
          {featuredList.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              aria-label={`Show featured experience ${idx + 1}`}
              onClick={() => setFeaturedIndex(idx)}
              style={{
                width: idx === featuredIndex ? 16 : 6,
                height: 6,
                borderRadius: 999,
                border: 'none',
                backgroundColor:
                  idx === featuredIndex ? 'var(--olive)' : 'rgba(92,107,67,0.28)',
                cursor: 'pointer',
                padding: 0,
                transition: 'width 0.2s ease, background-color 0.2s ease',
              }}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

function QuickActionTile({ icon, label, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        backgroundColor: '#FFFFFF',
        border: '1px solid var(--border-soft)',
        borderRadius: 16,
        padding: '14px 8px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        cursor: 'pointer',
        boxShadow: 'var(--shadow-soft)',
        transition: 'transform 0.15s ease',
      }}
    >
      <div
        style={{
          width: 40,
          height: 40,
          borderRadius: '50%',
          backgroundColor: 'var(--bg-linen)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {icon}
      </div>
      <span
        style={{
          fontSize: 12,
          fontWeight: 600,
          color: 'var(--text-primary)',
          lineHeight: 1.2,
          textAlign: 'center',
        }}
      >
        {label}
      </span>
    </button>
  );
}
