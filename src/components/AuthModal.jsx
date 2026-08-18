import React, { useState } from 'react';
import { X, LogIn, UserPlus, ShieldCheck, KeyRound, User, AtSign, Mail } from 'lucide-react';
import { hashPassword, verifyPassword } from '../utils/crypto';

/**
 * AuthModal Component
 * Handles User Login and Registration with SHA-256 password encryption.
 */
export default function AuthModal({
  isOpen,
  initialMode = 'login',
  users = [],
  onClose,
  onLoginSuccess,
  onRegisterSuccess
}) {
  const [mode, setMode] = useState(initialMode); // 'login' or 'register'
  const [emailOrHandle, setEmailOrHandle] = useState('');
  const [password, setPassword] = useState('');
  
  // Registration specific fields
  const [name, setName] = useState('');
  const [handle, setHandle] = useState('');
  const [email, setEmail] = useState('');
  const [avatarSeed, setAvatarSeed] = useState('Sarah');
  
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  // Handle Login submission
  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!emailOrHandle.trim() || !password) {
      setError('Please enter both email/username and password.');
      return;
    }

    setLoading(true);

    try {
      // Find matching user by email or handle
      const query = emailOrHandle.trim().toLowerCase();
      const targetUser = users.find(
        (u) =>
          u.email.toLowerCase() === query ||
          u.handle.toLowerCase() === query ||
          u.handle.toLowerCase() === `@${query}`
      );

      if (!targetUser) {
        setError('No account found matching that email or handle.');
        setLoading(false);
        return;
      }

      // Verify hashed password
      const isMatch = await verifyPassword(password, targetUser.passwordHash);
      if (!isMatch) {
        setError('Invalid password. Please try again.');
        setLoading(false);
        return;
      }

      // Login successful!
      onLoginSuccess(targetUser);
      onClose();
    } catch (err) {
      console.error('Login error:', err);
      setError('An error occurred during login. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Handle Registration submission
  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!name.trim() || !handle.trim() || !email.trim() || !password) {
      setError('All fields are required.');
      return;
    }

    const cleanHandle = handle.startsWith('@') ? handle.trim() : `@${handle.trim()}`;
    const cleanEmail = email.trim().toLowerCase();

    // Check if email or handle already exists
    const existingUser = users.find(
      (u) => u.email.toLowerCase() === cleanEmail || u.handle.toLowerCase() === cleanHandle.toLowerCase()
    );

    if (existingUser) {
      setError('An account with this email or handle already exists.');
      return;
    }

    setLoading(true);

    try {
      // Encrypt password using SHA-256
      const passwordHash = await hashPassword(password);

      const newUser = {
        id: `user-${Date.now()}`,
        name: name.trim(),
        handle: cleanHandle,
        email: cleanEmail,
        passwordHash,
        avatar: `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(avatarSeed || name)}`
      };

      onRegisterSuccess(newUser);
      onClose();
    } catch (err) {
      console.error('Registration error:', err);
      setError('Failed to create account. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Quick action to log in as demo user
  const handleQuickDemoLogin = (demoUser) => {
    onLoginSuccess(demoUser);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content auth-modal" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <ShieldCheck size={24} color="var(--fb-blue)" />
            <h3 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--fb-text-main)' }}>
              {mode === 'login' ? 'Account Login' : 'Create New Account'}
            </h3>
          </div>
          <button className="btn-icon-only" onClick={onClose} aria-label="Close modal">
            <X size={20} />
          </button>
        </div>

        {/* Tab Selector */}
        <div className="auth-tabs">
          <button
            type="button"
            className={`auth-tab ${mode === 'login' ? 'active' : ''}`}
            onClick={() => { setMode('login'); setError(''); }}
          >
            <LogIn size={16} /> Log In
          </button>
          <button
            type="button"
            className={`auth-tab ${mode === 'register' ? 'active' : ''}`}
            onClick={() => { setMode('register'); setError(''); }}
          >
            <UserPlus size={16} /> Register
          </button>
        </div>

        {/* Error Notice */}
        {error && <div className="auth-error-banner">{error}</div>}

        {/* LOGIN FORM */}
        {mode === 'login' && (
          <form onSubmit={handleLoginSubmit}>
            <div className="form-group">
              <label className="form-label">Email or Username</label>
              <div className="input-with-icon">
                <Mail size={16} className="input-icon" />
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g. sarah@example.com or @sarah_dev"
                  value={emailOrHandle}
                  onChange={(e) => setEmailOrHandle(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <div className="input-with-icon">
                <KeyRound size={16} className="input-icon" />
                <input
                  type="password"
                  className="form-input"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              <span className="auth-hint">
                Password will be verified against encrypted SHA-256 hash.
              </span>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }} disabled={loading}>
              {loading ? 'Authenticating...' : 'Log In'}
            </button>

            {/* Quick Demo Login Option */}
            <div className="demo-accounts-box">
              <span className="demo-title">Quick Demo Login:</span>
              <div className="demo-buttons">
                {users.slice(0, 2).map((user) => (
                  <button
                    type="button"
                    key={user.id}
                    className="btn btn-secondary demo-btn"
                    onClick={() => handleQuickDemoLogin(user)}
                  >
                    Log in as {user.name} ({user.handle})
                  </button>
                ))}
              </div>
            </div>
          </form>
        )}

        {/* REGISTER FORM */}
        {mode === 'register' && (
          <form onSubmit={handleRegisterSubmit}>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <div className="input-with-icon">
                <User size={16} className="input-icon" />
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g. Jane Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }} className="form-group">
              <div>
                <label className="form-label">Username / Handle</label>
                <div className="input-with-icon">
                  <AtSign size={16} className="input-icon" />
                  <input
                    type="text"
                    className="form-input"
                    placeholder="@janedoe"
                    value={handle}
                    onChange={(e) => setHandle(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div>
                <label className="form-label">Email Address</label>
                <div className="input-with-icon">
                  <Mail size={16} className="input-icon" />
                  <input
                    type="email"
                    className="form-input"
                    placeholder="jane@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <div className="input-with-icon">
                <KeyRound size={16} className="input-icon" />
                <input
                  type="password"
                  className="form-input"
                  placeholder="Choose a password (min 6 chars)"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  minLength={6}
                  required
                />
              </div>
              <span className="auth-hint">
                Your password is encrypted with SHA-256 before being saved to array storage.
              </span>
            </div>

            <div className="form-group">
              <label className="form-label">Avatar Preset Seed</label>
              <input
                type="text"
                className="form-input"
                placeholder="Type anything to randomize avatar..."
                value={avatarSeed}
                onChange={(e) => setAvatarSeed(e.target.value)}
              />
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }} disabled={loading}>
              {loading ? 'Creating Account...' : 'Create Account & Log In'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
