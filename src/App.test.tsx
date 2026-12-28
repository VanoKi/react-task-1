import { configureStore } from '@reduxjs/toolkit';
import { fireEvent, render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { App } from './App';
import { ThemeProvider } from './context/ThemeContext';
import { cartSlice } from './store/cartSlice';
import { store } from './store/store';

it('switches the app theme', () => {
  const testStore = configureStore({
    reducer: { cart: cartSlice.reducer },
  });

  render(
    <Provider store={testStore}>
      <ThemeProvider>
        <App />
      </ThemeProvider>
    </Provider>,
  );

  const themeSwitch = screen.getByRole('switch');

  expect(themeSwitch).not.toBeChecked();

  fireEvent.click(themeSwitch);

  expect(themeSwitch).toBeChecked();
  expect(document.documentElement.dataset.theme).toBe('dark');

  fireEvent.click(themeSwitch);

  expect(themeSwitch).not.toBeChecked();
  expect(document.documentElement.dataset.theme).toBe('light');
});
// Smoke test — proves the Vitest + RTL + jsdom + jest-dom setup works.
// Replace / expand with real behavior tests as you build the app (see docs/TASK.md, Feature 8).
describe('App', () => {
  it('renders the starting heading', () => {
    render(
      <Provider store={store}>
        <ThemeProvider>
          <App />
        </ThemeProvider>
      </Provider>,
    );
    expect(screen.getByRole('heading', { name: /mini-shop/iu })).toBeInTheDocument();
  });
});

it('throws when rendered without ThemeProvider', () => {
  expect(() => render(<App />)).toThrow('ThemeProvider is missing');
});
