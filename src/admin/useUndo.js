import { useCallback, useReducer } from 'react';

const MERGE_MS = 900;

function reducer(state, action) {
  const { past, present, future } = state;
  switch (action.type) {
    case 'set': {
      const next = typeof action.value === 'function' ? action.value(present) : action.value;
      if (next === present) return state;
      // Typing in one field, or dragging one slider, is a single step back.
      const merge = action.tag && action.tag === state.tag && action.at - state.at < MERGE_MS;
      return { past: merge ? past : [...past, present].slice(-100), present: next, future: [], tag: action.tag, at: action.at };
    }
    case 'undo':
      return past.length ? { past: past.slice(0, -1), present: past.at(-1), future: [present, ...future] } : state;
    case 'redo':
      return future.length ? { past: [...past, present], present: future[0], future: future.slice(1) } : state;
    default:
      return { past: [], present: action.value, future: [] };
  }
}

export function useUndo(initial) {
  const [{ past, present, future }, dispatch] = useReducer(reducer, { past: [], present: initial, future: [] });
  return {
    value: present,
    set: useCallback((value, tag) => dispatch({ type: 'set', value, tag, at: Date.now() }), []),
    undo: useCallback(() => dispatch({ type: 'undo' }), []),
    redo: useCallback(() => dispatch({ type: 'redo' }), []),
    reset: useCallback((value) => dispatch({ type: 'reset', value }), []),
    canUndo: past.length > 0,
    canRedo: future.length > 0
  };
}
