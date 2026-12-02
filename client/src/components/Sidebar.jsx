import React from 'react';
import { useAuth } from '../context/AuthContext';

export const Sidebar = ({
  activeFilter,
  onSelectFilter,
  selectedTag,
  onSelectTag,
  totalNotesCount,
  pinnedNotesCount,
  tagsWithCounts,
  onOpenCreate,
  theme,
  onToggleTheme,
}) => {
  const { user, logout } = useAuth();

  const getInitials = (name) => {
    if (!name) return 'U';
    return name
      .split(' ')
      .map((n) => n[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();
  };

  return (
    <aside className="sidebar">
      {/* Brand Header */}
      <div className="sidebar-header">
        <div className="brand-badge">
          <div className="brand-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
              <polyline points="10 9 9 9 8 9" />
            </svg>
          </div>
          <span>NotesFlow</span>
        </div>
      </div>

      {/* New Note Action */}
      <div className="sidebar-action">
        <button className="btn-new-note" onClick={onOpenCreate}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            <span>New Note</span>
          </div>
          <span className="kbd-badge">+N</span>
        </button>
      </div>

      {/* Navigation Sections */}
      <div className="sidebar-nav">
        <div>
          <div className="nav-section-title">Views</div>
          <ul className="nav-item-list">
            <li>
              <button
                className={`nav-btn ${activeFilter === 'all' && !selectedTag ? 'active' : ''}`}
                onClick={() => {
                  onSelectFilter('all');
                  onSelectTag('');
                }}
              >
                <div className="nav-btn-content">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="3" width="7" height="7" />
                    <rect x="14" y="3" width="7" height="7" />
                    <rect x="14" y="14" width="7" height="7" />
                    <rect x="3" y="14" width="7" height="7" />
                  </svg>
                  <span>All Notes</span>
                </div>
                <span className="count-pill">{totalNotesCount}</span>
              </button>
            </li>

            <li>
              <button
                className={`nav-btn ${activeFilter === 'pinned' && !selectedTag ? 'active' : ''}`}
                onClick={() => {
                  onSelectFilter('pinned');
                  onSelectTag('');
                }}
              >
                <div className="nav-btn-content">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                  <span>Pinned Notes</span>
                </div>
                <span className="count-pill">{pinnedNotesCount}</span>
              </button>
            </li>
          </ul>
        </div>

        {/* Dynamic Tags Navigation */}
        {tagsWithCounts && tagsWithCounts.length > 0 && (
          <div>
            <div className="nav-section-title">Tags</div>
            <ul className="nav-item-list">
              {tagsWithCounts.map(({ tag, count }) => (
                <li key={`nav-tag-${tag}`}>
                  <button
                    className={`nav-btn ${selectedTag === tag ? 'active' : ''}`}
                    onClick={() => {
                      onSelectTag(selectedTag === tag ? '' : tag);
                      onSelectFilter('all');
                    }}
                  >
                    <div className="nav-btn-content">
                      <span className="tag-dot" />
                      <span>#{tag}</span>
                    </div>
                    <span className="count-pill">{count}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Footer Profile & Controls */}
      <div className="sidebar-footer">
        <div className="user-snippet">
          <div className="avatar-sphere">{getInitials(user?.name)}</div>
          <div className="user-details">
            <span className="user-name">{user?.name || 'User'}</span>
            <span className="user-email">{user?.email}</span>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <button
            className="icon-action-btn"
            onClick={onToggleTheme}
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {theme === 'dark' ? (
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="5" />
                <line x1="12" y1="1" x2="12" y2="3" />
                <line x1="12" y1="21" x2="12" y2="23" />
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                <line x1="1" y1="12" x2="3" y2="12" />
                <line x1="21" y1="12" x2="23" y2="12" />
              </svg>
            ) : (
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </button>

          <button
            className="icon-action-btn"
            onClick={logout}
            title="Log Out"
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
          </button>
        </div>
      </div>
    </aside>
  );
};
