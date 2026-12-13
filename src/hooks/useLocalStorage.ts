import { useEffect, useReducer } from 'react';

export function useLocalStorage<State, Action>(
  key: string,
  reducer: (state: State, action: Action) => State,
  initialState: State,
) {
  const init = (fallback: State): State => {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    try {
      return JSON.parse(raw) as State;
    } catch {
      return fallback;
    }
  };
  const [state, dispatch] = useReducer(reducer, initialState, init);
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(state));
  }, [key, state]);
  return [state, dispatch] as const;
}
