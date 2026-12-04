import { useState } from 'react';
import { Eye, EyeOff, Mail, Lock, User, Sparkles, ArrowRight } from 'lucide-react';
import { BotanicalSprig, BrandCrest } from '../components/BotanicalAccents';

const DUMMY_CREDENTIALS = {
  name: 'Sarah Mitchell',
  email: 'sarah.mitchell@email.com',
  password: 'Catwinkle2025!',
};

export default function AuthScreen({ onAuthSuccess }) {
  const [mode, setMode] = useState('signin'); // 'signin' | 'signup'
  const [name, setName] = useState(DUMMY_CREDENTIALS.name);
  const [email, setEmail] = useState(DUMMY_CREDENTIALS.email);
  const [password, setPassword] = useState(DUMMY_CREDENTIALS.password);
  const [confirmPassword, setConfirmPassword] = useState(DUMMY_CREDENTIALS.password);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleModeChange = (nextMode) => {
    setMode(nextMode);
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    const trimmedName = name.trim();

    if (!trimmedEmail) {
      setError('Please enter your email address.');
      return;
    }
    if (!password) {
      setError('Please enter your password.');
      return;
    }

    if (mode === 'signup') {
      if (!trimmedName) {
        setError('Please enter your full name.');
        return;
      }
      if (password !== confirmPassword) {
        setError('Passwords do not match.');
        return;
      }
    }

    setError('');
    onAuthSuccess({
      mode,
      name: mode === 'signup' ? trimmedName : trimmedName || DUMMY_CREDENTIALS.name,
      email: trimmedEmail,
    });
  };

  return (
    <div
      style={{
        minHeight: '100%',
        padding: '28px 20px 32px',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
      }}
    >
      <BotanicalSprig style={{ position: 'absolute', left: -12, top: 10, width: 84, opacity: 0.85 }} />
      <BotanicalSprig flip style={{ position: 'absolute', right: -12, top: 10, width: 84, opacity: 0.85 }} />

      {/* Brand Header */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          marginBottom: 22,
        }}
      >
        <div style={{ marginBottom: 12 }}>
          <BrandCrest />
        </div>
        <h1 className="serif-title" style={{ fontSize: 30, margin: '0 0 6px', lineHeight: 1.1 }}>
          {mode === 'signin' ? 'Welcome Back' : 'Create Account'}
        </h1>
        <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', margin: 0, maxWidth: 280, lineHeight: 1.45 }}>
          {mode === 'signin'
            ? 'Sign in to manage your bespoke mocktail events and saved menus.'
            : 'Join Catwinkle Holley to curate botanical beverage experiences.'}
        </p>
      </div>

      {/* Mode Switcher */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          background: 'var(--bg-pill)',
          padding: 4,
          borderRadius: 999,
          marginBottom: 18,
          border: '1px solid rgba(92,107,67,0.1)',
        }}
      >
        <button
          type="button"
          onClick={() => handleModeChange('signin')}
          style={{
            padding: '10px 12px',
            borderRadius: 999,
            border: 'none',
            background: mode === 'signin' ? '#FFFFFF' : 'transparent',
            color: mode === 'signin' ? 'var(--text-primary)' : 'var(--text-secondary)',
            fontFamily: 'var(--font-sans)',
            fontSize: 13.5,
            fontWeight: mode === 'signin' ? 600 : 500,
            cursor: 'pointer',
            boxShadow: mode === 'signin' ? 'var(--shadow-soft)' : 'none',
            transition: 'all 0.18s ease',
          }}
        >
          Sign In
        </button>
        <button
          type="button"
          onClick={() => handleModeChange('signup')}
          style={{
            padding: '10px 12px',
            borderRadius: 999,
            border: 'none',
            background: mode === 'signup' ? '#FFFFFF' : 'transparent',
            color: mode === 'signup' ? 'var(--text-primary)' : 'var(--text-secondary)',
            fontFamily: 'var(--font-sans)',
            fontSize: 13.5,
            fontWeight: mode === 'signup' ? 600 : 500,
            cursor: 'pointer',
            boxShadow: mode === 'signup' ? 'var(--shadow-soft)' : 'none',
            transition: 'all 0.18s ease',
          }}
        >
          Sign Up
        </button>
      </div>

      {/* Dummy Credentials Banner */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          padding: '9px 12px',
          borderRadius: 14,
          background: 'var(--olive-soft)',
          border: '1px solid rgba(92, 107, 67, 0.2)',
          marginBottom: 16,
          fontSize: 12,
          color: 'var(--olive-dark)',
          fontWeight: 500,
        }}
      >
        <Sparkles size={14} color="#5C6B43" style={{ flexShrink: 0 }} />
        <span>Demo credentials are pre-filled — tap below to continue.</span>
      </div>

      {/* Auth Form Card */}
      <form
        onSubmit={handleSubmit}
        style={{
          background: '#FFFFFF',
          borderRadius: 22,
          padding: '18px 16px',
          boxShadow: 'var(--shadow-card)',
          border: '1px solid rgba(92,107,67,0.1)',
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
        }}
      >
        {mode === 'signup' && (
          <div>
            <label style={labelStyle} htmlFor="auth-name">
              Full Name
            </label>
            <div style={inputWrapStyle}>
              <User size={16} color="#9A9185" />
              <input
                id="auth-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Sarah Mitchell"
                style={inputStyle}
              />
            </div>
          </div>
        )}

        <div>
          <label style={labelStyle} htmlFor="auth-email">
            Email Address
          </label>
          <div style={inputWrapStyle}>
            <Mail size={16} color="#9A9185" />
            <input
              id="auth-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="sarah.mitchell@email.com"
              style={inputStyle}
            />
          </div>
        </div>

        <div>
          <label style={labelStyle} htmlFor="auth-password">
            Password
          </label>
          <div style={inputWrapStyle}>
            <Lock size={16} color="#9A9185" />
            <input
              id="auth-password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              style={inputStyle}
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              style={{
                background: 'none',
                border: 'none',
                padding: 2,
                display: 'flex',
                alignItems: 'center',
                cursor: 'pointer',
              }}
            >
              {showPassword ? <EyeOff size={16} color="#9A9185" /> : <Eye size={16} color="#9A9185" />}
            </button>
          </div>
        </div>

        {mode === 'signup' && (
          <div>
            <label style={labelStyle} htmlFor="auth-confirm-password">
              Confirm Password
            </label>
            <div style={inputWrapStyle}>
              <Lock size={16} color="#9A9185" />
              <input
                id="auth-confirm-password"
                type={showPassword ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm password"
                style={inputStyle}
              />
            </div>
          </div>
        )}

        {error && (
          <p style={{ margin: '2px 0 0', fontSize: 12.5, color: '#B34B3E', fontWeight: 500 }}>
            {error}
          </p>
        )}

        <button
          type="submit"
          className="btn-olive"
          style={{ width: '100%', padding: '13px 18px', fontSize: 14.5, marginTop: 4 }}
        >
          <span>{mode === 'signin' ? 'Sign In' : 'Create Account'}</span>
          <ArrowRight size={16} />
        </button>
      </form>

      {/* Footer Switch Link */}
      <p
        style={{
          textAlign: 'center',
          fontSize: 12.5,
          color: 'var(--text-secondary)',
          margin: '18px 0 0',
        }}
      >
        {mode === 'signin' ? "Don't have an account? " : 'Already have an account? '}
        <button
          type="button"
          onClick={() => handleModeChange(mode === 'signin' ? 'signup' : 'signin')}
          style={{
            background: 'none',
            border: 'none',
            padding: 0,
            color: 'var(--olive)',
            fontWeight: 600,
            fontFamily: 'var(--font-sans)',
            fontSize: 12.5,
            cursor: 'pointer',
          }}
        >
          {mode === 'signin' ? 'Sign Up' : 'Sign In'}
        </button>
      </p>
    </div>
  );
}

const labelStyle = {
  display: 'block',
  fontSize: 12,
  fontWeight: 600,
  color: 'var(--text-secondary)',
  marginBottom: 6,
};

const inputWrapStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: 10,
  padding: '0 13px',
  borderRadius: 14,
  border: '1px solid var(--border-soft)',
  backgroundColor: 'var(--bg-cream)',
};

const inputStyle = {
  flex: 1,
  border: 'none',
  background: 'transparent',
  padding: '12px 0',
  fontSize: 14,
  fontFamily: 'var(--font-sans)',
  color: 'var(--text-primary)',
  outline: 'none',
  minWidth: 0,
};
