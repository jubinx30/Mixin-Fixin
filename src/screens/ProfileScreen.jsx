import { useState } from 'react';
import {
  Calendar,
  Heart,
  Utensils,
  Bell,
  HelpCircle,
  Info,
  LogOut,
  ChevronRight,
  Pencil,
  Phone,
  Mail,
  MapPin,
  Globe,
  X,
  Gift,
  Copy,
} from 'lucide-react';
import { BotanicalSprig } from '../components/BotanicalAccents';
import { BUSINESS_INFO } from '../data/appData';

const DIETARY_OPTIONS = ['Vegetarian', 'Vegan', 'Gluten-Free', 'No Preference'];

export default function ProfileScreen({
  user,
  onUpdateUser,
  onNavigate,
  onApplyReferralInquiry,
  onCopyReferral,
  onLogout,
}) {
  const [modal, setModal] = useState(null); // 'dietary' | 'referral' | 'support' | 'about' | 'edit'
  const [editName, setEditName] = useState(user.name);
  const [editEmail, setEditEmail] = useState(user.email);

  const referralCode = `${(user.name.split(' ')[0] || 'FRIEND').toUpperCase()}20`;

  const handleCopyCode = () => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(referralCode).catch(() => {});
    }
    onCopyReferral?.(`Copied referral code ${referralCode}`);
  };

  const saveProfile = (e) => {
    e.preventDefault();
    onUpdateUser({ name: editName.trim() || user.name, email: editEmail.trim() || user.email });
    setModal(null);
  };

  return (
    <div style={{ padding: '18px 18px 28px', position: 'relative' }}>
      {/* Top Botanical Profile Header */}
      <div
        style={{
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          paddingTop: 6,
          marginBottom: 20,
        }}
      >
        <BotanicalSprig style={{ position: 'absolute', left: -14, top: 0, width: 78 }} />
        <BotanicalSprig flip style={{ position: 'absolute', right: -14, top: 0, width: 78 }} />

        <div style={{ position: 'relative', marginBottom: 12 }}>
          <div
            style={{
              width: 88,
              height: 88,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #EADFD4 0%, #D9E0CE 100%)',
              border: '3px solid #FFFFFF',
              boxShadow: 'var(--shadow-card)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 30,
              fontFamily: 'var(--font-serif)',
              fontWeight: 700,
              color: '#4A5735',
            }}
          >
            {user.name
              .split(' ')
              .map((n) => n[0])
              .slice(0, 2)
              .join('')}
          </div>
          <button
            type="button"
            aria-label="Edit profile"
            onClick={() => {
              setEditName(user.name);
              setEditEmail(user.email);
              setModal('edit');
            }}
            style={{
              position: 'absolute',
              right: 0,
              bottom: 0,
              width: 28,
              height: 28,
              borderRadius: '50%',
              background: '#FFFFFF',
              border: '1px solid var(--border-soft)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              boxShadow: 'var(--shadow-soft)',
            }}
          >
            <Pencil size={13} color="#2D2A26" />
          </button>
        </div>

        <h1 className="serif-title" style={{ fontSize: 25, margin: '0 0 2px' }}>
          {user.name}
        </h1>
        <p style={{ fontSize: 12.5, color: 'var(--text-secondary)', margin: 0 }}>
          {user.email}
        </p>
      </div>

      {/* Menu List */}
      <div
        style={{
          backgroundColor: '#FFFFFF',
          borderRadius: 20,
          overflow: 'hidden',
          boxShadow: 'var(--shadow-soft)',
          border: '1px solid rgba(92,107,67,0.08)',
        }}
      >
        <ProfileRow
          icon={<Calendar size={18} color="#5C6B43" />}
          label="My Events"
          onClick={() => onNavigate('events')}
        />
        <ProfileRow
          icon={<Heart size={18} color="#5C6B43" />}
          label="Favorites"
          onClick={() => onNavigate('favorites')}
        />
        <ProfileRow
          icon={<Utensils size={18} color="#5C6B43" />}
          label="Dietary Preferences"
          value={user.dietary}
          onClick={() => setModal('dietary')}
        />
        <ProfileRow
          icon={<Gift size={18} color="#5C6B43" />}
          label="Refer a Friend"
          value="20% Off"
          onClick={() => setModal('referral')}
        />

        {/* Notifications Toggle */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: '14px 16px',
            borderBottom: '1px solid rgba(92,107,67,0.1)',
          }}
        >
          <Bell size={18} color="#5C6B43" />
          <span style={{ flex: 1, fontSize: 14, fontWeight: 500 }}>
            Notifications
          </span>
          <button
            type="button"
            role="switch"
            aria-checked={user.notifications}
            aria-label="Toggle notifications"
            onClick={() => onUpdateUser({ notifications: !user.notifications })}
            style={{
              width: 44,
              height: 25,
              borderRadius: 999,
              border: 'none',
              backgroundColor: user.notifications ? 'var(--olive)' : '#D6CFC4',
              position: 'relative',
              cursor: 'pointer',
              transition: 'background-color 0.2s ease',
            }}
          >
            <span
              style={{
                position: 'absolute',
                top: 3,
                left: user.notifications ? 22 : 3,
                width: 19,
                height: 19,
                borderRadius: '50%',
                backgroundColor: '#FFFFFF',
                transition: 'left 0.2s ease',
              }}
            />
          </button>
        </div>

        <ProfileRow
          icon={<HelpCircle size={18} color="#5C6B43" />}
          label="Help & Support"
          onClick={() => setModal('support')}
        />
        <ProfileRow
          icon={<Info size={18} color="#5C6B43" />}
          label="About Catwinkle Holley"
          onClick={() => setModal('about')}
        />
        <ProfileRow
          icon={<LogOut size={18} color="#5C6B43" />}
          label="Log Out"
          hideChevron
          isLast
          onClick={onLogout}
        />
      </div>

      {/* Dietary Preferences Modal */}
      {modal === 'dietary' && (
        <div className="sheet-backdrop" onClick={() => setModal(null)}>
          <div className="sheet-panel" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <h3 className="serif-title" style={{ fontSize: 23, margin: 0 }}>
                Dietary Preferences
              </h3>
              <button type="button" onClick={() => setModal(null)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                <X size={20} color="#6E665C" />
              </button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {DIETARY_OPTIONS.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    onUpdateUser({ dietary: opt });
                    setModal(null);
                  }}
                  style={{
                    padding: '13px 16px',
                    borderRadius: 14,
                    border: user.dietary === opt ? '1.5px solid var(--olive)' : '1px solid var(--border-soft)',
                    background: user.dietary === opt ? 'var(--olive-soft)' : '#FFFFFF',
                    textAlign: 'left',
                    fontFamily: 'var(--font-sans)',
                    fontSize: 14,
                    fontWeight: user.dietary === opt ? 600 : 500,
                    cursor: 'pointer',
                  }}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Refer a Friend Modal */}
      {modal === 'referral' && (
        <div className="sheet-backdrop" onClick={() => setModal(null)}>
          <div className="sheet-panel" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <h3 className="serif-title" style={{ fontSize: 23, margin: 0 }}>
                Refer a Friend • 20% Off
              </h3>
              <button type="button" onClick={() => setModal(null)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                <X size={20} color="#6E665C" />
              </button>
            </div>
            <p style={{ fontSize: 13.5, lineHeight: 1.5, color: 'var(--text-secondary)', margin: '0 0 14px' }}>
              Share your referral code with friends or apply a referral on your next event inquiry to receive <strong>20% off</strong> your beverage package.
            </p>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                background: '#FFFFFF',
                border: '1px dashed var(--olive)',
                borderRadius: 14,
                padding: '12px 14px',
                marginBottom: 14,
              }}
            >
              <div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600 }}>
                  YOUR REFERRAL CODE
                </div>
                <div style={{ fontSize: 17, fontWeight: 700, letterSpacing: '0.06em', color: 'var(--olive-dark)' }}>
                  {referralCode}
                </div>
              </div>
              <button
                type="button"
                className="btn-outline-pill"
                onClick={handleCopyCode}
                style={{ padding: '7px 12px', fontSize: 12 }}
              >
                <Copy size={13} />
                <span>Copy</span>
              </button>
            </div>
            <button
              type="button"
              className="btn-olive"
              onClick={() => {
                setModal(null);
                onApplyReferralInquiry?.(referralCode);
              }}
              style={{ width: '100%', padding: '12px 18px', fontSize: 14 }}
            >
              <span>Inquire with 20% Off Referral</span>
            </button>
          </div>
        </div>
      )}

      {/* Help & Support Modal */}
      {modal === 'support' && (
        <div className="sheet-backdrop" onClick={() => setModal(null)}>
          <div className="sheet-panel" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <h3 className="serif-title" style={{ fontSize: 23, margin: 0 }}>Help &amp; Support</h3>
              <button type="button" onClick={() => setModal(null)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                <X size={20} color="#6E665C" />
              </button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: 13.5 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Phone size={16} color="#5C6B43" />
                <span>{BUSINESS_INFO.phone} / {BUSINESS_INFO.altPhone}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Mail size={16} color="#5C6B43" />
                <span>{BUSINESS_INFO.email}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <MapPin size={16} color="#5C6B43" />
                <span>{BUSINESS_INFO.location}</span>
              </div>
              <a
                href={BUSINESS_INFO.website}
                target="_blank"
                rel="noreferrer"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  color: 'var(--olive)',
                  fontWeight: 600,
                  textDecoration: 'none',
                }}
              >
                <Globe size={16} color="#5C6B43" />
                <span>Visit catwinkleholley.com</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* About Modal */}
      {modal === 'about' && (
        <div className="sheet-backdrop" onClick={() => setModal(null)}>
          <div className="sheet-panel" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <h3 className="serif-title" style={{ fontSize: 23, margin: 0 }}>
                About Catwinkle Holley
              </h3>
              <button type="button" onClick={() => setModal(null)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                <X size={20} color="#6E665C" />
              </button>
            </div>
            <p style={{ fontSize: 13.5, lineHeight: 1.55, color: 'var(--text-secondary)', margin: '0 0 12px' }}>
              {BUSINESS_INFO.bio}
            </p>
            <p style={{ fontSize: 12.5, color: 'var(--olive)', fontWeight: 600, margin: 0 }}>
              Licensed &amp; Insured • Est. 2021 • Central Florida
            </p>
          </div>
        </div>
      )}

      {/* Edit Profile Modal */}
      {modal === 'edit' && (
        <div className="sheet-backdrop" onClick={() => setModal(null)}>
          <div className="sheet-panel" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <h3 className="serif-title" style={{ fontSize: 23, margin: 0 }}>Edit Profile</h3>
              <button type="button" onClick={() => setModal(null)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                <X size={20} color="#6E665C" />
              </button>
            </div>
            <form onSubmit={saveProfile}>
              <input
                type="text"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                placeholder="Full Name"
                style={{
                  width: '100%',
                  padding: '12px 14px',
                  borderRadius: 14,
                  border: '1px solid var(--border-soft)',
                  marginBottom: 10,
                  fontFamily: 'var(--font-sans)',
                }}
              />
              <input
                type="email"
                value={editEmail}
                onChange={(e) => setEditEmail(e.target.value)}
                placeholder="Email"
                style={{
                  width: '100%',
                  padding: '12px 14px',
                  borderRadius: 14,
                  border: '1px solid var(--border-soft)',
                  marginBottom: 16,
                  fontFamily: 'var(--font-sans)',
                }}
              />
              <button type="submit" className="btn-olive" style={{ width: '100%', padding: '12px 18px', fontSize: 14 }}>
                Save Changes
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function ProfileRow({ icon, label, value, onClick, hideChevron = false, isLast = false }) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        padding: '14px 16px',
        background: 'none',
        border: 'none',
        borderBottom: isLast ? 'none' : '1px solid rgba(92,107,67,0.1)',
        cursor: 'pointer',
        textAlign: 'left',
      }}
    >
      {icon}
      <span style={{ flex: 1, fontSize: 14, fontWeight: 500, color: 'var(--text-primary)' }}>
        {label}
      </span>
      {value && (
        <span style={{ fontSize: 12.5, color: 'var(--text-muted)', marginRight: 2 }}>
          {value}
        </span>
      )}
      {!hideChevron && <ChevronRight size={17} color="#9A9185" />}
    </button>
  );
}
