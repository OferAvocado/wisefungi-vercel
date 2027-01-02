import React, { Suspense, lazy } from 'react';
import { useTranslation } from 'react-i18next';
import { mushroomPath, hyphenate, nameWidth, LANGS, isRtl } from '../seo/site';

// Admin tool: visitors never download it.
const CardEditor = lazy(() => import('../admin/HomeEditors').then((m) => ({ default: m.CardEditor })));

const BentoGrid = React.memo(function BentoGrid({ mushrooms, onSelect, editField }) {
  const { i18n } = useTranslation();
  const rawLang = (i18n.language || 'he').split('-')[0];
  const lang = LANGS.includes(rawLang) ? rawLang : 'en';

  return (
    <section id="bento-grid" className="bento-container" data-editable="bento-grid-section">
      <div className="bento-grid" data-editable="bento-grid-wrapper">
        {mushrooms.map((m) => (
          <div 
            key={m.id} 
            className={`bento-card ${m.id}`}
            data-editable={`card-${m.id}`}
            onClick={() => {
              if (editField) return;
              onSelect(m);
            }}
            style={{ 
              cursor: editField ? 'default' : 'pointer',
              position: 'relative',
              overflow: 'visible',
              direction: isRtl(lang) ? 'rtl' : 'ltr'
            }}
          >
            <div className="card-thumb-wrapper" data-editable={`card-img-${m.id}`}>
              <img src={m.image} alt={m.scientific_name ? `${m.name} (${m.scientific_name})` : m.name} className="card-thumb" />
            </div>
            
            <div className="card-content" data-editable={`card-content-${m.id}`}>
              {editField ? (
                <Suspense fallback={null}>
                  <CardEditor mushroom={m} set={(field, value) => editField(m.id, field, value)} />
                </Suspense>
              ) : (
                <>
                  <h2 className="card-title" style={{ '--name-width': nameWidth(m.name) }}>
                    <a
                      href={mushroomPath(lang, m.id)}
                      onClick={(e) => { if (!e.metaKey && !e.ctrlKey && !e.shiftKey) e.preventDefault(); else e.stopPropagation(); }}
                      style={{ color: 'inherit', textDecoration: 'none' }}
                      dangerouslySetInnerHTML={{ __html: hyphenate(m.name) }}
                    />
                  </h2>
                  <div className="card-subtitle" dangerouslySetInnerHTML={{ __html: m.subtitle ? m.subtitle.replace(/^(.*?)(<br\s*\/?>)(.*)$/si, '<b style="font-weight: 800; color: var(--mush-text, inherit);">$1</b><div class="fade-line"></div><span style="font-size: 0.95em; font-weight: 700; opacity: 1;">$3</span>') : '' }} />
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
});

export default BentoGrid;
