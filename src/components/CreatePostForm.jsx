import React, { useState } from 'react';
import { Image as ImageIcon, Send, LogIn } from 'lucide-react';
import { PRESET_IMAGES } from '../data/initialPosts';

/**
 * CreatePostForm Component
 * Implements the CREATE feature of the social media application.
 * Captures user post inputs and attaches current logged-in session credentials.
 */
export default function CreatePostForm({ currentUser, onCreatePost, onOpenAuth }) {
  const [category, setCategory] = useState('Tech');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [selectedPreset, setSelectedPreset] = useState('');

  // Handle Post Creation
  const handleSubmit = (e) => {
    e.preventDefault();

    // Require active user login
    if (!currentUser) {
      if (window.confirm('You must be logged in to create a post. Would you like to log in now?')) {
        onOpenAuth('login');
      }
      return;
    }

    if (!content.trim()) {
      alert('Please write post content before publishing.');
      return;
    }

    // Construct new post object with user credentials
    const newPost = {
      id: `post-${Date.now()}`,
      author: currentUser.name,
      handle: currentUser.handle,
      avatar: currentUser.avatar,
      userId: currentUser.id,
      title: title.trim(),
      content: content.trim(),
      category: category,
      image: imageUrl.trim() || null,
      createdAt: 'Just now',
      timestampMs: Date.now(),
      likes: 0,
      isLiked: false,
      isBookmarked: false,
      commentsCount: 0
    };

    // Pass new post to parent component (CREATE step)
    onCreatePost(newPost);

    // Reset input fields
    setTitle('');
    setContent('');
    setImageUrl('');
    setSelectedPreset('');
  };

  const handleSelectPreset = (url, label) => {
    if (selectedPreset === label) {
      setSelectedPreset('');
      setImageUrl('');
    } else {
      setSelectedPreset(label);
      setImageUrl(url);
    }
  };

  return (
    <div className="card create-post-card">
      <div className="create-post-header">
        <img
          src={currentUser ? currentUser.avatar : 'https://api.dicebear.com/7.x/bottts/svg?seed=Guest'}
          alt="User Avatar"
          className="create-post-avatar"
          onError={(e) => {
            e.target.src = 'https://api.dicebear.com/7.x/bottts/svg?seed=User';
          }}
        />
        <div>
          <h3 className="create-post-title">Create a Post</h3>
          <span className="create-post-subtitle">
            {currentUser ? `Posting as ${currentUser.name} (${currentUser.handle})` : 'Log in to share your thoughts'}
          </span>
        </div>
      </div>

      {!currentUser ? (
        <div className="logged-out-prompt">
          <p>You are browsing as a guest. Log in to create posts and interact with the feed!</p>
          <button className="btn btn-primary" onClick={() => onOpenAuth('login')} style={{ marginTop: '0.75rem' }}>
            <LogIn size={16} /> Log In to Post
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="create-post-form">
          {/* Post Content Body */}
          <div className="form-group">
            <textarea
              className="form-textarea post-textarea"
              placeholder={`What's on your mind, ${currentUser.name.split(' ')[0]}?`}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={3}
              required
            />
          </div>

          {/* Optional Title & Topic */}
          <div className="form-row-grid">
            <div className="form-group">
              <label className="form-label">Post Title (Optional)</label>
              <input
                type="text"
                className="form-input"
                placeholder="Add a headline title..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Topic Category</label>
              <select
                className="form-select"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="Tech">💻 Tech</option>
                <option value="Design">🎨 Design</option>
                <option value="Lifestyle">🌿 Lifestyle</option>
                <option value="Ideas">💡 Ideas</option>
              </select>
            </div>
          </div>

          {/* Optional Image Attachment */}
          <div className="form-group">
            <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <ImageIcon size={15} /> Attach Image URL (Optional)
            </label>
            <input
              type="url"
              className="form-input"
              placeholder="https://images.unsplash.com/..."
              value={imageUrl}
              onChange={(e) => {
                setImageUrl(e.target.value);
                setSelectedPreset('');
              }}
            />

            {/* Quick Preset Buttons */}
            <div className="preset-container">
              <span className="preset-label">Or choose an image preset:</span>
              <div className="preset-grid">
                {PRESET_IMAGES.map((preset) => (
                  <button
                    type="button"
                    key={preset.label}
                    className={`preset-chip ${selectedPreset === preset.label ? 'active' : ''}`}
                    onClick={() => handleSelectPreset(preset.url, preset.label)}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <button type="submit" className="btn btn-primary publish-btn">
            <Send size={16} /> Publish Post
          </button>
        </form>
      )}
    </div>
  );
}
