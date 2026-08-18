import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import CreatePostForm from './components/CreatePostForm';
import FeedControls from './components/FeedControls';
import PostCard from './components/PostCard';
import EditPostModal from './components/EditPostModal';
import AuthModal from './components/AuthModal';

import { INITIAL_POSTS, INITIAL_USERS } from './data/initialPosts';
import { Newspaper } from 'lucide-react';

const POSTS_STORAGE_KEY = 'social_app_posts_v1';
const USERS_STORAGE_KEY = 'social_app_users_v1';
const SESSION_STORAGE_KEY = 'social_app_session_v1';

export default function App() {
  // --------------------------------------------------------------------------
  // STATE MANAGEMENT (Array Storage & LocalStorage Sync)
  // --------------------------------------------------------------------------
  
  // 1. Registered Users Array State
  const [users, setUsers] = useState(() => {
    try {
      const savedUsers = localStorage.getItem(USERS_STORAGE_KEY);
      if (savedUsers) {
        const parsed = JSON.parse(savedUsers);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.error('Error loading users:', e);
    }
    return INITIAL_USERS;
  });

  // 2. Current User Session State
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const savedSession = localStorage.getItem(SESSION_STORAGE_KEY);
      if (savedSession) {
        return JSON.parse(savedSession);
      }
    } catch (e) {
      console.error('Error loading session:', e);
    }
    // Default logged in demo user
    return INITIAL_USERS[0] || null;
  });

  // 3. Posts Array State
  const [posts, setPosts] = useState(() => {
    try {
      const savedPosts = localStorage.getItem(POSTS_STORAGE_KEY);
      if (savedPosts) {
        const parsed = JSON.parse(savedPosts);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.error('Error loading posts:', e);
    }
    return INITIAL_POSTS;
  });

  // 4. Feed Filter & Layout States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('latest');
  const [viewMode, setViewMode] = useState('card'); // 'card' or 'compact'

  // 5. Modal States
  const [editingPost, setEditingPost] = useState(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState('login');

  // Sync users to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
    } catch (e) {
      console.error('Error saving users:', e);
    }
  }, [users]);

  // Sync session to localStorage
  useEffect(() => {
    try {
      if (currentUser) {
        localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(currentUser));
      } else {
        localStorage.removeItem(SESSION_STORAGE_KEY);
      }
    } catch (e) {
      console.error('Error saving session:', e);
    }
  }, [currentUser]);

  // Sync posts to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(POSTS_STORAGE_KEY, JSON.stringify(posts));
    } catch (e) {
      console.error('Error saving posts:', e);
    }
  }, [posts]);

  // --------------------------------------------------------------------------
  // AUTH HANDLERS
  // --------------------------------------------------------------------------

  const handleOpenAuth = (mode = 'login') => {
    if (mode === 'logout') {
      if (window.confirm('Are you sure you want to log out?')) {
        setCurrentUser(null);
      }
      return;
    }
    setAuthMode(mode);
    setShowAuthModal(true);
  };

  const handleLoginSuccess = (user) => {
    setCurrentUser(user);
    setShowAuthModal(false);
  };

  const handleRegisterSuccess = (newUser) => {
    setUsers((prevUsers) => [newUser, ...prevUsers]);
    setCurrentUser(newUser);
    setShowAuthModal(false);
  };

  // --------------------------------------------------------------------------
  // CRUD HANDLERS (Create, Read, Update, Delete)
  // --------------------------------------------------------------------------

  // CREATE: Add new post to array
  const handleCreatePost = (newPost) => {
    setPosts((prevPosts) => [newPost, ...prevPosts]);
  };

  // UPDATE: Modify post in array by ID
  const handleUpdatePost = (updatedPost) => {
    setPosts((prevPosts) =>
      prevPosts.map((p) => (p.id === updatedPost.id ? updatedPost : p))
    );
  };

  // DELETE: Remove post from array by ID
  const handleDeletePost = (postId) => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      setPosts((prevPosts) => prevPosts.filter((p) => p.id !== postId));
    }
  };

  // TOGGLE LIKE
  const handleToggleLike = (postId) => {
    setPosts((prevPosts) =>
      prevPosts.map((p) => {
        if (p.id === postId) {
          const isLiked = !p.isLiked;
          return {
            ...p,
            isLiked,
            likes: isLiked ? p.likes + 1 : Math.max(0, p.likes - 1)
          };
        }
        return p;
      })
    );
  };

  // TOGGLE BOOKMARK
  const handleToggleBookmark = (postId) => {
    setPosts((prevPosts) =>
      prevPosts.map((p) => (p.id === postId ? { ...p, isBookmarked: !p.isBookmarked } : p))
    );
  };

  // --------------------------------------------------------------------------
  // FEED FILTERING & SORTING LOGIC
  // --------------------------------------------------------------------------
  const filteredAndSortedPosts = posts
    .filter((post) => {
      // Filter by Category
      const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;

      // Filter by Search Query
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        post.author.toLowerCase().includes(q) ||
        post.handle.toLowerCase().includes(q) ||
        (post.title && post.title.toLowerCase().includes(q)) ||
        post.content.toLowerCase().includes(q);

      return matchesCategory && matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === 'oldest') {
        return a.timestampMs - b.timestampMs;
      } else if (sortBy === 'mostLiked') {
        return b.likes - a.likes;
      } else {
        // 'latest' default
        return b.timestampMs - a.timestampMs;
      }
    });

  return (
    <div className="app-container">
      {/* Top Navbar */}
      <Navbar 
        postCount={posts.length} 
        currentUser={currentUser}
        onOpenAuth={handleOpenAuth}
      />

      {/* Main Grid Layout */}
      <main className="main-layout-container">
        {/* Left Column: Create Post Form */}
        <aside>
          <CreatePostForm 
            currentUser={currentUser}
            onCreatePost={handleCreatePost}
            onOpenAuth={handleOpenAuth}
          />
        </aside>

        {/* Right Column: Feed Controls & Posts List */}
        <section>
          <FeedControls 
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            sortBy={sortBy}
            onSortChange={setSortBy}
            viewMode={viewMode}
            onViewModeChange={setViewMode}
          />

          {/* Posts Feed (READ) */}
          <div className="post-list-container">
            {filteredAndSortedPosts.length > 0 ? (
              filteredAndSortedPosts.map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  viewMode={viewMode}
                  currentUser={currentUser}
                  onToggleLike={handleToggleLike}
                  onToggleBookmark={handleToggleBookmark}
                  onEdit={(postToEdit) => setEditingPost(postToEdit)}
                  onDelete={handleDeletePost}
                />
              ))
            ) : (
              <div className="card empty-feed">
                <Newspaper className="empty-feed-icon" />
                <h3 style={{ fontSize: '1.1rem', marginBottom: '0.4rem', color: 'var(--fb-text-main)' }}>
                  No posts found
                </h3>
                <p style={{ fontSize: '0.875rem' }}>
                  Try adjusting your search query or choosing another topic category.
                </p>
              </div>
            )}
          </div>
        </section>
      </main>

      {/* UPDATE Post Modal */}
      {editingPost && (
        <EditPostModal 
          post={editingPost}
          onClose={() => setEditingPost(null)}
          onSaveUpdate={handleUpdatePost}
        />
      )}

      {/* Authentication Modal (Login / Register) */}
      <AuthModal
        isOpen={showAuthModal}
        initialMode={authMode}
        users={users}
        onClose={() => setShowAuthModal(false)}
        onLoginSuccess={handleLoginSuccess}
        onRegisterSuccess={handleRegisterSuccess}
      />
    </div>
  );
}
