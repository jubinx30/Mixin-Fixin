import { ChevronLeft, Trash2, Heart, ArrowRight } from 'lucide-react';

export default function FavoritesScreen({
  mocktails,
  favorites,
  onToggleFavorite,
  onClearFavorites,
  onBack,
  onViewMenu,
}) {
  const savedDrinks = mocktails.filter((m) => favorites.includes(m.id));

  return (
    <div style={{ padding: '12px 18px 28px' }}>
      {/* Header */}
      <header
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 18,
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
          Favorites
        </h1>
        <button
          type="button"
          onClick={onClearFavorites}
          aria-label="Clear favorites"
          style={{
            background: 'none',
            border: 'none',
            padding: 6,
            cursor: 'pointer',
            color: 'var(--text-primary)',
          }}
        >
          <Trash2 size={19} strokeWidth={1.8} />
        </button>
      </header>

      {savedDrinks.length === 0 ? (
        <div
          style={{
            textAlign: 'center',
            padding: '60px 20px',
            color: 'var(--text-secondary)',
          }}
        >
          <Heart size={36} color="#C7BFB4" style={{ marginBottom: 12 }} />
          <p style={{ fontSize: 14, margin: '0 0 20px' }}>
            You haven’t saved any signature mocktails yet.
          </p>
          <button
            type="button"
            className="btn-outline-pill"
            onClick={onViewMenu}
            style={{ padding: '11px 22px', fontSize: 13.5 }}
          >
            <span>View Menu</span>
            <ArrowRight size={14} />
          </button>
        </div>
      ) : (
        <>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 12,
              marginBottom: 24,
            }}
          >
            {savedDrinks.map((drink) => (
                <div
                  key={drink.id}
                  style={{
                    background: '#FFFFFF',
                    borderRadius: 18,
                    overflow: 'hidden',
                    boxShadow: 'var(--shadow-soft)',
                    border: '1px solid rgba(92,107,67,0.08)',
                  }}
                >
                  <div style={{ position: 'relative', aspectRatio: '1 / 1.04' }}>
                    <img
                      src={drink.image}
                      alt={drink.name}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    />
                    <button
                      type="button"
                      aria-label={`Remove ${drink.name} from favorites`}
                      onClick={() => onToggleFavorite(drink.id)}
                      style={{
                        position: 'absolute',
                        top: 8,
                        right: 8,
                        width: 28,
                        height: 28,
                        borderRadius: '50%',
                        background: 'rgba(255,255,255,0.92)',
                        border: 'none',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                      }}
                    >
                      <Heart
                        size={14}
                        color="#8A2A2A"
                        fill="#8A2A2A"
                      />
                    </button>
                  </div>
                  <div
                    className="serif-title"
                    style={{
                      padding: '10px 10px 12px',
                      textAlign: 'center',
                      fontSize: 16.5,
                    }}
                  >
                    {drink.name}
                  </div>
                </div>
            ))}
          </div>

          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <button
              type="button"
              className="btn-outline-pill"
              onClick={onViewMenu}
              style={{ padding: '11px 24px', fontSize: 13.5 }}
            >
              <span>View Menu</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </>
      )}
    </div>
  );
}
