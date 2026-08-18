import React from 'react';
import { Search, SlidersHorizontal, LayoutGrid, List } from 'lucide-react';

/**
 * FeedControls Component
 * Provides news feed customization & tweaking tools:
 * 1. Search filter
 * 2. Category topic filtering
 * 3. Sorting (Latest, Oldest, Most Liked)
 * 4. View Mode toggle (Card vs Compact)
 */
export default function FeedControls({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  sortBy,
  onSortChange,
  viewMode,
  onViewModeChange
}) {
  const categories = ['All', 'Tech', 'Design', 'Lifestyle', 'Ideas'];

  return (
    <div className="card feed-controls-card">
      {/* Search Input Bar */}
      <div className="search-bar">
        <Search size={18} className="search-icon" />
        <input 
          type="text" 
          className="form-input search-input"
          placeholder="Search news feed by keywords, author, or content..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <div className="controls-flex-row">
        {/* Topic Filter Pills */}
        <div className="topic-pills">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`pill ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => onCategoryChange(cat)}
            >
              {cat === 'All' ? 'All Topics' : cat}
            </button>
          ))}
        </div>

        {/* Sorting Dropdown & View Mode Switcher */}
        <div className="view-controls">
          {/* Sort By Select */}
          <div className="sort-dropdown-container">
            <SlidersHorizontal size={14} color="var(--fb-text-muted)" />
            <select 
              className="form-select sort-select"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value)}
            >
              <option value="latest">Latest First</option>
              <option value="oldest">Oldest First</option>
              <option value="mostLiked">Most Liked</option>
            </select>
          </div>

          {/* Layout Switcher */}
          <div className="view-mode-group">
            <button 
              className={`view-mode-btn ${viewMode === 'card' ? 'active' : ''}`}
              onClick={() => onViewModeChange('card')}
              title="Full Card View"
              aria-label="Full Card View"
            >
              <LayoutGrid size={16} />
            </button>
            <button 
              className={`view-mode-btn ${viewMode === 'compact' ? 'active' : ''}`}
              onClick={() => onViewModeChange('compact')}
              title="Compact List View"
              aria-label="Compact List View"
            >
              <List size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
