// For a dropdown's wrapper: Escape closes it and returns the focus to its button.
export const closeOnEscape = (e, isOpen, close) => {
  if (e.key !== 'Escape' || !isOpen) return;
  e.stopPropagation();
  close();
  e.currentTarget.querySelector('[aria-expanded]')?.focus();
};
