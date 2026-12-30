import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Search } from 'lucide-react';
import ClearSearchButton from './ClearSearchButton';
import { scrollBehavior } from '../motion';

export default function Hero({ searchQuery, setSearchQuery, isSticky, suggestions, uiContent, setUiContent, isGlobalEditing }) {
  const { t } = useTranslation();
  const inputRef = useRef(null);

  // Find the first suggestion that starts with the current query for inline autocomplete
  const firstMatch = suggestions.find(s => s.toLowerCase().startsWith(searchQuery.toLowerCase()));
  const ghostText = firstMatch && searchQuery.length > 0 ? firstMatch.slice(searchQuery.length) : '';

  // Tab accepts the completion once; after that it moves on, so the keyboard is never stuck here.
  const handleKeyDown = (e) => {
    if (e.key === 'Tab' && !e.shiftKey && ghostText) {
      e.preventDefault();
      setSearchQuery(firstMatch);
    }
  };

  const getT = (key) => uiContent && uiContent[key] ? uiContent[key] : t(key);

  return (
    <section className="hero" data-editable="hero-section">
      <div className="hero-content" data-editable="hero-content">
        {isGlobalEditing ? (
          <>
            <input 
              className="admin-edit-input hero-title title-glow"
              style={{ textAlign: 'center', width: '100%', maxWidth: '800px', marginBottom: '1rem', background: 'rgba(255,255,255,0.1)' }}
              value={uiContent?.hero_title || t('hero_title') || ''}
              onChange={(e) => setUiContent({ ...uiContent, hero_title: e.target.value })}
            />
            <textarea 
              className="admin-edit-textarea hero-subtitle"
              style={{ textAlign: 'center', width: '100%', maxWidth: '800px', minHeight: '80px', background: 'rgba(255,255,255,0.05)' }}
              value={uiContent?.hero_subtitle || t('subtitle') || ''}
              onChange={(e) => setUiContent({ ...uiContent, hero_subtitle: e.target.value })}
            />
          </>
        ) : (
          <>
            <h1 className="hero-title title-glow" data-editable="hero-title">{getT('hero_title')}</h1>
            <p className="hero-subtitle" data-editable="hero-subtitle">{getT('hero_subtitle') === getT('hero_subtitle') /* wait wait, fallback is subtitle */ ? (uiContent?.hero_subtitle || t('subtitle')) : ''}</p>
          </>
        )}
      </div>

      <div className="search-section animate-fade-in">
        <div className="search-container glass-panel hero-search-star">
          <button
            type="button"
            onClick={() => {
              const grid = document.getElementById('bento-grid');
              if (grid) {
                grid.scrollIntoView({ behavior: scrollBehavior() });
              }
            }}
            className="search-submit-btn"
            aria-label={t('labels.search_short')}
            style={{
              background: 'none',
              border: 'none',
              padding: 0,
              margin: 0,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              outline: 'none',
            }}
          >
            <Search size={22} className="search-icon" />
          </button>
          <div className="input-wrapper">
            {isGlobalEditing ? (
              <input 
                type="text" 
                className="search-input"
                style={{ background: 'rgba(255,255,255,0.1)', borderRadius: '12px' }}
                value={uiContent?.search_placeholder || t('labels.search_placeholder') || ''}
                onChange={(e) => setUiContent({ ...uiContent, search_placeholder: e.target.value })}
              />
            ) : (
              <input 
                ref={inputRef}
                type="text" 
                className="search-input"
                placeholder={uiContent?.search_placeholder || t('labels.search_placeholder')}
                aria-label={uiContent?.search_placeholder || t('labels.search_placeholder')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={handleKeyDown}
              />
            )}
            {!isGlobalEditing && ghostText && (
              <span className="ghost-text" aria-hidden="true">
                <span className="query-part">{searchQuery}</span>
                <span className="complete-part">{ghostText}</span>
              </span>
            )}
          </div>
          {!isGlobalEditing && searchQuery.length > 0 && (
            <ClearSearchButton inputRef={inputRef} onClear={() => setSearchQuery('')} />
          )}
        </div>

        <div className="completions-container">
          {!isGlobalEditing && suggestions.length > 0 && searchQuery.length > 0 && (
            <div className="suggestions-row">
              {suggestions.map((s, idx) => (
                <button 
                  key={idx} 
                  className="completion-tag"
                  onClick={() => setSearchQuery(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
      <div className="ambient-glow"></div>
    </section>
  );
}
