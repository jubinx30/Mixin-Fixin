import { useState } from 'react';
import { ChevronLeft, Search, ChevronRight, Heart, X, Sparkles } from 'lucide-react';
import { BotanicalSprig } from '../components/BotanicalAccents';

export default function MenusScreen({
  mocktails,
  favorites,
  onToggleFavorite,
  onBack,
  onInquireWithDrink,
}) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedDrink, setSelectedDrink] = useState(null);

  const filtered = mocktails.filter((m) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      m.name.toLowerCase().includes(q) ||
      m.tagline.toLowerCase().includes(q) ||
      m.notes.toLowerCase().includes(q)
    );
  });

  return (
    <div style={{ padding: '12px 18px 28px', position: 'relative' }}>
      {/* Top Bar */}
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
          Menus
        </h1>
        <button
          type="button"
          onClick={() => {
            setSearchOpen((prev) => !prev);
            if (searchOpen) setQuery('');
          }}
          aria-label="Search menus"
          style={{
            background: 'none',
            border: 'none',
            padding: 6,
            cursor: 'pointer',
            color: 'var(--text-primary)',
          }}
        >
          {searchOpen ? <X size={20} /> : <Search size={20} />}
        </button>
      </header>

      {searchOpen && (
        <div style={{ marginBottom: 14 }}>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search floral, citrus, berry..."
            autoFocus
            style={{
              width: '100%',
              padding: '10px 14px',
              borderRadius: 14,
              border: '1px solid var(--border-soft)',
              backgroundColor: '#FFFFFF',
              fontFamily: 'var(--font-sans)',
              fontSize: 13.5,
              outline: 'none',
              color: 'var(--text-primary)',
            }}
          />
        </div>
      )}

      {/* Botanical Title Banner */}
      <div
        style={{
          position: 'relative',
          textAlign: 'center',
          padding: '10px 16px 20px',
        }}
      >
        <BotanicalSprig
          style={{ position: 'absolute', left: -12, top: -6, width: 76 }}
        />
        <BotanicalSprig
          flip
          style={{ position: 'absolute', right: -12, top: -6, width: 76 }}
        />
        <h2
          className="serif-title"
          style={{ fontSize: 30, lineHeight: 1.08, margin: '0 0 6px' }}
        >
          Signature
          <br />
          Mocktail Menu
        </h2>
        <p
          style={{
            fontSize: 12.5,
            color: 'var(--text-secondary)',
            margin: 0,
          }}
        >
          Thoughtfully crafted. Beautifully served.
        </p>
      </div>

      {/* Mocktail Cards List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {filtered.map((drink) => {
          const isFav = favorites.includes(drink.id);
          return (
            <div
              key={drink.id}
              onClick={() => setSelectedDrink(drink)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter') setSelectedDrink(drink);
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                backgroundColor: '#FFFFFF',
                borderRadius: 18,
                padding: 10,
                boxShadow: 'var(--shadow-soft)',
                border: '1px solid rgba(92,107,67,0.08)',
                cursor: 'pointer',
              }}
            >
              <div style={{ position: 'relative', flexShrink: 0 }}>
                <img
                  src={drink.image}
                  alt={drink.name}
                  style={{
                    width: 82,
                    height: 82,
                    borderRadius: 14,
                    objectFit: 'cover',
                    display: 'block',
                  }}
                />
                <button
                  type="button"
                  aria-label={isFav ? 'Remove from favorites' : 'Add to favorites'}
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleFavorite(drink.id);
                  }}
                  style={{
                    position: 'absolute',
                    top: 6,
                    right: 6,
                    width: 24,
                    height: 24,
                    borderRadius: '50%',
                    background: 'rgba(255,255,255,0.9)',
                    border: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                  }}
                >
                  <Heart
                    size={13}
                    color={isFav ? '#A63A3A' : '#6E665C'}
                    fill={isFav ? '#A63A3A' : 'none'}
                  />
                </button>
              </div>

              <div style={{ flex: 1, minWidth: 0 }}>
                <h3
                  className="serif-title"
                  style={{ fontSize: 20, margin: '0 0 3px', lineHeight: 1.1 }}
                >
                  {drink.name}
                </h3>
                <p
                  style={{
                    fontSize: 12.5,
                    color: 'var(--text-secondary)',
                    margin: 0,
                    lineHeight: 1.35,
                  }}
                >
                  {drink.tagline}
                </p>
              </div>

              <ChevronRight size={18} color="#9A9185" />
            </div>
          );
        })}

        {filtered.length === 0 && (
          <div
            style={{
              textAlign: 'center',
              padding: '32px 16px',
              color: 'var(--text-secondary)',
              fontSize: 13.5,
            }}
          >
            No mocktails match “{query}”.
          </div>
        )}
      </div>

      {/* Special Request Card & Button */}
      <div
        style={{
          marginTop: 20,
          backgroundColor: '#FFFFFF',
          borderRadius: 20,
          padding: '16px 16px',
          border: '1px solid var(--border-soft)',
          boxShadow: 'var(--shadow-soft)',
          textAlign: 'center',
        }}
      >
        <h3 className="serif-title" style={{ fontSize: 20, margin: '0 0 4px' }}>
          Have a Custom Flavor in Mind?
        </h3>
        <p
          style={{
            fontSize: 12.5,
            color: 'var(--text-secondary)',
            margin: '0 0 12px',
            lineHeight: 1.4,
          }}
        >
          Request a bespoke mocktail, color-matched signature drink, or special
          dietary adaptation for your event.
        </p>
        <button
          type="button"
          className="btn-olive"
          onClick={() => onInquireWithDrink('Special Custom Mocktail Request')}
          style={{ width: '100%', padding: '12px 18px', fontSize: 13.5 }}
        >
          <Sparkles size={15} />
          <span>Special Request</span>
        </button>
      </div>

      {/* Drink Detail Bottom Sheet */}
      {selectedDrink && (
        <div className="sheet-backdrop" onClick={() => setSelectedDrink(null)}>
          <div className="sheet-panel" onClick={(e) => e.stopPropagation()}>
            <div
              style={{
                width: 40,
                height: 4,
                borderRadius: 99,
                background: '#D9D1C5',
                margin: '0 auto 16px',
              }}
            />
            <div style={{ display: 'flex', gap: 14, marginBottom: 14 }}>
              <img
                src={selectedDrink.image}
                alt={selectedDrink.name}
                style={{
                  width: 96,
                  height: 96,
                  borderRadius: 16,
                  objectFit: 'cover',
                }}
              />
              <div style={{ flex: 1 }}>
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    color: 'var(--olive)',
                  }}
                >
                  {selectedDrink.category} • {selectedDrink.prepStyle}
                </span>
                <h3
                  className="serif-title"
                  style={{ fontSize: 26, margin: '4px 0' }}
                >
                  {selectedDrink.name}
                </h3>
                <p
                  style={{
                    fontSize: 13,
                    color: 'var(--text-secondary)',
                    margin: 0,
                  }}
                >
                  {selectedDrink.tagline}
                </p>
              </div>
            </div>

            <p
              style={{
                fontSize: 13.5,
                lineHeight: 1.55,
                color: 'var(--text-primary)',
                margin: '0 0 14px',
              }}
            >
              <strong>Tasting Notes:</strong> {selectedDrink.notes}
            </p>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: 6,
                marginBottom: 18,
              }}
            >
              {selectedDrink.dietary.map((tag) => (
                <span
                  key={tag}
                  style={{
                    fontSize: 11.5,
                    fontWeight: 500,
                    background: 'var(--olive-soft)',
                    color: 'var(--olive-dark)',
                    padding: '4px 10px',
                    borderRadius: 999,
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>

            <div style={{ display: 'flex', gap: 10 }}>
              <button
                type="button"
                className="btn-outline-pill"
                onClick={() => onToggleFavorite(selectedDrink.id)}
                style={{ padding: '12px 16px', fontSize: 13 }}
              >
                <Heart
                  size={15}
                  color={favorites.includes(selectedDrink.id) ? '#A63A3A' : '#5C6B43'}
                  fill={favorites.includes(selectedDrink.id) ? '#A63A3A' : 'none'}
                />
                <span>
                  {favorites.includes(selectedDrink.id) ? 'Saved' : 'Save'}
                </span>
              </button>
              <button
                type="button"
                className="btn-olive"
                onClick={() => {
                  const drink = selectedDrink;
                  setSelectedDrink(null);
                  onInquireWithDrink(drink.name);
                }}
                style={{ flex: 1, padding: '12px 16px', fontSize: 13.5 }}
              >
                <Sparkles size={15} />
                <span>Add to Event Inquiry</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
