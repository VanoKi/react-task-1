import { renderHook } from '@testing-library/react';
import { useLocalStorage } from './useLocalStorage';
import { act } from 'react';

it('restores saved state from localStorage', () => {
  const key = 'test-key';
  const savedValue = ['Minsk'];
  localStorage.setItem(key, JSON.stringify(savedValue));

  const reducer = (_state: string[], action: string[]) => action;

  const { result } = renderHook(() => useLocalStorage(key, reducer, []));

  expect(result.current[0]).toEqual(savedValue);
});

it('uses the initial state when localStorage is empty', () => {
  const key = 'test-key';
  localStorage.clear();

  const reducer = (_state: string[], action: string[]) => action;

  const { result } = renderHook(() => useLocalStorage(key, reducer, ['Minsk']));

  expect(result.current[0]).toEqual(['Minsk']);
});

it('saves updated state to localStorage after dispatch', () => {
  const key = 'test-key';
  localStorage.clear();

  const reducer = (state: string[], action: string[]) => [...state, ...action];

  const { result } = renderHook(() => useLocalStorage(key, reducer, []));

  act(() => {
    result.current[1](['Minsk']);
  });

  expect(localStorage.getItem(key)).toBe(JSON.stringify(['Minsk']));
});
