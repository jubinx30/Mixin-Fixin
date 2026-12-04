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
  Heart,
  Star,
  GlassWater,
  Award,
  Quote,
} from 'lucide-react';
import { BrandCrest } from '../components/BotanicalAccents';
import { BUSINESS_INFO, GALLERY_ITEMS } from '../data/appData';

const TESTIMONIALS = [
  {
    id: 't1',
    quote:
      'Our guests are still talking about the Garden Bloom coupes! Ca’twinkle and her team made our bridal brunch feel like a five-star botanical lounge.',
    author: 'Maya R.',
    event: 'Bridal Brunch • Winter Park, FL',
  },
  {
    id: 't2',
    quote:
      'The Luxe Mix bar setup was breathtaking. Every mocktail tasted as fresh as it looked, and the zero-proof options were a huge hit for all ages.',
    author: 'Devon & Priya K.',
    event: 'Garden Gala • Sanford, FL',
  },
  {
    id: 't3',
    quote:
      'Professional, warm, and effortlessly stylish. Mixin & Fixin handled every detail from custom garnishes to seamless breakdown.',
    author: 'Tasha L.',
    event: 'Milestone Soirée • Lake Mary, FL',
  },
];

const CRAFT_PILLARS = [
  {
    icon: Leaf,
    title: 'Fresh Botanicals',
    desc: 'House-made syrups, cold-pressed citrus & edible florals.',
  },
  {
    icon: GlassWater,
    title: 'Glam Bar Styling',
    desc: 'Curated mobile setups, crystal-style glassware & ice service.',
  },
  {
    icon: Award,
    title: 'Zero-Proof & Custom',
    desc: 'Vegan, gluten-free & tailored to every guest’s palate.',
  },
  {
    icon: MapPin,
    title: 'Central Florida',
    desc: 'Serving Sanford, Orlando, Winter Park & surrounding areas.',
  },
];

export default function HomeScreen({
  experiences,
  mocktails = [],
  favorites = [],
  onToggleFavorite,
  onNavigate,
  onOpenExperience,
  onOpenNotifications,
  unreadCount,
}) {
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const featuredList = experiences.slice(0, 3);
  const currentFeatured = featuredList[featuredIndex] || experiences[0];
  const signaturePreview = mocktails.slice(0, 5);
  const currentTestimonial = TESTIMONIALS[testimonialIndex];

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
      <section style={{ marginBottom: 24 }}>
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

      {/* Signature Mocktails Preview */}
      {signaturePreview.length > 0 && (
        <section style={{ marginBottom: 24 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 12,
            }}
          >
            <div>
              <h2 className="serif-title" style={{ fontSize: 22, margin: 0 }}>
                Signature Mocktails
              </h2>
              <p
                style={{
                  fontSize: 12,
                  color: 'var(--text-secondary)',
                  margin: '2px 0 0',
                }}
              >
                Zero-proof botanical pours crafted fresh
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('menus')}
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
              <span>Full Menu</span>
              <ArrowRight size={13} />
            </button>
          </div>

          <div
            style={{
              display: 'flex',
              gap: 12,
              overflowX: 'auto',
              paddingBottom: 4,
              scrollbarWidth: 'none',
            }}
          >
            {signaturePreview.map((drink) => {
              const isFav = favorites.includes(drink.id);
              return (
                <div
                  key={drink.id}
                  style={{
                    minWidth: 164,
                    maxWidth: 164,
                    borderRadius: 18,
                    backgroundColor: '#FFFFFF',
                    border: '1px solid var(--border-soft)',
                    boxShadow: 'var(--shadow-soft)',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    flexShrink: 0,
                  }}
                >
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => onNavigate('menus')}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') onNavigate('menus');
                    }}
                    style={{
                      position: 'relative',
                      height: 112,
                      cursor: 'pointer',
                      backgroundColor: '#EFEAE0',
                    }}
                  >
                    <img
                      src={drink.image}
                      alt={drink.name}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                      }}
                    />
                    <span
                      style={{
                        position: 'absolute',
                        left: 8,
                        top: 8,
                        fontSize: 10,
                        fontWeight: 700,
                        letterSpacing: '0.04em',
                        padding: '3px 8px',
                        borderRadius: 999,
                        backgroundColor: 'rgba(251, 248, 243, 0.92)',
                        color: 'var(--olive-dark)',
                      }}
                    >
                      {drink.category}
                    </span>
                    {onToggleFavorite && (
                      <button
                        type="button"
                        aria-label={
                          isFav
                            ? `Remove ${drink.name} from favorites`
                            : `Save ${drink.name} to favorites`
                        }
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleFavorite(drink.id);
                        }}
                        style={{
                          position: 'absolute',
                          right: 8,
                          top: 8,
                          width: 28,
                          height: 28,
                          borderRadius: '50%',
                          border: 'none',
                          backgroundColor: 'rgba(255, 255, 255, 0.92)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                          boxShadow: '0 2px 6px rgba(0,0,0,0.08)',
                        }}
                      >
                        <Heart
                          size={14}
                          color={isFav ? '#B94A48' : '#6E665C'}
                          fill={isFav ? '#B94A48' : 'none'}
                        />
                      </button>
                    )}
                  </div>
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => onNavigate('menus')}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') onNavigate('menus');
                    }}
                    style={{ padding: '10px 11px 12px', cursor: 'pointer' }}
                  >
                    <h3
                      className="serif-title"
                      style={{ fontSize: 16.5, margin: '0 0 3px', lineHeight: 1.15 }}
                    >
                      {drink.name}
                    </h3>
                    <p
                      style={{
                        fontSize: 11.5,
                        color: 'var(--text-secondary)',
                        margin: 0,
                        lineHeight: 1.35,
                      }}
                    >
                      {drink.tagline}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* The Mixin & Fixin Touch */}
      <section style={{ marginBottom: 24 }}>
        <h2 className="serif-title" style={{ fontSize: 22, margin: '0 0 12px' }}>
          The Mixin &amp; Fixin Touch
        </h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: 10,
          }}
        >
          {CRAFT_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                style={{
                  backgroundColor: '#FFFFFF',
                  border: '1px solid var(--border-soft)',
                  borderRadius: 16,
                  padding: '13px 12px',
                  boxShadow: 'var(--shadow-soft)',
                }}
              >
                <div
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: 10,
                    backgroundColor: 'var(--olive-soft)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 8,
                  }}
                >
                  <Icon size={16} color="#4A5735" strokeWidth={1.9} />
                </div>
                <h3
                  style={{
                    fontSize: 13,
                    fontWeight: 700,
                    color: 'var(--text-primary)',
                    margin: '0 0 4px',
                  }}
                >
                  {pillar.title}
                </h3>
                <p
                  style={{
                    fontSize: 11.5,
                    lineHeight: 1.4,
                    color: 'var(--text-secondary)',
                    margin: 0,
                  }}
                >
                  {pillar.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Moments & Styling Gallery */}
      <section style={{ marginBottom: 24 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 12,
          }}
        >
          <h2 className="serif-title" style={{ fontSize: 22, margin: 0 }}>
            Moments &amp; Styling
          </h2>
          <span
            style={{
              fontSize: 11.5,
              color: 'var(--text-muted)',
              fontWeight: 500,
            }}
          >
            Recent Setups
          </span>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: 10,
          }}
        >
          {GALLERY_ITEMS.map((item) => (
            <div
              key={item.id}
              role="button"
              tabIndex={0}
              onClick={() => onNavigate('services')}
              onKeyDown={(e) => {
                if (e.key === 'Enter') onNavigate('services');
              }}
              style={{
                position: 'relative',
                borderRadius: 16,
                overflow: 'hidden',
                height: 118,
                cursor: 'pointer',
                boxShadow: 'var(--shadow-soft)',
                backgroundColor: '#EFEAE0',
              }}
            >
              <img
                src={item.image}
                alt={item.title}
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
                    'linear-gradient(to top, rgba(45,42,38,0.72) 0%, rgba(45,42,38,0) 60%)',
                  display: 'flex',
                  alignItems: 'flex-end',
                  padding: '9px 10px',
                }}
              >
                <span
                  style={{
                    fontSize: 11.5,
                    fontWeight: 600,
                    color: '#FFFFFF',
                    lineHeight: 1.25,
                  }}
                >
                  {item.title}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Client Love */}
      <section style={{ marginBottom: 24 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 12,
          }}
        >
          <h2 className="serif-title" style={{ fontSize: 22, margin: 0 }}>
            Client Love
          </h2>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 2 }}>
            {[0, 1, 2, 3, 4].map((star) => (
              <Star
                key={star}
                size={13}
                color="#5C6B43"
                fill="#5C6B43"
              />
            ))}
          </div>
        </div>

        <div
          style={{
            backgroundColor: 'var(--bg-linen)',
            border: '1px solid var(--border-soft)',
            borderRadius: 20,
            padding: '16px 16px 14px',
            position: 'relative',
          }}
        >
          <Quote
            size={20}
            color="rgba(92, 107, 67, 0.35)"
            style={{ marginBottom: 6 }}
          />
          <p
            style={{
              fontSize: 13,
              lineHeight: 1.5,
              color: 'var(--text-primary)',
              margin: '0 0 12px',
              fontStyle: 'italic',
            }}
          >
            “{currentTestimonial.quote}”
          </p>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 8,
            }}
          >
            <div>
              <div
                style={{
                  fontSize: 12.5,
                  fontWeight: 700,
                  color: 'var(--text-primary)',
                }}
              >
                {currentTestimonial.author}
              </div>
              <div
                style={{
                  fontSize: 11,
                  color: 'var(--text-secondary)',
                }}
              >
                {currentTestimonial.event}
              </div>
            </div>
            <div style={{ display: 'flex', gap: 5 }}>
              {TESTIMONIALS.map((t, idx) => (
                <button
                  key={t.id}
                  type="button"
                  aria-label={`Show testimonial ${idx + 1}`}
                  onClick={() => setTestimonialIndex(idx)}
                  style={{
                    width: idx === testimonialIndex ? 14 : 6,
                    height: 6,
                    borderRadius: 999,
                    border: 'none',
                    backgroundColor:
                      idx === testimonialIndex
                        ? 'var(--olive)'
                        : 'rgba(92,107,67,0.28)',
                    cursor: 'pointer',
                    padding: 0,
                    transition: 'width 0.2s ease',
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Booking / Founder CTA Card */}
      <section
        style={{
          borderRadius: 22,
          padding: '18px 16px',
          background: 'linear-gradient(135deg, #5C6B43 0%, #4A5735 100%)',
          color: '#FFFFFF',
          boxShadow: 'var(--shadow-card)',
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 5,
            fontSize: 10,
            fontWeight: 700,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'rgba(251, 248, 243, 0.85)',
            marginBottom: 6,
          }}
        >
          <Sparkles size={11} />
          <span>Curated by {BUSINESS_INFO.founder}</span>
        </div>
        <h2
          className="serif-title"
          style={{
            fontSize: 24,
            color: '#FFFFFF',
            margin: '0 0 6px',
            lineHeight: 1.1,
          }}
        >
          Planning a Celebration?
        </h2>
        <p
          style={{
            fontSize: 12.5,
            lineHeight: 1.45,
            color: 'rgba(251, 248, 243, 0.88)',
            margin: '0 0 14px',
          }}
        >
          Let’s design a custom botanical mocktail menu and glam mobile bar
          experience for your guests.
        </p>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button
            type="button"
            onClick={() => onNavigate('inquiry')}
            style={{
              backgroundColor: '#FBF8F3',
              color: '#4A5735',
              border: 'none',
              borderRadius: 999,
              padding: '10px 16px',
              fontSize: 12.5,
              fontWeight: 700,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              cursor: 'pointer',
            }}
          >
            <span>Request Custom Quote</span>
            <ArrowRight size={14} />
          </button>
          <span
            style={{
              fontSize: 11.5,
              color: 'rgba(251, 248, 243, 0.82)',
            }}
          >
            {BUSINESS_INFO.phone}
          </span>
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
