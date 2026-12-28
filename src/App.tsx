import { useContext } from 'react';
import { Cart } from './components/Cart';
import { Catalog } from './components/Catalog';
import { ThemeContext } from './context/ThemeContext';

/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to build the
 * whole Mini-shop here — read docs/TASK.md, plan the approach with your assistant, and
 * build it in small, understood steps. Replace this component as you go, and
 * record each decision in CHANGELOG.md.
 */
export function App() {
  const themeContext = useContext(ThemeContext);
  if (themeContext === null) {
    throw new Error('ThemeProvider is missing');
  }

  return (
    <main>
      <h1>Mini-shop</h1>

      <label className="theme-switch">
        <span>Theme</span>
        <input
          type="checkbox"
          role="switch"
          checked={themeContext.theme === 'dark'}
          aria-checked={themeContext.theme === 'dark'}
          onChange={(event) =>
            themeContext.setTheme(event.currentTarget.checked ? 'dark' : 'light')
          }
        />
        <span className="theme-switch-track" aria-hidden="true" />
      </label>

      <div className="catalog-layout">
        <Catalog />
        <Cart />
      </div>
    </main>
  );
}
