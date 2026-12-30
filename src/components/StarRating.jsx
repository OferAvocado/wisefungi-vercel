import { useId } from 'react';
import { useTranslation } from 'react-i18next';

// Real radio buttons under the icons: arrow keys and screen readers work by themselves.
export default function StarRating({ value, onChange, label, renderIcon }) {
  const { t } = useTranslation();
  const name = useId();
  return (
    <div className="stars-rating" role="radiogroup" aria-label={label} style={{ display: 'flex', justifyContent: 'flex-start', gap: '0.2rem' }}>
      {[1, 2, 3, 4, 5].map((n) => (
        <label key={n} className={`star-icon-clickable ${value >= n ? 'active' : ''}`} style={{ display: 'inline-flex', alignItems: 'center' }}>
          <input type="radio" className="sr-only" name={name} checked={value === n} onChange={() => onChange(n)} aria-label={t('labels.rating_of', { n })} />
          {renderIcon(value >= n)}
        </label>
      ))}
    </div>
  );
}
