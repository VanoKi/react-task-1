import { act, render, screen } from '@testing-library/react';
import { useContext } from 'react';
import { ThemeContext, ThemeProvider } from './ThemeContext';

function ThemeProbe() {
  const value = useContext(ThemeContext);

  if (!value) return <p>Provider missing</p>;

  return (
    <>
      <p>Theme: {value.theme}</p>
      <button onClick={() => value.setTheme('dark')}>Set dark</button>
    </>
  );
}

it('starts with light theme and updates to dark', () => {
  render(
    <ThemeProvider>
      <ThemeProbe />
    </ThemeProvider>,
  );

  expect(screen.getByText('Theme: light')).toBeInTheDocument();
  expect(document.documentElement.dataset.theme).toBe('light');

  act(() => {
    screen.getByRole('button', { name: 'Set dark' }).click();
  });

  expect(screen.getByText('Theme: dark')).toBeInTheDocument();
  expect(document.documentElement.dataset.theme).toBe('dark');
});
