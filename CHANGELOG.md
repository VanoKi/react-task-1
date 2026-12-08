# Decision log — Weather Dashboard (Task 1)

## 2026-12-08 — State tool for saved locations

- **Did:** Chose the state tool for the saved-locations collection before implementation.
- **Options considered:** `useState` or `useReducer`; considered familiarity, how per-item fetch status changes will be expressed, and how update logic can be tested. Reading: `docs/hooks.md` → Basic Hooks (`useState`) and Advanced Hooks (`useReducer`).
- **Decision & justification:** `useState`, because it is more familiar to me.
- **Concepts explained:** The task permits either tool for this collection; the choice should be justified and the update logic kept pure and testable.
- **TODO:** Decide the SearchBar state/props boundary before implementing it; later plan the reducer/state update tests.
