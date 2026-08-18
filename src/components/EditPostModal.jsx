import React, { useState, useEffect } from 'react';
import { X, Save, Edit3 } from 'lucide-react';

/**
 * EditPostModal Component
 * Implements the UPDATE feature of CRUD.
 * Pre-fills post data in an overlay modal for editing.
 */
export default function EditPostModal({ post, onClose, onSaveUpdate }) {
  const [author, setAuthor] = useState('');
  const [handle, setHandle] = useState('');
  const [category, setCategory] = useState('Tech');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  useEffect(() => {
    if (post) {
      setAuthor(post.author || '');
      setHandle(post.handle || '');
      setCategory(post.category || 'Tech');
      setTitle(post.title || '');
      setContent(post.content || '');
      setImageUrl(post.image || '');
    }
  }, [post]);

  if (!post) return null;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!content.trim()) {
      alert('Post content body cannot be empty.');
      return;
    }

    const updatedPost = {
      ...post,
      author: author.trim() || post.author,
      handle: handle.trim() || post.handle,
      category: category,
      title: title.trim(),
      content: content.trim(),
      image: imageUrl.trim() || null
    };

    onSaveUpdate(updatedPost);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        {/* Modal Header */}
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <Edit3 size={22} color="var(--fb-blue)" />
            <h3 style={{ fontSize: '1.2rem', fontWeight: '700', color: 'var(--fb-text-main)' }}>Edit Post (Update)</h3>
          </div>
          <button className="btn-icon-only" onClick={onClose} aria-label="Close modal">
            <X size={20} />
          </button>
        </div>

        {/* Edit Form */}
        <form onSubmit={handleSubmit}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }} className="form-group">
            <div>
              <label className="form-label">Author Name</label>
              <input 
                type="text" 
                className="form-input" 
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
              />
            </div>
            <div>
              <label className="form-label">Handle</label>
              <input 
                type="text" 
                className="form-input" 
                value={handle}
                onChange={(e) => setHandle(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Topic / Category</label>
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

          <div className="form-group">
            <label className="form-label">Post Title</label>
            <input 
              type="text" 
              className="form-input" 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Post Content *</label>
            <textarea 
              className="form-textarea" 
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={4}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Image URL</label>
            <input 
              type="url" 
              className="form-input" 
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://..."
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' }}>
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              <Save size={16} /> Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
