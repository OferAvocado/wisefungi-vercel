// CSS cannot stop a scroll that a script asked to be smooth.
export const scrollBehavior = () =>
  document.documentElement.classList.contains('acc-stop-animations') ? 'auto' : 'smooth';
