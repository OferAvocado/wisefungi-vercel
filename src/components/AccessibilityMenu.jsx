import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Contrast, Droplet, Link2, MousePointer2, Pause, Type, UnfoldHorizontal } from 'lucide-react';
import { isRtl } from '../seo/site';

// Published in the accessibility statement, chosen by the site's owner.
const CONTACT_EMAIL = 'etsy.support.mush@gmail.com';

const TEXT_SIZES = [100, 125, 150, 175, 200];

// key in the saved settings, class on <html> and <body>, label, icon.
// content/guide.js applies the same settings on the guide pages.
const OPTIONS = [
  ['highContrast', 'acc-high-contrast', 'high_contrast', <Contrast key="i" size={20} aria-hidden="true" />],
  ['grayscale', 'acc-grayscale', 'grayscale', <Droplet key="i" size={20} aria-hidden="true" />],
  ['highlightLinks', 'acc-highlight-links', 'highlight_links', <Link2 key="i" size={20} aria-hidden="true" />],
  ['readableFont', 'acc-readable-font', 'readable_font', <Type key="i" size={20} aria-hidden="true" />],
  ['textSpacing', 'acc-text-spacing', 'text_spacing', <UnfoldHorizontal key="i" size={20} aria-hidden="true" />],
  ['stopAnimations', 'acc-stop-animations', 'stop_animations', <Pause key="i" size={20} aria-hidden="true" />],
  ['standardCursor', 'acc-standard-cursor', 'default_cursor', <MousePointer2 key="i" size={20} aria-hidden="true" />],
];

const STORAGE_KEY = 'acc_settings';
// Before 2026-12-30 every setting had a key of its own.
const OLD_KEYS = {
  highContrast: 'acc_highContrast',
  grayscale: 'acc_grayscale',
  readableFont: 'acc_readableFont',
  stopAnimations: 'acc_stopAnimations',
  standardCursor: 'acc_regularCursor',
};

function loadSettings() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved) || {};
    const old = {};
    for (const [name, key] of Object.entries(OLD_KEYS)) if (localStorage.getItem(key) === 'true') old[name] = true;
    if (localStorage.getItem('acc_largeText') === 'true') old.textSize = 125;
    return old;
  } catch {
    return {}; // storage is blocked
  }
}

const prefersReducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

export default function AccessibilityMenu() {
  const { t, i18n } = useTranslation();
  const dir = isRtl((i18n.language || 'he').split('-')[0]) ? 'rtl' : 'ltr';
  const [isOpen, setIsOpen] = useState(false);
  const [settings, setSettings] = useState(loadSettings);
  const [message, setMessage] = useState('');
  const widgetRef = useRef(null);
  const buttonRef = useRef(null);
  const panelRef = useRef(null);
  const statementRef = useRef(null);

  const textSize = TEXT_SIZES.includes(settings.textSize) ? settings.textSize : 100;
  // Until the visitor chooses, animations follow the setting of their device.
  const isOn = (name) => settings[name] ?? (name === 'stopAnimations' && prefersReducedMotion());

  useEffect(() => {
    const targets = [document.documentElement, document.body];
    const toggle = (className, on) => targets.forEach((el) => el.classList.toggle(className, Boolean(on)));
    for (const [name, className] of OPTIONS) toggle(className, isOn(name));
    toggle('acc-large-text', textSize > 100);
    document.documentElement.style.setProperty('--acc-text-size', `${textSize}%`);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch { /* storage is blocked: the settings last until the page closes */ }
  }, [settings]); // eslint-disable-line react-hooks/exhaustive-deps

  const close = () => {
    setIsOpen(false);
    buttonRef.current?.focus();
  };

  useEffect(() => {
    if (!isOpen) return;
    panelRef.current?.focus();
    const onPointerDown = (e) => {
      if (!widgetRef.current?.contains(e.target)) setIsOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [isOpen]);

  const change = (name, value) => {
    setMessage('');
    setSettings((prev) => ({ ...prev, [name]: value }));
  };
  const openStatement = () => {
    statementRef.current.showModal();
    // Start reading at the top, not at the first link further down.
    statementRef.current.querySelector('h2').focus();
  };
  const stepText = (step) => change('textSize', TEXT_SIZES[TEXT_SIZES.indexOf(textSize) + step] ?? textSize);

  return (
    <div
      className="accessibility-widget"
      ref={widgetRef}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && isOpen && !statementRef.current?.open) close();
      }}
      onBlur={(e) => {
        // The keyboard moved on to the page: do not leave the panel covering it.
        if (isOpen && e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setIsOpen(false);
      }}
    >
      <button
        type="button"
        ref={buttonRef}
        className="accessibility-btn"
        onClick={() => (isOpen ? close() : setIsOpen(true))}
        title={t('a11y.menu')}
        aria-label={t('a11y.menu')}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-controls={isOpen ? 'accessibility-panel' : undefined}
      >
        <img src="/accessibility-icon.png" alt="" />
      </button>

      {isOpen && (
        <div
          id="accessibility-panel"
          className="accessibility-panel"
          role="dialog"
          aria-labelledby="accessibility-title"
          tabIndex={-1}
          ref={panelRef}
          dir={dir}
        >
          <div className="accessibility-header">
            <h2 id="accessibility-title">{t('a11y.menu')}</h2>
            <button type="button" className="accessibility-close-btn" onClick={close} aria-label={t('a11y.close')} title={t('a11y.close')}>
              <span aria-hidden="true">&times;</span>
            </button>
          </div>

          <div className="accessibility-menu-list">
            <div className="accessibility-size" role="group" aria-label={t('a11y.text_size')}>
              <span className="accessibility-size-label">{t('a11y.text_size')}</span>
              {/* aria-disabled, not disabled: a disabled button would lose the keyboard focus */}
              <button type="button" aria-label={t('a11y.text_smaller')} title={t('a11y.text_smaller')} aria-disabled={textSize === TEXT_SIZES[0]} onClick={() => stepText(-1)}>
                <span aria-hidden="true">&minus;</span>
              </button>
              <output dir="ltr">{textSize}%</output>
              <button type="button" aria-label={t('a11y.text_larger')} title={t('a11y.text_larger')} aria-disabled={textSize === TEXT_SIZES.at(-1)} onClick={() => stepText(1)}>
                <span aria-hidden="true">+</span>
              </button>
            </div>

            {OPTIONS.map(([name, , label, icon]) => (
              <button
                type="button"
                key={name}
                role="switch"
                aria-checked={Boolean(isOn(name))}
                className={`accessibility-option-btn ${isOn(name) ? 'active' : ''}`}
                onClick={() => change(name, !isOn(name))}
              >
                {icon}
                <span className="accessibility-option-label">{t(`a11y.${label}`)}</span>
                <span className="accessibility-switch" aria-hidden="true" />
              </button>
            ))}
          </div>

          <div className="accessibility-actions">
            <button
              type="button"
              className="accessibility-reset-btn"
              onClick={() => {
                setSettings({});
                setMessage(t('a11y.reset_done'));
              }}
            >
              {t('a11y.reset')}
            </button>
            <button type="button" className="accessibility-statement-btn" aria-haspopup="dialog" onClick={openStatement}>
              {t('a11y.statement')}
            </button>
          </div>
          <p className="accessibility-message" role="status">{message}</p>
        </div>
      )}

      {/* showModal keeps the keyboard inside, closes on Escape and returns the focus. */}
      <dialog
        ref={statementRef}
        className="acc-statement-modal"
        dir={dir}
        aria-labelledby="acc-statement-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
      >
        <div className="acc-statement-body">
          <h2 id="acc-statement-title" tabIndex={-1} className="acc-statement-title">{t('a11y.statement')}</h2>
          <div className="acc-statement-content">
            <p>{t('a11y.statement_intro')}</p>
            <p>{t('a11y.statement_standard')}</p>
            <p><strong>{t('a11y.statement_done')}</strong> {t('a11y.statement_list')}</p>
            <p>{t('a11y.statement_contact')} <a href={`mailto:${CONTACT_EMAIL}`} dir="ltr">{CONTACT_EMAIL}</a></p>
          </div>
          <button type="button" className="acc-statement-close" onClick={() => statementRef.current?.close()}>{t('a11y.statement_close')}</button>
        </div>
      </dialog>
    </div>
  );
}
