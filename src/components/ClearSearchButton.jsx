import { useTranslation } from 'react-i18next';
import { X } from 'lucide-react';

// Sits at the end of a search bar, opposite the magnifying glass.
export default function ClearSearchButton({ inputRef, onClear, size = 18 }) {
  const { t } = useTranslation();

  return (
    <button
      type="button"
      className="search-clear-btn"
      aria-label={t('labels.search_clear')}
      title={t('labels.search_clear')}
      onClick={() => {
        onClear();
        inputRef.current?.focus();
      }}
    >
      <X size={size} aria-hidden="true" />
    </button>
  );
}
