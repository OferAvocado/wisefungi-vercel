import { useTranslation } from 'react-i18next';
import { Globe, Search, ChevronDown, Share2, Link as LinkIcon, QrCode, X } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import ClearSearchButton from './ClearSearchButton';
import { closeOnEscape } from '../keyboard';
import { scrollBehavior } from '../motion';
import { LANGS, LANG_LABELS, homePath, isRtl, rememberLang } from '../seo/site';

export default function Header({ isSticky, searchQuery, setSearchQuery, onLogoClick, selectedMushroom }) {
  const { t, i18n } = useTranslation();
  const rawLang = i18n.language || 'he';
  const detectedLang = rawLang.split('-')[0].toLowerCase();
  const currentLang = LANGS.includes(detectedLang) ? detectedLang : 'en';
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const langSelectorRef = useRef(null);
  const searchInputRef = useRef(null);

  useEffect(() => {
    // Preload QR Code
    const img = new Image();
    img.src = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(window.location.href)}&bgcolor=ffffff&color=000000&ecc=H`;
  }, []);

  const changeLanguage = (code) => {
    rememberLang(code);
    i18n.changeLanguage(code);
    setIsLangOpen(false);
  };

  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    alert(t('labels.link_copied') || 'Link copied!');
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    if (!isLangOpen) return;
    const handler = (e) => {
      if (langSelectorRef.current && !langSelectorRef.current.contains(e.target)) {
        setIsLangOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    document.addEventListener('touchstart', handler);
    return () => {
      document.removeEventListener('mousedown', handler);
      document.removeEventListener('touchstart', handler);
    };
  }, [isLangOpen]);

  return (
    <>
    <header 
      inert={Boolean(selectedMushroom)} // the mushroom page covers it and has its own language button
      className={`header glass-panel ${isSticky ? 'sticky-header' : ''}`}
      style={selectedMushroom ? { position: 'fixed', top: 0, left: 0, right: 0, zIndex: 2000, background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(255,255,255,0.1)' } : {}}
    >
      <div className="header-content" style={selectedMushroom ? { flexDirection: isRtl(currentLang) ? 'row' : 'row-reverse' } : {}}>
        <div className="header-left">
          <a href={homePath(currentLang)} className="logo title-glow" style={{ cursor: 'pointer', textDecoration: 'none' }} onClick={(e) => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); onLogoClick?.(); window.scrollTo({ top: 0, behavior: scrollBehavior() }); }}>
            {t('title')}
          </a>
        </div>

        {!selectedMushroom && (
          <div className={`header-center sticky-search-wrap ${isSticky ? 'visible' : 'hidden'}`}>
            <div className="header-search">
              <Search size={18} className="search-icon" />
              <input 
                ref={searchInputRef}
                type="text" 
                className="header-search-input"
                placeholder={currentLang === 'he' ? 'חיפוש מידע' : t('labels.search_short')}
                aria-label={currentLang === 'he' ? 'חיפוש מידע' : t('labels.search_short')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery.length > 0 && (
                <ClearSearchButton inputRef={searchInputRef} onClear={() => setSearchQuery('')} />
              )}
            </div>
          </div>
        )}

        <div className="header-right nav-actions" style={{ display: 'flex', gap: '0.8rem', alignItems: 'center' }}>
          
          {!selectedMushroom && (
            <div className="share-selector" style={{ position: 'relative' }}>
              <button 
                onClick={() => { setShowShareModal(true); setIsLangOpen(false); }} 
                className="lang-btn" 
                aria-label={t('labels.share')}
                aria-haspopup="dialog"
                style={{ width: '42px', height: '42px', padding: '0', justifyContent: 'center' }}
              >
                <Share2 size={18} />
              </button>
            </div>
          )}

          <div className="lang-selector" ref={langSelectorRef} onKeyDown={(e) => closeOnEscape(e, isLangOpen, () => setIsLangOpen(false))}>
            <button 
              onClick={() => setIsLangOpen(prev => !prev)}
              className="lang-btn" 
              aria-label={`${t('labels.change_language')} ${currentLang.toUpperCase()}`}
              aria-expanded={isLangOpen}
              style={{ height: '42px' }}
            >
              <Globe size={18} />
              <span className="lang-text">{currentLang.toUpperCase()}</span>
              <ChevronDown size={14} className={`chevron ${isLangOpen ? 'rotate' : ''}`} />
            </button>

            {isLangOpen && (
              <div className="lang-dropdown animate-fade-in glass-panel">
                {LANGS.map((code) => (
                  <button 
                    key={code}
                    lang={code}
                    aria-current={currentLang === code ? 'true' : undefined}
                    className={`lang-option lang-option-${code} ${currentLang === code ? 'active' : ''}`}
                    onClick={() => changeLanguage(code)}
                  >
                    {LANG_LABELS[code]}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

    </header>

      {/* A native dialog keeps the keyboard inside, closes on Escape and returns the focus. */}
      {showShareModal && (
        <dialog ref={(el) => { if (el && !el.open) el.showModal(); }} aria-label={t('labels.share')} onClose={() => setShowShareModal(false)} style={{ width: '100vw', height: '100vh', maxWidth: 'none', maxHeight: 'none', border: 'none', color: 'inherit', position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(4, 10, 6, 0.7)', backdropFilter: 'blur(15px)', WebkitBackdropFilter: 'blur(15px)', zIndex: 99999, display: 'flex', alignItems: 'center', justifyContent: 'center' }} onClick={(e) => e.currentTarget.close()}>
          <div style={{ background: '#0a140c', padding: '2.5rem', borderRadius: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem', position: 'relative', minWidth: '320px', maxWidth: '90vw', border: '1px solid rgba(34, 197, 94, 0.3)', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.7), 0 0 30px rgba(34, 197, 94, 0.15)' }} onClick={e => e.stopPropagation()}>
            <button 
              onClick={(e) => e.currentTarget.closest('dialog').close()} 
              aria-label={t('labels.close')}
              style={{ 
                position: 'absolute', 
                top: '15px', 
                right: '15px', 
                background: 'rgba(255,255,255,0.05)', 
                border: '1px solid rgba(255,255,255,0.1)', 
                color: 'white', 
                borderRadius: '50%', 
                width: '32px', 
                height: '32px', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
              onMouseOver={e => {
                e.currentTarget.style.background = 'rgba(34, 197, 94, 0.2)';
                e.currentTarget.style.borderColor = 'rgba(34, 197, 94, 0.5)';
                e.currentTarget.style.color = '#4ade80';
              }}
              onMouseOut={e => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
                e.currentTarget.style.color = 'white';
              }}
            >
              <X size={18} />
            </button>
            
            <div style={{ position: 'relative', background: 'white', padding: '15px', borderRadius: '16px' }}>
              <img src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(window.location.href)}&bgcolor=ffffff&color=000000&ecc=H`} alt="QR Code" style={{ width: '200px', height: '200px', display: 'block' }} />
              <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '120px',
                height: '120px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                pointerEvents: 'none'
              }}>
                <svg 
                  viewBox="0 7.5 80 80" 
                  width="120" 
                  height="120" 
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path 
                    d="M40 25c-15 0-25 15-25 25 0 5 10 8 25 8s25-3 25-8c0-10-10-25-25-25zM32 58h16v12c0 3-16 3-16 0V58z" 
                    fill="#ffffff" 
                    stroke="#000000"
                    strokeWidth="1"
                    strokeLinejoin="round"
                    style={{ filter: 'drop-shadow(0 2px 4px rgba(0, 0, 0, 0.4))' }}
                  />
                </svg>
              </div>
            </div>

            <button 
              onClick={copyLink} 
              style={{ 
                background: 'rgba(34, 197, 94, 0.15)', 
                color: '#4ade80', 
                border: '1px solid rgba(34, 197, 94, 0.4)', 
                padding: '0.8rem 1.5rem', 
                borderRadius: '99px', 
                cursor: 'pointer', 
                fontWeight: 'bold', 
                display: 'flex', 
                alignItems: 'center', 
                gap: '0.5rem', 
                width: '100%', 
                justifyContent: 'center', 
                transition: 'all 0.2s' 
              }} 
              onMouseOver={e => {
                e.currentTarget.style.background = 'rgba(34, 197, 94, 0.25)';
                e.currentTarget.style.boxShadow = '0 0 15px rgba(34, 197, 94, 0.3)';
              }} 
              onMouseOut={e => {
                e.currentTarget.style.background = 'rgba(34, 197, 94, 0.15)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <LinkIcon size={18} /> {t('labels.copy_link') || 'Copy Link'}
            </button>
          </div>
        </dialog>
      )}
    </>
  );
}
