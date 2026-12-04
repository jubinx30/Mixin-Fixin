import { useState, useEffect } from 'react';
import { X, Sparkles } from 'lucide-react';
import BottomNav from './components/BottomNav';
import HomeScreen from './screens/HomeScreen';
import MenusScreen from './screens/MenusScreen';
import ServicesScreen from './screens/ServicesScreen';
import ExperienceDetailScreen from './screens/ExperienceDetailScreen';
import EventInquiryScreen from './screens/EventInquiryScreen';
import InquirySubmittedScreen from './screens/InquirySubmittedScreen';
import MyEventsScreen from './screens/MyEventsScreen';
import ProfileScreen from './screens/ProfileScreen';
import FavoritesScreen from './screens/FavoritesScreen';
import AuthScreen from './screens/AuthScreen';
import {
  SIGNATURE_MOCKTAILS,
  EXPERIENCES,
  INITIAL_EVENTS,
} from './data/appData';

const STORAGE_KEY = 'catwinkle_holley_mobile_v1';

const DEFAULT_STATE = {
  isAuthenticated: false,
  favorites: SIGNATURE_MOCKTAILS.map((m) => m.id),
  savedExperiences: ['signature-catwinkle'],
  events: INITIAL_EVENTS,
  user: {
    name: 'Sarah Mitchell',
    email: 'sarah.mitchell@email.com',
    avatar: '/images/default-avatar.jpg',
    dietary: 'Vegetarian',
    notifications: true,
  },
  notifications: [
    {
      id: 'notif-1',
      title: 'Garden Gala Confirmed',
      body: 'Your Signature Catwinkle Experience is scheduled for Apr 10, 2025 at 6:00 PM.',
      unread: true,
    },
    {
      id: 'notif-2',
      title: 'Spring Botanical Menu',
      body: 'Explore Garden Bloom & Citrus Reverie for your upcoming celebration.',
      unread: true,
    },
  ],
};

function loadInitialState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_STATE,
      ...parsed,
      user: { ...DEFAULT_STATE.user, ...(parsed.user || {}) },
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export default function App() {
  const [appState, setAppState] = useState(loadInitialState);
  const [screen, setScreen] = useState('home'); // 'home' | 'menus' | 'services' | 'experience-detail' | 'inquiry' | 'inquiry-submitted' | 'events' | 'profile' | 'favorites'
  const [selectedExperience, setSelectedExperience] = useState(EXPERIENCES[0]);
  const [inquiryPrefill, setInquiryPrefill] = useState({
    service: '',
    note: '',
    referral: false,
    referralCode: '',
  });
  const [lastInquiry, setLastInquiry] = useState(null);
  const [showNotifications, setShowNotifications] = useState(false);
  const [toast, setToast] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
    } catch {
      // ignore storage quota errors
    }
  }, [appState]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2400);
  };

  const handleAuthSuccess = ({ mode, name, email }) => {
    setAppState((prev) => ({
      ...prev,
      isAuthenticated: true,
      user: {
        ...prev.user,
        name: name || prev.user.name,
        email: email || prev.user.email,
      },
    }));
    setScreen('home');
    showToast(mode === 'signup' ? `Welcome, ${name}!` : `Welcome back, ${name}!`);
  };

  const handleLogout = () => {
    setAppState((prev) => ({
      ...prev,
      isAuthenticated: false,
    }));
    setShowNotifications(false);
    showToast('Signed out');
  };

  // Determine which bottom nav tab should appear active
  const activeTab =
    screen === 'menus'
      ? 'menus'
      : screen === 'events' || screen === 'inquiry' || screen === 'inquiry-submitted'
        ? 'events'
        : screen === 'profile' || screen === 'favorites'
          ? 'profile'
          : 'home';

  const handleToggleFavorite = (drinkId) => {
    setAppState((prev) => {
      const exists = prev.favorites.includes(drinkId);
      const favorites = exists
        ? prev.favorites.filter((id) => id !== drinkId)
        : [...prev.favorites, drinkId];
      return { ...prev, favorites };
    });
  };

  const handleToggleSavedExperience = (expId) => {
    setAppState((prev) => {
      const exists = prev.savedExperiences.includes(expId);
      const savedExperiences = exists
        ? prev.savedExperiences.filter((id) => id !== expId)
        : [...prev.savedExperiences, expId];
      return { ...prev, savedExperiences };
    });
  };

  const handleOpenExperience = (exp) => {
    setSelectedExperience(exp);
    setScreen('experience-detail');
  };

  const handleStartInquiry = ({
    service = '',
    note = '',
    referral = false,
    referralCode = '',
  } = {}) => {
    setInquiryPrefill({ service, note, referral, referralCode });
    setScreen('inquiry');
  };

  const handleInquirySubmit = (form) => {
    const referralNote = form.referralApplied
      ? `20% Referral Discount Applied${form.referredBy ? ` (Referred by: ${form.referredBy})` : ''}`
      : '';
    const combinedNotes = [form.details, referralNote].filter(Boolean).join('\n');

    const newEvent = {
      id: `evt-${Date.now()}`,
      title: `${form.eventType} Celebration`,
      date: form.eventDate,
      displayDate: `${form.eventDate} • Pending Confirmation`,
      venue: 'Central Florida (Venue TBD)',
      packageTitle: inquiryPrefill.service || 'The Signature Catwinkle Experience',
      guestCount: form.guestCount,
      status: 'upcoming',
      image: '/images/experience-trio.jpg',
      referralApplied: form.referralApplied,
      referredBy: form.referredBy,
      notes: combinedNotes || 'Custom beverage experience inquiry submitted.',
    };

    setAppState((prev) => ({
      ...prev,
      events: [newEvent, ...prev.events],
      notifications: [
        {
          id: `notif-${Date.now()}`,
          title: 'Inquiry Received',
          body: `We received your ${form.eventType} inquiry for ${form.eventDate}.${
            form.referralApplied ? ' 20% referral discount applied.' : ''
          }`,
          unread: true,
        },
        ...prev.notifications,
      ],
    }));
    setLastInquiry(form);
    setScreen('inquiry-submitted');
  };

  const unreadCount = appState.notifications.filter((n) => n.unread).length;

  const openNotifications = () => {
    setShowNotifications(true);
    setAppState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, unread: false })),
    }));
  };

  return (
    <div className="app-viewport-wrapper">
      <div className="mobile-shell">
        <main
          className="screen-scroll"
          style={!appState.isAuthenticated ? { paddingBottom: 0 } : undefined}
        >
          {!appState.isAuthenticated ? (
            <AuthScreen onAuthSuccess={handleAuthSuccess} />
          ) : (
            <>
              {screen === 'home' && (
            <HomeScreen
              experiences={EXPERIENCES}
              mocktails={SIGNATURE_MOCKTAILS}
              favorites={appState.favorites}
              onToggleFavorite={handleToggleFavorite}
              onNavigate={(target) => {
                if (target === 'inquiry') handleStartInquiry();
                else setScreen(target);
              }}
              onOpenExperience={handleOpenExperience}
              onOpenNotifications={openNotifications}
              unreadCount={unreadCount}
            />
          )}

          {screen === 'menus' && (
            <MenusScreen
              mocktails={SIGNATURE_MOCKTAILS}
              favorites={appState.favorites}
              onToggleFavorite={handleToggleFavorite}
              onBack={() => setScreen('home')}
              onInquireWithDrink={(drinkName) =>
                handleStartInquiry({ note: drinkName })
              }
            />
          )}

          {screen === 'services' && (
            <ServicesScreen
              experiences={EXPERIENCES}
              onSelectExperience={handleOpenExperience}
              onBack={() => setScreen('home')}
              onInquire={(exp) => handleStartInquiry({ service: exp.title })}
            />
          )}

          {screen === 'experience-detail' && (
            <ExperienceDetailScreen
              experience={selectedExperience}
              isSaved={appState.savedExperiences.includes(selectedExperience.id)}
              onToggleSave={() =>
                handleToggleSavedExperience(selectedExperience.id)
              }
              onBack={() => setScreen('home')}
              onInquire={(exp) => handleStartInquiry({ service: exp.title })}
            />
          )}

          {screen === 'inquiry' && (
            <EventInquiryScreen
              initialService={inquiryPrefill.service}
              initialNote={inquiryPrefill.note}
              initialReferral={inquiryPrefill.referral}
              initialReferralCode={inquiryPrefill.referralCode}
              onBack={() => setScreen('home')}
              onSubmit={handleInquirySubmit}
            />
          )}

          {screen === 'inquiry-submitted' && (
            <InquirySubmittedScreen
              lastInquiry={lastInquiry}
              onBackHome={() => setScreen('home')}
            />
          )}

          {screen === 'events' && (
            <MyEventsScreen
              events={appState.events}
              onBack={() => setScreen('home')}
              onInquire={() => handleStartInquiry()}
            />
          )}

          {screen === 'profile' && (
            <ProfileScreen
              user={appState.user}
              onBack={() => setScreen('home')}
              onUpdateUser={(patch) =>
                setAppState((prev) => ({
                  ...prev,
                  user: { ...prev.user, ...patch },
                }))
              }
              onNavigate={(target) => setScreen(target)}
              onApplyReferralInquiry={(code) =>
                handleStartInquiry({ referral: true, referralCode: code })
              }
              onCopyReferral={(msg) => showToast(msg)}
              onLogout={handleLogout}
            />
          )}

          {screen === 'favorites' && (
            <FavoritesScreen
              mocktails={SIGNATURE_MOCKTAILS}
              favorites={appState.favorites}
              onToggleFavorite={handleToggleFavorite}
              onClearFavorites={() => {
                setAppState((prev) => ({ ...prev, favorites: [] }));
                showToast('Favorites cleared');
              }}
              onBack={() => setScreen('profile')}
              onViewMenu={() => setScreen('menus')}
            />
          )}
            </>
          )}
        </main>

        {appState.isAuthenticated && (
          <BottomNav
            activeTab={activeTab}
            onSelectTab={(tab) => setScreen(tab)}
          />
        )}

        {/* Notifications Sheet */}
        {showNotifications && (
          <div
            className="sheet-backdrop"
            onClick={() => setShowNotifications(false)}
          >
            <div className="sheet-panel" onClick={(e) => e.stopPropagation()}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: 14,
                }}
              >
                <h3 className="serif-title" style={{ fontSize: 23, margin: 0 }}>
                  Notifications
                </h3>
                <button
                  type="button"
                  onClick={() => setShowNotifications(false)}
                  style={{ background: 'none', border: 'none', cursor: 'pointer' }}
                >
                  <X size={20} color="#6E665C" />
                </button>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {appState.notifications.map((n) => (
                  <div
                    key={n.id}
                    style={{
                      background: '#FFFFFF',
                      borderRadius: 14,
                      padding: 12,
                      border: '1px solid var(--border-soft)',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 6,
                        fontSize: 13.5,
                        fontWeight: 600,
                        marginBottom: 4,
                      }}
                    >
                      <Sparkles size={14} color="#5C6B43" />
                      <span>{n.title}</span>
                    </div>
                    <p
                      style={{
                        fontSize: 12.5,
                        color: 'var(--text-secondary)',
                        margin: 0,
                        lineHeight: 1.4,
                      }}
                    >
                      {n.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Toast Feedback */}
        {toast && (
          <div
            style={{
              position: 'absolute',
              bottom: 86,
              left: '50%',
              transform: 'translateX(-50%)',
              background: '#2D2A26',
              color: '#FFFFFF',
              padding: '8px 16px',
              borderRadius: 999,
              fontSize: 12.5,
              fontWeight: 500,
              zIndex: 60,
              boxShadow: '0 8px 20px rgba(0,0,0,0.18)',
              whiteSpace: 'nowrap',
            }}
          >
            {toast}
          </div>
        )}
      </div>
    </div>
  );
}
