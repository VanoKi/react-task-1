# Decision log — Weather Dashboard (Task 1)

## 2026-12-08 — State tool for saved locations

- **Did:** Chose the state tool for the saved-locations collection before implementation.
- **Options considered:** `useState` or `useReducer`; considered familiarity, how per-item fetch status changes will be expressed, and how update logic can be tested. Reading: `docs/hooks.md` → Basic Hooks (`useState`) and Advanced Hooks (`useReducer`).
- **Decision & justification:** `useState`, because it is more familiar to me.
- **Concepts explained:** The task permits either tool for this collection; the choice should be justified and the update logic kept pure and testable.
- **TODO:** Decide the SearchBar state/props boundary before implementing it; later plan the reducer/state update tests.

## 2026-12-08 — Search result ownership

- **Did:** Planned the search flow so the parent receives the submitted search data and renders the result.
- **Options considered:** Render the search result inside `SearchBar` or pass the submitted search data to the parent for rendering; considered which component owns the result display.
- **Decision & justification:** The parent will receive the search data and render the result, because it needs that data to draw the result.
- **Concepts explained:** Child-to-parent communication can pass submitted data upward through a callback; this is separate from deciding where the form's in-progress state lives.
- **TODO:** Decide whether `city` and `units` state live in `SearchBar` or `App` before implementing the form.
