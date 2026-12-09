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

## 2026-12-08 — Search form state ownership

- **Did:** Chose where the in-progress city and units values will live.
- **Options considered:** Keep them inside `SearchBar` and send the submitted values to `App`, or keep them in `App` and pass values plus change handlers down; considered whether the parent needs the draft values before submission. Reading: `docs/hooks.md` → Basic Hooks (`useState`).
- **Decision & justification:** Keep the values in `SearchBar` so the parent is not overloaded with form state.
- **Concepts explained:** The parent can receive the submitted search data while the search component owns the draft input state.
- **TODO:** Implement the form in `SearchBar` and render the submitted result from `App`.

## 2026-12-08 — Initial SearchBar scaffold review

- **Did:** Reviewed the student's new `SearchBar.tsx` scaffold; no application code was changed.
- **Options considered:** Review focused on whether the file currently has a valid TypeScript/React component declaration and whether its name and props match the planned search responsibility.
- **Decision & justification:** Unresolved (not student's call) — this review identified compile blockers; no new design decision was reached.
- **Concepts explained:** Type-only imports, valid TypeScript prop types, and aligning a component's name/props with its responsibility.
- **TODO:** Student to correct the scaffold and send the updated file for review.
- **Skills used:** /composition-review

## 2026-12-08 — SearchBar re-check

- **Did:** Re-reviewed the updated `SearchBar.tsx`; the file still contains compile blockers and placeholder props.
- **Options considered:** Read-only review of the component's TypeScript declarations, props, and required search controls.
- **Decision & justification:** Unresolved (not student's call) — the implementation is not ready for a design review until the placeholders and type errors are corrected.
- **Concepts explained:** A TypeScript component needs a defined props type and a valid component declaration; the search form requires a city field, unit selector, and submit action.
- **TODO:** Student to finish the SearchBar scaffold, then request another review.
- **Skills used:** /composition-review

## 2026-12-08 — SearchBar type re-check

- **Did:** Re-checked `SearchBar.tsx` with Oxlint and the TypeScript build; no application code was changed.
- **Options considered:** Read-only check of the props declaration and destructuring against the agreed child-to-parent search callback.
- **Decision & justification:** Unresolved (not student's call) — the current props declaration does not yet express the planned callback.
- **Concepts explained:** A prop's declared name and type must match what the component destructures; TypeScript catches unknown names, while Oxlint catches unused variables.
- **TODO:** Define a typed callback prop for the submitted city and units, destructure that same prop, and use it in the form submit handler.
- **Skills used:** /composition-review

## 2026-12-08 — SearchBar declaration review

- **Did:** Reviewed the student's latest function declaration; no application code was changed.
- **Options considered:** Findings-only review of the type declaration and function parameter syntax against the chosen no-`FC` style.
- **Decision & justification:** Unresolved (not student's call) — the current declarations are incomplete and do not yet implement the agreed callback prop.
- **Concepts explained:** Type aliases use assignment syntax; function parameters need a variable name with a type annotation; an interface can describe component props.
- **TODO:** Student to correct the type declaration and parameter annotation, then send the component again.
- **Skills used:** /composition-review

## 2026-12-08 — Parent callbacks

- **Did:** Explained how a child component can invoke a function supplied by its parent; no application code was changed.
- **Options considered:** Not a design-choice step; used a small unrelated parent/child example to explain callback flow.
- **Decision & justification:** Unresolved (not student's call) — explanation only; the student has not yet described the concept back.
- **Concepts explained:** A parent can create a function, pass it to a child as a prop, and the child can call it with data; the function runs in the parent's scope.
- **TODO:** Student to restate the callback flow in their own words.
- **Skills used:** /explain

## 2026-12-08 — Search request ownership

- **Did:** Chose which component owns the weather request and current search result.
- **Options considered:** `SearchBar` performs the request and sends the result upward, or `SearchBar` sends submitted input upward and `App` performs the request; considered component responsibilities, result ownership, and where request loading/error state belongs. Reading: `docs/TASK.md` → Features 3 and 6; `docs/hooks.md` → `useEffect`.
- **Decision & justification:** `App` owns the request and result because I think components should stay simple and not contain logic.
- **Concepts explained:** The search form can own its draft input while passing submitted data to the parent; the parent can own fetching and rendering the current result.
- **TODO:** Clarify why the callback payload is grouped into one object before implementing the prop contract.

## 2026-12-08 — Search callback payload

- **Did:** Chose the shape of the data `SearchBar` sends to its parent on submit.
- **Options considered:** Pass city and units as separate arguments, or group them in one object; considered how clearly each value is identified and whether argument order can be mixed up.
- **Decision & justification:** Pass one object because then their order cannot be confused.
- **Concepts explained:** Named object properties identify values independently of their position in a function call.
- **TODO:** Student to define the callback prop and submit data using this shape.

## 2026-12-08 — Default units selection

- **Did:** Chose the initial units value for the search form.
- **Options considered:** Initialize the selector to `metric` or `imperial`; considered which unit system should be selected when the dashboard first opens.
- **Decision & justification:** `metric`.
- **Concepts explained:** The selected units belong to the controlled form state and will be passed with the city on submit.
- **TODO:** Student to add the `useState` value and the two radio options.

## 2026-12-08 — Units selector control

- **Did:** Chose the control style for switching between metric and imperial units.
- **Options considered:** Two radio options styled as a segmented switch, or one checkbox/toggle; considered the desired visual interaction and how the control expresses a two-way choice.
- **Decision & justification:** Use a checkbox because the student wants a single switch control.
- **Concepts explained:** The stored value remains `metric` or `imperial`; the checkbox's checked state can map to one of those values.
- **TODO:** Student to implement the controlled checkbox and decide which checked state corresponds to imperial.
