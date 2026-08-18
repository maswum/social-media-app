import React from 'react';
import { Share2, LogIn, LogOut } from 'lucide-react';

/**
 * Navbar Component
 * Navigation header bar with branding, post counters,
 * and user authentication session controls.
 */
export default function Navbar({
  postCount,
  currentUser,
  onOpenAuth
}) {
  return (
    <header className="navbar-header">
      <div className="navbar-container">
        {/* Left: Brand Logo & Title */}
        <div className="nav-brand">
          <div className="brand-logo">
            <Share2 size={24} color="#ffffff" />
          </div>
          <div>
            <h1 className="brand-name">SocialApp</h1>
            <span className="brand-subtitle">News Feed App</span>
          </div>
        </div>

        {/* Center: Post Count Indicator */}
        <div className="nav-center">
          <span className="post-count-badge">
            {postCount} {postCount === 1 ? 'Post' : 'Posts'} in Feed
          </span>
        </div>

        {/* Right: Actions & User Session */}
        <div className="nav-actions">
          {/* User Account Session Status */}
          {currentUser ? (
            <div className="user-session-pill">
              <img 
                src={currentUser.avatar} 
                alt={currentUser.name} 
                className="user-session-avatar"
                onError={(e) => {
                  e.target.src = `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(currentUser.name)}`;
                }}
              />
              <div className="user-session-info">
                <span className="user-session-name">{currentUser.name}</span>
                <span className="user-session-handle">{currentUser.handle}</span>
              </div>

              {/* Logout Button */}
              <button 
                className="btn btn-secondary logout-btn" 
                onClick={() => onOpenAuth('logout')}
                title="Log out of session"
              >
                <LogOut size={15} />
                <span className="btn-label-desktop">Log Out</span>
              </button>
            </div>
          ) : (
            /* Log In Button */
            <button 
              className="btn btn-primary login-nav-btn" 
              onClick={() => onOpenAuth('login')}
            >
              <LogIn size={16} />
              <span>Log In / Register</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
