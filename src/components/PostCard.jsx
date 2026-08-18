import React from 'react';
import { ThumbsUp, Bookmark, Edit3, Trash2, MessageSquare, Clock } from 'lucide-react';

/**
 * PostCard Component
 * Displays individual news feed post item.
 * Supports READ, UPDATE, and DELETE interactions.
 */
export default function PostCard({
  post,
  viewMode,
  currentUser,
  onToggleLike,
  onToggleBookmark,
  onEdit,
  onDelete
}) {
  // Category tag badge styling helper
  const getCategoryClass = (cat) => {
    switch (cat) {
      case 'Tech': return 'badge-tech';
      case 'Design': return 'badge-design';
      case 'Lifestyle': return 'badge-lifestyle';
      case 'Ideas': return 'badge-ideas';
      default: return 'badge-tech';
    }
  };

  // Determine permissions: Logged in user owns this post or is demo admin
  const isOwner = currentUser && (currentUser.id === post.userId || !post.userId);

  return (
    <article className={`card post-card ${viewMode === 'compact' ? 'compact' : ''}`}>
      {/* Post Header: Author Avatar & Metadata */}
      <div className="post-header">
        <div className="author-info">
          <img 
            src={post.avatar} 
            alt={post.author} 
            className="author-avatar"
            onError={(e) => {
              e.target.src = `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(post.author)}`;
            }}
          />
          <div className="author-details">
            <h4 className="author-name">
              {post.author}
              <span className={`category-badge ${getCategoryClass(post.category)}`}>
                {post.category}
              </span>
            </h4>
            <span className="post-time">
              {post.handle} • <Clock size={12} style={{ display: 'inline', verticalAlign: 'middle' }} /> {post.createdAt}
            </span>
          </div>
        </div>

        {/* Action Menu (UPDATE and DELETE) */}
        {isOwner && (
          <div className="post-owner-actions">
            <button 
              className="btn-icon-only" 
              onClick={() => onEdit(post)} 
              title="Edit Post (Update)"
              aria-label="Edit Post"
            >
              <Edit3 size={16} />
            </button>
            <button 
              className="btn-icon-only delete-action" 
              onClick={() => onDelete(post.id)} 
              title="Delete Post"
              aria-label="Delete Post"
            >
              <Trash2 size={16} />
            </button>
          </div>
        )}
      </div>

      {/* Post Headline / Title */}
      {post.title && <h3 className="post-title">{post.title}</h3>}

      {/* Post Body Text */}
      <p className="post-body">{post.content}</p>

      {/* Media Image Attachment */}
      {post.image && viewMode !== 'compact' && (
        <div className="post-media-container">
          <img 
            src={post.image} 
            alt="Post attachment" 
            className="post-media" 
            loading="lazy"
            onError={(e) => {
              e.target.parentElement.style.display = 'none';
            }}
          />
        </div>
      )}

      {/* Post Engagement Bar */}
      <div className="post-footer">
        <div className="engagement-group">
          {/* Like Button */}
          <button 
            className={`engagement-btn ${post.isLiked ? 'liked' : ''}`}
            onClick={() => onToggleLike(post.id)}
          >
            <ThumbsUp size={16} fill={post.isLiked ? 'currentColor' : 'none'} />
            <span>{post.likes} {post.likes === 1 ? 'Like' : 'Likes'}</span>
          </button>

          {/* Comments Count */}
          <button className="engagement-btn">
            <MessageSquare size={16} />
            <span>{post.commentsCount} Comments</span>
          </button>
        </div>

        {/* Bookmark Action */}
        <button 
          className={`engagement-btn ${post.isBookmarked ? 'bookmarked' : ''}`}
          onClick={() => onToggleBookmark(post.id)}
          title="Save/Bookmark Post"
        >
          <Bookmark size={16} fill={post.isBookmarked ? 'currentColor' : 'none'} />
          <span>Save</span>
        </button>
      </div>
    </article>
  );
}
