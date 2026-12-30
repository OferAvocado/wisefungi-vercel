import { useTranslation } from 'react-i18next';

// Sits at the end of a search bar, opposite the magnifying glass.
// Looks like the close button of the accessibility menu (.accessibility-close-btn).
export default function ClearSearchButton({ inputRef, onClear }) {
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
      <span aria-hidden="true">&times;</span>
    </button>
  );
}
