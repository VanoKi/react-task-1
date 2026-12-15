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

## 2026-12-09 — Extract units toggle component

- **Did:** Student decided to extract the units toggle from `SearchBar` into its own component.
- **Options considered:** Keep toggle markup and behavior inside `SearchBar`, or extract a dedicated component; considered component responsibility and reuse. Reading: `docs/TASK.md` → Feature 2; `docs/hooks.md` → `useState`.
- **Decision & justification:** Extract into a separate component; justification not yet stated.
- **Concepts explained:** The component boundary should make clear which component owns the selected units state.
- **TODO:** Decide whether the toggle owns its state or receives `units` and a change callback from `SearchBar`, and give a one-line reason.

## 2026-12-09 — Units state ownership

- **Did:** Chose which component owns the selected units after extracting the toggle.
- **Options considered:** Toggle owns its own state, or `SearchBar` owns state and passes the value/change callback to the toggle; considered where the selected value is needed when submitting a search. Reading: `docs/TASK.md` → Feature 2; `docs/hooks.md` → `useState`.
- **Decision & justification:** `SearchBar` owns the selected units. Justification still to be stated by the student.
- **Concepts explained:** A child control can display a value and report changes while the parent keeps the source of truth.
- **TODO:** Student to give a one-line reason, then define the toggle's props and implement the component.

## 2026-12-09 — Units state ownership justification

- **Did:** Recorded the reason `SearchBar` owns the units selection while the toggle is a separate component.
- **Options considered:** Keep state in the toggle or keep it in `SearchBar`; considered which component needs the value when submitting the search.
- **Decision & justification:** Keep units in `SearchBar` because it sends the search request data onward to its parent.
- **Concepts explained:** The parent form can own the value used for submission while a child toggle renders and updates it.
- **TODO:** Define the toggle component props (`units` and a change callback) and build it in a small step.

## 2026-12-09 — Component-local CSS structure

- **Did:** Chose where the units toggle's CSS will live.
- **Options considered:** A shared stylesheet or a dedicated directory and stylesheet for each component; considered whether styles are component-specific and how the project should be organized as it grows.
- **Decision & justification:** Use a directory per component and a separate CSS file for each component.
- **Concepts explained:** A component can import its own plain CSS file; styles can be colocated with the component they affect.
- **TODO:** Student to create the toggle component and its directory-local CSS file.

## 2026-12-10 — Units flow architecture (open)

- **Did:** Considered whether the units toggle should notify `App` directly or update `SearchBar`, which then submits search data to `App`.
- **Options considered:** Send every units change to `App`, or keep the current selection in `SearchBar` and send it with the city when search is submitted; considered whether changing units should immediately trigger a request or only affect the next search. Reading: `docs/TASK.md` → Feature 2 and search behavior.
- **Decision & justification:** Unresolved (not student's call) — student raised the design question; choice not yet made.
- **Concepts explained:** Data can be lifted to a common owner, or a child can report changes to its direct parent; submit timing affects whether a change causes a request.
- **TODO:** Student to choose whether selecting units alone triggers a search, or units are submitted with the city when the user presses Search.

## 2026-12-10 — Units apply on search submit

- **Did:** Chose when a units change affects weather requests.
- **Options considered:** Trigger a request immediately when units change, or apply the selected units on the next explicit Search submit; considered user intent and whether a toggle should initiate network work. Reading: `docs/TASK.md` → Feature 2 and search behavior.
- **Decision & justification:** Defer applying units until Search is pressed; changing units alone does not trigger a request. Student chose to keep the current design for now.
- **Concepts explained:** `SearchBar` can retain draft units and submit them with the city as one search action.
- **TODO:** Define the `onSearch` callback payload as an object containing city and units before implementing submit behavior.

## 2026-12-10 — Toggle label follows selected units

- **Did:** Confirmed the display mapping for the switch label.
- **Options considered:** Show `Metric` or `Imperial` based on the boolean toggle state; checked the existing default (`metric`) and current mapping (`true` selects metric).
- **Decision & justification:** `true`/default displays `Metric`; `false` displays `Imperial`, consistent with the existing default units.
- **Concepts explained:** A label can be derived from the same boolean value used to represent the toggle's selected state.
- **TODO:** Student to add the conditional label inside `Switcher`; global background behavior remains a separate future decision.

## 2026-12-10 — SearchBar state rerender note

- **Did:** Explained that updating `units` in `SearchBar` causes React to render the component again, and suggested ways to describe that during development.
- **Options considered:** A code comment, a console message, or describing it as React re-rendering after state changes; considered whether the note is temporary debugging output or lasting documentation.
- **Decision & justification:** Unresolved (not student's call) — asked for suggestions; no preferred form chosen yet.
- **Concepts explained:** `setUnits` schedules a re-render; the updated state is available on the following render.
- **TODO:** Student to choose whether the note should be temporary console output or a comment, then remove temporary debug output before completion.

## 2026-12-10 — Extract city input component

- **Did:** Student chose to make the city input a separate component.
- **Options considered:** Keep the input in `SearchBar` or extract a dedicated component; considered component responsibilities and whether it needs its own behavior or styling.
- **Decision & justification:** Extract the input into a separate component; justification not yet stated.
- **Concepts explained:** A controlled input's state should live where the submitted city is needed; an extracted input can receive a value and change callback from its parent.
- **TODO:** Clarify why extraction is useful here and decide whether `SearchBar` owns the city state or the input component does, before implementation.

## 2026-12-10 — Empty city input behavior

- **Did:** Chose what the search form does when the city field is empty.
- **Options considered:** Show a validation message, do not submit silently, or disable Search while the field is empty; considered the desired user feedback and preventing invalid searches.
- **Decision & justification:** Disable the Search button when the input is empty.
- **Concepts explained:** A disabled submit control can prevent an empty search from being submitted; whitespace-only input may need normalization before checking emptiness.
- **TODO:** Clarify trimming and allowed city characters, then implement the controlled submit payload to `App`.

## 2026-12-10 — Weather API choice

- **Did:** Chose the weather data API for the dashboard.
- **Options considered:** Open-Meteo (no key) or another free public API / local mock, as allowed by `docs/TASK.md`.
- **Decision & justification:** Use Open-Meteo for city geocoding and weather data.
- **Concepts explained:** Open-Meteo geocoding resolves a city name to coordinates; the forecast request then uses coordinates and selected measurement units.
- **TODO:** Define the search submit payload and display it in `App` before implementing network requests.

## 2026-12-10 — Centralize shared types

- **Did:** Decided to move shared types out of component files into a separate types file.
- **Options considered:** Keep types near each component, create one shared `src/types.ts`, or group them in a domain-specific types module; considered discoverability and avoiding scattered shared declarations.
- **Decision & justification:** Centralize types in a separate file because the student wants them gathered rather than scattered across files.
- **Concepts explained:** Shared types can be imported with `import type` from a dedicated module.
- **TODO:** Choose the file organization (`src/types.ts` or a domain subfolder) and move the existing city-search and units types there.

## 2026-12-10 — Search form data flow verified

- **Did:** Student verified that submitting the form passes the trimmed city and selected units to `App`, then clears the input.
- **Options considered:** Manual browser check of the submit path after connecting `SearchBar` to `App`.
- **Decision & justification:** Confirmed working by the student.
- **Concepts explained:** Controlled input state, submit handling, parent callback data flow, and resetting the input after submit.
- **TODO:** Disable Search when `city.trim()` is empty; remove temporary console diagnostics.

## 2026-12-10 — Disable empty city search

- **Did:** Disabled the Search button when the trimmed city input is empty.
- **Options considered:** Allow submit and handle empty input in the submit handler, show an error, or disable the button based on `city.trim()`; considered preventing blank and whitespace-only searches before submission.
- **Decision & justification:** Disable Search for an empty trimmed value; student manually verified empty, whitespace-only, and non-empty input behavior.
- **Concepts explained:** `trim()` removes leading/trailing whitespace; a boolean expression can drive the button's `disabled` prop.
- **TODO:** Remove temporary debug console logs and continue toward Open-Meteo search.

## 2026-12-10 — Initial weather result fields

- **Did:** Chose the minimum information to display for a successful city search.
- **Options considered:** Show city and temperature only, or include additional weather details; considered keeping the first result view focused and small.
- **Decision & justification:** Display the city and temperature.
- **Concepts explained:** The result UI can start with the fields the user needs to see, while API records may contain more data internally.
- **TODO:** Read the Open-Meteo Geocoding API response shape before implementing the lookup.

## 2026-12-10 — Multiple geocoding matches

- **Did:** Chose how to handle multiple matching locations from Open-Meteo geocoding.
- **Options considered:** Automatically use the first match, or present all matches for user selection; considered simplicity versus disambiguating cities with the same name. The task does not prescribe this behavior.
- **Decision & justification:** Use the first match because it is simpler.
- **Concepts explained:** Geocoding may return a list of locations; selecting the first result is a deliberate simplification.
- **TODO:** Next, define where request/loading/error state belongs and how the lookup is triggered through `useEffect`.

## 2026-12-10 — Geocoding no-match message

- **Did:** Chose the user-facing message when Open-Meteo geocoding returns no matching locations.
- **Options considered:** “Город не найден. Проверьте название и попробуйте снова.” or “Не удалось найти этот город. Попробуйте уточнить название или страну.”; considered brevity and guidance for retrying.
- **Decision & justification:** Use “Город не найден. Проверьте название и попробуйте снова.” Student selected the first, shorter option.
- **Concepts explained:** A successful HTTP response with an empty `results` list is a no-match case, distinct from a network/server failure.
- **TODO:** Next, decide where search/loading/error state will live and how the fetch will be triggered through `useEffect`.

## 2026-12-10 — Initial fetch logic location

- **Did:** Chose where the initial weather-search effect will live first.
- **Options considered:** Keep the effect in `App` or extract it into a custom hook now; considered keeping the current flow easy to follow versus extracting reusable stateful logic. Reading: `docs/hooks.md` → `useEffect` and Custom Hooks.
- **Decision & justification:** Start with the effect in `App`, then likely extract it into a custom hook later.
- **Concepts explained:** `useEffect` performs external synchronization and supports cleanup; a custom hook can later package stateful logic for reuse.
- **TODO:** Identify the search request state that should trigger the effect, then define loading/error/result state before implementing the fetch.

## 2026-12-10 — Search request state triggers effect

- **Did:** Confirmed the submitted search object in `App` will be the state that triggers the weather effect.
- **Options considered:** Trigger the effect from the submitted `{ city, units }` object or introduce a separate trigger state; considered which state represents a real search request and avoids unrelated effect runs.
- **Decision & justification:** Use the submitted search object as the effect trigger; student agreed.
- **Concepts explained:** Updating request state in `onSearch` causes a render; an effect depending on that state can react to submitted searches.
- **TODO:** Define explicit loading, error, and weather-result state before adding the effect implementation.

## 2026-12-10 — Current search request state shape

- **Did:** Chose separate state variables for the current weather result, loading flag, and error message in `App`.
- **Options considered:** Three separate `useState` values or one state object/discriminated request status; considered ease of understanding and coordinating request UI states. Reading: `docs/TASK.md` → Features 3 and 6; `docs/hooks.md` → `useState` and `useEffect`.
- **Decision & justification:** Use three separate states because this is clearer to the student.
- **Concepts explained:** `useReducer` is optional for the saved-locations collection with per-item fetch lifecycle; it is not required for the initial weather search. Network effects are a separate requirement.
- **TODO:** Define the weather-result data shape, then add the three `useState` declarations in `App` before implementing the effect.

## 2026-12-10 — Current weather result data shape

- **Did:** Chose which fields the current weather result should retain.
- **Options considered:** Store only city and temperature for the first display, or retain city, coordinates, selected units, and temperature so the result can support the saved-location requirements; considered immediate display needs versus later saving needs. Reading: `docs/TASK.md` → Features 3 and 4.
- **Decision & justification:** Retain city, coordinates, units, and temperature because those fields will be needed for the saved location.
- **Concepts explained:** Display fields and the full result model can differ; keeping coordinates allows later refetch by location.
- **TODO:** Define the current weather result type and corresponding result/loading/error states in `App`.

## 2026-12-10 — Inspect API response before modeling it

- **Did:** Chose to make and inspect an API request before defining the final weather result type or building the card.
- **Options considered:** Define the result model from the docs first, or inspect a real response and then model the fields actually used; considered learning from the concrete response before choosing types.
- **Decision & justification:** Inspect the request result first, then define types and the card.
- **Concepts explained:** API response structure can be inspected before creating a TypeScript model; the app's fetch still needs to follow the task's `useEffect` requirement.
- **TODO:** Start with the Open-Meteo geocoding request and inspect its response; then define the matching type and proceed to weather data.

## 2026-12-10 — Inspect app request before finalizing API types

- **Did:** Corrected the implementation order for the Open-Meteo integration.
- **Options considered:** Finalize response types before making an in-app request, or first make the request from the app and inspect its output, then finalize types and the card.
- **Decision & justification:** Make the app request first; the student expected to inspect the actual response before writing the types.
- **Concepts explained:** Types should describe the response fields the app actually reads; the earlier manual browser examples were for understanding the API, not a substitute for seeing the app request.
- **TODO:** Add only the initial geocoding request in `App` through `useEffect` and inspect its response before revisiting type definitions.

## 2026-12-11 — Ignore stale geocoding responses

- **Did:** Chose the cleanup strategy for the initial geocoding effect.
- **Options considered:** Abort an in-flight request with `AbortController`, or let it finish and ignore its response when the effect is stale; considered cancellation versus a simpler validity flag. Reading: `docs/TASK.md` → Feature 6; React `useEffect` docs → Fetching data with Effects.
- **Decision & justification:** Ignore stale responses rather than abort the request.
- **Concepts explained:** Effect cleanup can mark its request as obsolete; the async continuation checks that marker before using the response.
- **TODO:** Implement the geocoding effect with a local ignore flag and inspect the response; then define types from the fields actually used.

## 2026-12-11 — Geocoding response inspected in app

- **Did:** Ran the app's Open-Meteo geocoding request for Minsk and inspected the returned results.
- **Options considered:** Inspect the complete response or focus on the first match; the earlier decision was to use the first match.
- **Decision & justification:** Confirmed the first result contains the city name and coordinates needed for the forecast lookup.
- **Concepts explained:** Geocoding returns a list; each result provides a name, latitude, and longitude.
- **TODO:** Update the TypeScript response type to match the observed JSON, then use the first result coordinates in the forecast request.

## 2026-12-11 — Store the current weather result as an object

- **Did:** Chose to store the successful search result as an object in React state for display and later saving.
- **Options considered:** Store only the temperature, or retain the city, coordinates, units, and temperature required by the saved-location model in `docs/TASK.md` → Feature 4.
- **Decision & justification:** Store the object because the task requires those fields for saved locations.
- **Concepts explained:** The result can be passed to a paragraph now and to a weather card later.
- **TODO:** Define the current result type/state and populate it after the forecast response.

## 2026-12-11 — Defer refactoring the search effect

- **Did:** Discussed splitting the large search effect into smaller responsibilities.
- **Options considered:** Extract API request functions, separate state handling, or keep the current flow temporarily; considered readability and keeping each change understandable.
- **Decision & justification:** Deferred by student — the student is unsure which piece to extract and wants to return to the refactor later.
- **Concepts explained:** An effect can orchestrate a request flow while helper functions or a custom hook hold reusable logic.
- **TODO:** Revisit the effect refactor later; for now, take one small step the student can explain.

## 2026-12-11 — Unit switch triggers a new weather request

- **Did:** Chose the behavior when changing units after a search.
- **Options considered:** Convert the displayed value locally, or send a new request using the newly selected units; considered whether the displayed result should come from the API in the selected unit.
- **Decision & justification:** Trigger a new request when the switch changes, because the student wants the displayed information refreshed from the API.
- **Concepts explained:** An effect can rerun when a dependency changes; the current request effect depends on submitted search data, while the switch currently keeps units inside `SearchBar`.
- **TODO:** Decide how the selected units should reach the effect and change its trigger without making city submission unexpectedly repeat.

## 2026-12-11 — Defer refetching when units change

- **Did:** Revisited whether changing the units switch after a search should trigger another weather request.
- **Options considered:** Lift units to `App` and trigger a new fetch on each switch change, or keep units local to `SearchBar` and apply them on the next Search submit; compared extra state/data-flow complexity with the assignment's stated behavior.
- **Decision & justification:** Deferred by student — revisit the optional automatic refetch behavior later; for now, follow the assignment's explicit search-submit flow.
- **Concepts explained:** The task requires selected units to apply to a search, but does not require an automatic refetch when the switch changes afterward.
- **TODO:** Continue implementing required task features; revisit automatic refetch only if desired.

## 2026-12-11 — Remember theme toggle idea

- **Did:** Recorded that the units switch may later also control the site's theme.
- **Options considered:** Keep the switch limited to units, or revisit its state ownership and connect the same control to theme behavior later; this is a future enhancement rather than a Task 1 requirement.
- **Decision & justification:** Deferred by student — revisit connecting the switch to theme changes later.
- **Concepts explained:** One control can influence more than one app behavior, but the state and meaning should be revisited when implementing the theme.
- **TODO:** Return to theme-toggle behavior after required task features are complete.

## 2026-12-11 — Extract weather result card

- **Did:** Chose to begin App decomposition by extracting the weather result display into a `WeatherCard` component.
- **Options considered:** Extract visible result JSX, extract request functions, or move request/state logic into a custom hook; considered which responsibility to isolate first. Reading: `docs/TASK.md` → Technical Requirements, component decomposition.
- **Decision & justification:** Extract the weather card first; student selected this as the next manageable step.
- **Concepts explained:** A presentational component receives result data via props; request state can remain in `App` for now.
- **TODO:** Student to create the component file and draft its props/rendered fields; review before wiring it into `App`.

## 2026-12-12 — Choose useReducer for saved locations

- **Did:** Chose the state tool for the saved-locations collection.
- **Options considered:** `useState` with separate update handlers, or `useReducer` with explicit actions; considered add/remove/refetch transitions, per-location loading and error status, and keeping update logic pure and testable. Reading: `docs/hooks.md` → Basic Hooks (`useState`) and Advanced Hooks (`useReducer`); `docs/TASK.md` → Feature 4.
- **Decision & justification:** Use `useReducer` because the student wants to challenge themselves and learn it.
- **Concepts explained:** A reducer receives current state and an action, then returns the next state; React applies it through `dispatch`.
- **TODO:** After the current weather-card step, define saved-location actions and state transitions before implementing the reducer.

## 2026-12-12 — Consider a shared weather-fetching hook

- **Did:** Connected the task's initial search and per-location refetch requirements to the current large effect.
- **Options considered:** Keep separate effects/flows in `App` and saved-location items, or extract shared fetching orchestration into a custom hook; considered avoiding duplicated request logic while supporting two callers. Reading: `docs/TASK.md` → Features 3, 4, and 6; `docs/hooks.md` → Custom Hooks.
- **Decision & justification:** Unresolved (not student's call) — the student proposed extracting the effect to serve both search and saved-city refetch, but has not yet chosen the hook's inputs/outputs or boundary.
- **Concepts explained:** A custom hook can share React state/effect logic between components; a plain API function can share request logic without owning state.
- **TODO:** Before implementation, compare a shared hook with a shared API function and decide what state each caller needs to own.

## 2026-12-12 — Extract request functions only

- **Did:** Chose the first scope for breaking up the large effect.
- **Options considered:** Extract only the API request functions, or also move effect/state orchestration into a custom hook; considered keeping the refactor incremental and understandable.
- **Decision & justification:** Extract request functions only for now; revisit broader hook extraction later.
- **Concepts explained:** Plain async functions can be reused by multiple effect owners; React state/effects can remain where they are.
- **TODO:** Start with one request function, preserving current behavior, then review before extracting the next.

## 2026-12-12 — Automatically add searched cities

- **Did:** Chose the behavior for adding successful searches to the saved-locations list.
- **Options considered:** Add every successful search automatically, or require a separate Save action; considered the desired search-to-list flow and the task's requirement to add the current result to the list. Reading: `docs/TASK.md` → Feature 4.
- **Decision & justification:** Automatically add every city that is searched, because the student wants each viewed city to appear in the list.
- **Concepts explained:** The current weather result can be converted into a `SavedLocation` after the forecast succeeds; the collection can then be updated through the chosen reducer.
- **TODO:** Define how automatic additions interact with duplicate searches, then decide the reducer action payload and dispatch point.

## 2026-12-12 — Move repeated searches to the top

- **Did:** Chose ordering and duplicate behavior for automatically saved searches.
- **Options considered:** Keep duplicates, update an existing item in place, or remove the old item and add a fresh one at the top; considered list recency and avoiding duplicate city entries.
- **Decision & justification:** On each search, place that city at the top; if it is already present, remove its old entry and add the new result at the top.
- **Concepts explained:** The reducer can implement this as one atomic list update: filter any matching entry, then prepend the new result.
- **TODO:** Decide what defines a duplicate (same city name or same coordinates) before implementing the reducer action.

## 2026-12-12 — Identify duplicate saved cities by name

- **Did:** Chose the duplicate matching rule for new search results.
- **Options considered:** Compare city names or compare coordinates; considered matching the user's searched city despite possible geocoding differences.
- **Decision & justification:** Compare by city name.
- **Concepts explained:** The reducer's add/update action can remove an existing matching name before prepending the latest result.
- **TODO:** Define whether name matching should ignore capitalization and surrounding whitespace before coding the reducer.

## 2026-12-12 — Normalize names for duplicate matching

- **Did:** Chose case- and whitespace-insensitive matching for saved city names.
- **Options considered:** Compare names exactly, or normalize capitalization and surrounding whitespace before comparing; considered treating obvious spelling-format variants as the same city.
- **Decision & justification:** Normalize capitalization and trim surrounding whitespace when matching; student agreed.
- **Concepts explained:** Normalize both names before comparison, while preserving the original display name in the saved item.
- **TODO:** Add the reducer action that replaces a matching saved item and places the new result at the top.

## 2026-12-12 — Require matching name and location for duplicate removal

- **Did:** Refined the duplicate rule for automatic saved searches.
- **Options considered:** Remove an old entry by normalized name alone, or only when both the API-returned name and location match; considered avoiding deletion when two different places share a city name.
- **Decision & justification:** Remove the prior entry only if both the API city name and location match; otherwise retain both entries.
- **Concepts explained:** A location can be distinguished by comparing both its name and geographic coordinates; the exact location comparison still needs clarification.
- **TODO:** Clarify what counts as the same location (exact coordinates or a distance tolerance) before implementing matching.

## 2026-12-12 — Add country to weather card wishlist

- **Did:** Recorded a future enhancement to show the country's name in the weather card.
- **Options considered:** Keep the card to current fields or later add country from the geocoder response; considered the student's desired additional location context.
- **Decision & justification:** Deferred by student — return later to include the country in the weather card.
- **Concepts explained:** The geocoder response includes country data, which may need to be carried through the result type to the card.
- **TODO:** Add country to the result type, API mapping, and card when revisiting UI enhancements.

## 2026-12-12 — Expand forecast response for saved-location data

- **Did:** Chose how to obtain the weather fields required by `SavedLocation` when a search succeeds.
- **Options considered:** Extend the existing forecast request/response data or derive/save fields from the current result; considered the required Celsius temperature, weather code, fetch time, and selected-unit display. Reading: `docs/TASK.md` → Feature 4.
- **Decision & justification:** Extend the existing request so its result includes the fields needed for the saved location.
- **Concepts explained:** Open-Meteo's `current` parameter can request multiple current fields; the result model for display and the stored weather shape may differ.
- **TODO:** Inspect the forecast API fields and decide how to preserve selected-unit display while storing `tempC`, `code`, and `fetchedAt`.

## 2026-12-12 — Keep API temperature in Celsius

- **Did:** Chose the temperature unit used by the forecast request and saved data.
- **Options considered:** Always request Celsius and convert for Fahrenheit display, or request selected units and convert Fahrenheit to Celsius when saving; considered the saved model's `tempC` field and where conversion should happen.
- **Decision & justification:** Choose Celsius for the API result and convert only when displaying Fahrenheit; student selected option A.
- **Concepts explained:** Store one canonical temperature value in Celsius, then derive the display value for the selected units.
- **TODO:** Adjust the forecast request to always ask for Celsius, keep `tempC` for storage, and derive Fahrenheit only in the presentation layer.

## 2026-12-12 — Convert selected-unit result when saving

- **Did:** Clarified how the current-search temperature and the saved-location `tempC` field will coexist.
- **Options considered:** Always request Celsius and convert for Fahrenheit display, or request in selected units and convert to Celsius when constructing the saved record; considered Feature 3's selected-unit fetch and Feature 4's fixed Celsius storage field.
- **Decision & justification:** Fetch in the selected units for the current result; when saving, check the selected unit and convert Fahrenheit to Celsius as needed.
- **Concepts explained:** The display result and persisted weather cache can use different representations; unit conversion belongs at the boundary where building `SavedLocation`.
- **TODO:** Implement the selected-unit forecast result and, on automatic list insertion, convert its temperature to `tempC` and attach `code` and `fetchedAt`.

## 2026-12-12 — Exact-coordinate duplicate matching

- **Did:** Finalized what counts as the same location when replacing an existing saved search.
- **Options considered:** Treat coordinates as matching only when latitude and longitude are exactly equal, or allow a small geographic tolerance; considered exact API result identity versus minor coordinate variation.
- **Decision & justification:** Require exact equality for both coordinates, in addition to the API city name.
- **Concepts explained:** Duplicate detection will compare the API-returned name and both coordinates; the latest matching result is prepended after filtering the previous entry.
- **TODO:** Define reducer state/action types and implement add behavior with this matching rule.

## 2026-12-13 — Keep saved-list reducer state in App

- **Did:** Chose which component owns the saved-locations `useReducer` state.
- **Options considered:** Call `useReducer` in `App`, or in a dedicated saved-locations container; considered where the search result and list actions need to meet.
- **Decision & justification:** `App`; justification not stated.
- **Concepts explained:** The component calling `useReducer` owns the state and dispatch; the reducer itself can live in a separate module.
- **TODO:** Define the reducer's initial state and first action before wiring dispatch to successful search.

## 2026-12-13 — Prioritize saved-location removal and refetch

- **Did:** Set the next implementation order for saved-location behavior.
- **Options considered:** Finish Celsius conversion, duplicate replacement, removal, refetch, and persistence in the earlier planned order, or prioritize removal/refetch first and return to the other work afterward; considered the student's immediate learning focus.
- **Decision & justification:** Work on remove and per-location refetch now; revisit Celsius conversion, duplicate comparison, and localStorage afterward.
- **Concepts explained:** Removal dispatches a reducer action from a list item; refetch needs per-item lifecycle status and an effect as required by `docs/TASK.md` → Features 4 and 6.
- **TODO:** Implement removal first, then per-item refetch; afterward return to deferred conversion, duplicate matching, and `useLocalStorage`.

## 2026-12-13 — Place refetch action on each weather card

- **Did:** Chose to put an individual weather refresh button on each saved location card.
- **Options considered:** Individual refresh per card or one shared list refresh; checked `docs/TASK.md` → Feature 4, which requires refetching each item individually.
- **Decision & justification:** Put refresh on every city card, because each city's weather should be refreshed separately.
- **Concepts explained:** The card action will need to identify which saved location should be refetched.
- **TODO:** Decide how a card click identifies a location and triggers its fetch lifecycle through `useEffect`.

## 2026-12-13 — Use one weather-fetch flow

- **Did:** Chose one effect-driven flow for fetching weather for both newly searched and previously saved locations.
- **Options considered:** Keep the new-city weather request separate from saved-city refetch, or have one effect process locations marked `loading`; considered whether both kinds of requests can share the same per-location lifecycle. Reading: `docs/TASK.md` → Features 3, 4, and 6; `docs/hooks.md` → `useEffect`.
- **Decision & justification:** Use one shared flow; the student proposed that the effect process all locations with `loading` status and that new locations enter the list with that status.
- **Concepts explained:** A state change can signal an effect to start a request; the result then updates the matching list item.
- **TODO:** Adjust the new-city search path to create a loading location, then have the effect fetch and update that location.

## 2026-12-13 — Persist reducer state through a custom hook

- **Did:** Chose to keep the saved-locations collection on `useReducer` while adding localStorage persistence through a custom hook.
- **Options considered:** Use a simple `useLocalStorage` hook backed by `useState`, or let the custom hook wrap the existing reducer and persist its state; considered preserving the reducer work already completed and the hook's reuse boundary. Reading: `docs/hooks.md` → Custom Hooks and Advanced Hooks (`useReducer`).
- **Decision & justification:** Keep `useReducer` because the student has already built the collection around it and wants to use that work.
- **Concepts explained:** A custom hook can call React hooks internally and return the same state/dispatch pair to its component.
- **TODO:** Define the hook's arguments and return value, then move reducer initialization and localStorage synchronization into it.

## 2026-12-13 — Connect localStorage reducer hook

- **Did:** Added `useLocalStorage` to initialize reducer state from localStorage, persist updates, and replaced the direct `useReducer` call in `App` with the hook.
- **Options considered:** Keep reducer state in `App` and split persistence logic, or wrap the existing reducer in the custom hook; followed the student's recorded choice to preserve `useReducer`.
- **Decision & justification:** Keep `useReducer` because the student had already built the collection around it and wanted to use that work.
- **Concepts explained:** The hook reads a stored JSON value through the `useReducer` initializer and writes state changes in an effect.
- **TODO:** Manually verify that saved locations remain after reloading the app; add hook tests later.

## 2026-12-13 — Clear search error after finding a city

- **Did:** Chose when to clear the global search error after a previous city lookup failed.
- **Options considered:** Clear when a new search starts, or clear only after geocoding confirms a valid city; considered whether the old error should remain visible until a successful lookup.
- **Decision & justification:** Clear the error after the city is found, as the student specified.
- **Concepts explained:** React state keeps the previous error until code explicitly updates it; a valid search must clear that state.
- **TODO:** Add `setError(null)` after the not-found early return in the search effect, then verify invalid search followed by valid search.
- **Skills used:** /debug-coach

## 2026-12-13 — Clear stale search error on successful lookup

- **Did:** Cleared the prior search error after geocoding found a valid city; verified invalid search followed by valid search clears the message without a reload.
- **Options considered:** Clear on search start or only after a valid city is found; the latter was chosen.
- **Decision & justification:** Clear after the city is found, as the student specified.
- **Concepts explained:** Error state persists across renders until explicitly changed; a successful lookup must clear it.
- **TODO:** None for this issue.
- **Skills used:** /debug-coach

## 2026-12-13 — Defer duplicate replacement enhancement

- **Did:** Lowered the priority of replacing duplicate saved cities because duplicate replacement is not required by the task specification.
- **Options considered:** Implement the previously selected exact-location duplicate replacement now, or defer it and focus on required task features.
- **Decision & justification:** Deferred by student — duplicate replacement is not required by the assignment, so it is lower priority.
- **Concepts explained:** Optional enhancements can wait until required task features are complete.
- **TODO:** Revisit duplicate replacement only after required task features are implemented.

## 2026-12-13 — Ignore stale weather responses

- **Did:** Chose to ignore stale weather responses rather than abort the network requests.
- **Options considered:** Abort each request with `AbortController`, or let requests finish and ignore their results when stale; considered which cleanup behavior is easier for the student to understand with multiple saved locations. Reading: `docs/hooks.md` → Basic Hooks (`useEffect`); `docs/TASK.md` → Feature 6.
- **Decision & justification:** Choose ignoring stale responses because the student said this approach is easier to understand.
- **Concepts explained:** Cleanup runs when effect dependencies change as well as on unmount; the weather effect depends on the collection it updates, so request results must be coordinated with that lifecycle.
- **TODO:** Adjust weather-result handling so the effect can check staleness before dispatching outcomes and avoid duplicate requests.

## 2026-12-14 — Split request effects into two hooks

- **Did:** Chose to extract the city-search effect and weather-loading effect into separate custom hooks.
- **Options considered:** Keep effects in `App`, combine them in one hook, or use one hook per effect; considered whether each hook should have one focused responsibility. Reading: `docs/hooks.md` → Custom Hooks.
- **Decision & justification:** Use two hooks because each should perform one action: find a city or fetch its weather.
- **Concepts explained:** Custom hooks can encapsulate effect logic while exposing needed state and callbacks to a component.
- **TODO:** Decide the interface of the city-search hook, then extract that effect in a small step.

## 2026-12-14 — Center page content in a 1000px container

- **Did:** Chose a centered page content container with a maximum width of 1000px.
- **Options considered:** Choose a maximum container width based on keeping content readable on wide screens.
- **Decision & justification:** Use 1000px so the content does not stretch too wide on large screens.
- **Concepts explained:** A maximum-width centered container constrains page content while allowing responsive width on smaller screens.
- **TODO:** Add the base layout CSS and check it at desktop and narrow viewport widths.

## 2026-12-14 — Convert weather codes for display

- **Did:** Chose to keep the numeric weather code from the API and convert it to a human-readable description for display.
- **Options considered:** Store a description instead of the code, or retain the code and map it when displaying; considered preserving the API value for later use.
- **Decision & justification:** Keep and receive the code as now, then transform it for display.
- **Concepts explained:** Open-Meteo returns WMO numeric weather codes; the app can map those codes to descriptions.
- **TODO:** Decide where the code-to-description mapping should live and what to show for an unrecognized code.

## 2026-12-14 — Put weather-code mapping in a utility module

- **Did:** Chose a separate utility module that accepts a weather code and returns its display description.
- **Options considered:** Keep mapping in `WeatherCard` or place it in a separate utility module; considered whether conversion is presentation-specific or reusable.
- **Decision & justification:** Use a separate utility module and pass the code to it.
- **Concepts explained:** A small mapping utility can isolate translation from numeric API codes to readable labels.
- **TODO:** Choose the fallback description for codes missing from the mapping, then implement the utility and use it in the card.

## 2026-12-14 — Use blank fallback for unknown weather codes

- **Did:** Chose an empty string as the display value when a weather code has no matching description.
- **Options considered:** Show a generic label, show the numeric code, or show an empty string for unknown codes.
- **Decision & justification:** Use an empty string, as the student selected.
- **Concepts explained:** A mapping function should define behavior for codes not found in its lookup table.
- **TODO:** Implement the mapping utility and call it from `WeatherCard`.

## 2026-12-14 — Keep CSS files in one styles directory

- **Did:** Chose to store styles in one shared directory rather than alongside each component.
- **Options considered:** Keep CSS next to components or collect CSS in one styles directory; considered whether a centralized file layout is easier for the student to navigate.
- **Decision & justification:** Keep styles in one place because styles scattered across project folders seem less maintainable to the student.
- **Concepts explained:** CSS organization can be component-local or centralized; either can work, and the choice should fit the project's scale and navigation preferences.
- **TODO:** Create a styles directory and add the App layout stylesheet there.

## 2026-12-14 — Show saved city cards in a scrollable horizontal strip

- **Did:** Chose a horizontally scrollable strip for browsing saved city cards.
- **Options considered:** Show cards in a grid/list, a one-at-a-time carousel with controls, or a horizontally scrollable strip.
- **Decision & justification:** Use a scrollable strip, as the student selected.
- **Concepts explained:** A scrollable strip can display multiple saved cards while allowing horizontal navigation.
- **TODO:** Decide card width/gap and whether scrolling should be touch/trackpad only or include visible controls; then add layout styles.

## 2026-12-14 — Set city card width near 300px

- **Did:** Chose a fixed card width of approximately 300px for the horizontal strip.
- **Options considered:** Fixed card width or width responsive to viewport; considered how many cards should fit and consistent card sizing.
- **Decision & justification:** Use fixed width, around 300px, as selected by the student.
- **Concepts explained:** In a horizontal flex row, fixed-width items can be kept from shrinking so the container scrolls.
- **TODO:** Add width and non-shrinking behavior to cards, with a gap between them; check the strip at narrow and wide viewport sizes.

## 2026-12-14 — Use a gray background for weather cards

- **Did:** Chose a gray card background inspired by Codewars.
- **Options considered:** Choose a card background color that contrasts with the page while keeping text readable.
- **Decision & justification:** Gray, like Codewars, as the student selected.
- **Concepts explained:** Card background color can visually separate each saved location from the page.
- **TODO:** Choose the corner radius and title emphasis, then add card styles.

## 2026-12-14 — Use 8px card corner radius

- **Did:** Chose an 8px border radius for weather cards as the initial styling.
- **Options considered:** A subtle 8px radius or a more prominent 16px radius.
- **Decision & justification:** Start with 8px, as the student selected.
- **Concepts explained:** `border-radius` controls how rounded an element's corners appear.
- **TODO:** Decide how to emphasize the city name; then style the card background, radius, and title.

## 2026-12-14 — Emphasize city name in weather card

- **Did:** Chose to make the city name both larger and bolder than surrounding card text.
- **Options considered:** Increase font size and weight, or change only the weight.
- **Decision & justification:** Make it larger and bolder, as the student selected.
- **Concepts explained:** Semantic heading markup can carry the visual emphasis for a card title.
- **TODO:** Add a semantic heading for the city name if needed, then style the gray background, 8px radius, spacing, and emphasized title.

## 2026-12-14 — Scope Error Boundary to each weather card

- **Did:** Chose to place an Error Boundary around each individual weather card.
- **Options considered:** Place one boundary around the whole application, around the saved-locations list, or around each card; considered how much working UI should remain visible after a render error.
- **Decision & justification:** Show the error only in place of the card that failed, because other cards may still be displaying correctly.
- **Concepts explained:** An Error Boundary replaces only its descendant subtree with fallback UI.
- **TODO:** Decide the fallback message/recovery control and how the task's test-trigger button will exercise the boundary; then implement and verify.

## 2026-12-14 — Add retry control to card fallback

- **Did:** Chose for the card Error Boundary fallback to show an error message and a retry button.
- **Options considered:** Show only a message or include a recovery control in the fallback.
- **Decision & justification:** Include a retry button, as the student selected.
- **Concepts explained:** Error Boundary fallback is the alternate UI shown after a descendant render error; recovery typically resets the boundary state before rendering again.
- **TODO:** Decide where the required test-trigger button belongs; implementation should reset the boundary and trigger the selected weather refetch so the fallback can clear and the card can recover.

## 2026-12-14 — Make card fallback retry weather

- **Did:** Chose for the fallback retry button to request the card's weather again.
- **Options considered:** Reset the Error Boundary only, or retry the weather request; considered what the user expects from a retry control on a weather card.
- **Decision & justification:** Retry the weather request, as the student selected.
- **Concepts explained:** An Error Boundary remains in its fallback until reset; retrying weather alone does not clear the boundary's error state.
- **TODO:** Decide where the required test-trigger button belongs; wire retry to both resetting the boundary and refetching the card.

## 2026-12-14 — Put Error Boundary test trigger in each card

- **Did:** Chose to place a test-trigger button inside each weather card.
- **Options considered:** Put the demonstration button near the search area or inside each weather card.
- **Decision & justification:** Put it inside each card, as the student selected.
- **Concepts explained:** Error Boundaries catch errors thrown during descendant rendering, not directly inside event handlers; a test button needs to trigger a render-time error in a child.
- **TODO:** Implement the class Error Boundary, per-card fallback with reset/refetch behavior, and a per-card test trigger; verify the error is logged.

## 2026-12-14 — Verify per-card Error Boundary behavior

- **Did:** Manually triggered the test error; the affected card was replaced by fallback, the other page content remained, and retry restored the card with a weather refetch.
- **Options considered:** Verify the fallback and recovery in the browser against the selected per-card boundary design.
- **Decision & justification:** The student confirmed the observed behavior matches the intended result.
- **Concepts explained:** The console error is expected for this deliberate test because `componentDidCatch` logs caught errors, as required by the task.
- **TODO:** Begin the testing strategy decision, then add tests for the reducer, hook, and user-visible component behavior with mocked network calls.

## 2026-12-14 — Mock API functions with Vitest

- **Did:** Chose Vitest `vi.mock` for replacing API functions in tests.
- **Options considered:** Mock imported API functions directly with Vitest or intercept HTTP requests with MSW; considered whether tests should focus on component reactions to request results or exercise the HTTP boundary.
- **Decision & justification:** Use `vi.mock` to test how components react to request results.
- **Concepts explained:** Direct function mocks isolate UI behavior from the network and avoid real external calls.
- **TODO:** Choose the first test target and behavior; then build tests incrementally, covering reducer, hook, and component behavior to reach the specified coverage.

## 2026-12-14 — Test reducer, components, then persistence hook

- **Did:** Chose to cover the required test areas sequentially: reducer, user-visible components, then `useLocalStorage`.
- **Options considered:** Choose one test area to start with from the reducer, components, or persistence hook; the student chose to do all in sequence.
- **Decision & justification:** All are required, so proceed through them one at a time.
- **Concepts explained:** Tests should assert observable results for representative behavior in each required layer.
- **TODO:** Start with a reducer test for `ADD_SAVED_LOCATION`, then cover other actions and move to components and the hook.

## 2026-12-14 — Show search result before saving it

- **Did:** Corrected the workflow requirement: search should fetch and display a current result first; the user decides whether to add it to saved locations.
- **Options considered:** Automatically add each successful search to saved locations, or show it as a temporary result with an explicit save action; checked Feature 3 and Feature 4 in `docs/TASK.md`.
- **Decision & justification:** Show the result first and save only after the user chooses, so searching does not automatically add every city to the list.
- **Concepts explained:** Search-result state and persisted saved-location state represent different stages of the user flow.
- **TODO:** Represent the temporary result separately from saved locations and make the reused card show the appropriate action; then refactor the fetch flow before continuing tests.

## 2026-12-14 — Reuse WeatherCard for the search preview

- **Did:** Chose to reuse `WeatherCard` for both the temporary search result and saved locations.
- **Options considered:** Reuse `WeatherCard` with mode-specific actions or create a separate preview component.
- **Decision & justification:** Chose reuse; justification still owed because the student selected an option without stating why.
- **Concepts explained:** A shared component can render the same weather presentation while receiving different actions for preview and saved states.
- **TODO:** Decide how the card distinguishes preview from saved mode, then make the search result flow separate from persisted locations.

## 2026-12-14 — Mark preview mode explicitly on WeatherCard

- **Did:** Chose an explicit boolean prop to tell `WeatherCard` whether it represents a temporary search result.
- **Options considered:** Pass an explicit preview-mode prop or infer the mode from which callbacks are present.
- **Decision & justification:** Use an explicit prop because the mode should be stated clearly.
- **Concepts explained:** Explicit props make a component's rendering mode visible at the call site.
- **TODO:** Add the prop to `WeatherCard` and conditionally show the preview save action versus saved-card actions.

## 2026-12-14 — Fetch search-result weather inside city-search effect

- **Did:** Chose the flow where the city-search effect finds a city, requests its weather, and updates a temporary preview; the saved-locations weather hook remains responsible for saved cities.
- **Options considered:** Extend `useWeatherLoader` to process preview and saved locations, or let `useCitySearch` continue the new-city flow through geocoding and forecast before exposing the preview.
- **Decision & justification:** Choose the second flow because it makes two requests and yields the city's weather, as stated by the student. Clarified that both approaches require geocoding and forecast requests; they differ in which hook orchestrates them.
- **Concepts explained:** Search-result state is separate from persisted saved-location state; `useEffect` can sequence geocoding followed by forecast retrieval.
- **TODO:** Change `useCitySearch` to publish a temporary preview instead of dispatching `ADD_SAVED_LOCATION`, then fetch forecast and update the preview before wiring the Add action.

## 2026-12-14 — Load preview weather through useWeatherLoader

- **Did:** Changed the chosen architecture: `useCitySearch` will place a temporary loading location in preview state; `useWeatherLoader` will fetch weather for both preview and saved loading locations.
- **Options considered:** Have `useWeatherLoader` handle preview plus saved locations, or have `useCitySearch` handle the new city's forecast while `useWeatherLoader` handles saved locations.
- **Decision & justification:** Choose the first option because it was the only one the student understood.
- **Concepts explained:** Both flows require geocoding and forecast requests; they differ in which hook owns the forecast request for the temporary preview.
- **TODO:** Replace the add-to-list dispatch in `useCitySearch` with a callback that sets the temporary preview, then render the preview and extend `useWeatherLoader` to update it.

## 2026-12-14 — Fetch weather for an unsaved search preview

- **Did:** Changed city search to store a temporary preview, rendered it with the shared `WeatherCard`, added it to saved locations only on user action, and added a preview-specific weather effect in `useWeatherLoader` with success/error and stale-response handling. Preview Error Boundary retry resets its state and returns preview to `loading`.
- **Options considered:** Follow the selected flow where `useCitySearch` creates the preview and `useWeatherLoader` handles forecast loading for both preview and saved locations.
- **Decision & justification:** As logged above, chose this flow because it was the only variant the student understood.
- **Concepts explained:** The preview is ephemeral state separate from persisted `savedLocations`; `setPreview` updates it, while saved-item results use reducer dispatch. Retry updates preview status to `loading`, which causes the effect to fetch again.
- **TODO:** Manually verify preview success/error, add-to-list, and retry after the preview test error; then resume the test suite work.

## 2026-12-14 — Review current implementation before tests

- **Did:** Reviewed the current source, build, and lint output. Build passes; Oxlint reports three max-lines warnings in `App`, `useWeatherLoader`, and `WeatherCard`.
- **Options considered:** Prioritize remaining functional risks and requirement gaps before writing the tests already planned.
- **Decision & justification:** Not applicable; this was a code review checkpoint.
- **Concepts explained:** Updating reducer state from inside each in-flight request can rerun an effect that depends on the entire collection and start duplicate requests for still-loading items.
- **TODO:** Address the duplicate saved-weather request risk; fix misleading city-not-found handling for geocoding network errors; replace the starter smoke test with the planned reducer/component/hook behavior tests and reach the stated coverage; review optional card callbacks and remaining styling polish.
- **Skills used:** /review

## 2026-12-14 — Address review findings sequentially

- **Did:** Chose to work through the review findings one at a time in the reported order, beginning with preventing duplicate weather requests.
- **Options considered:** Choose one review finding to address now or proceed through the full list in sequence.
- **Decision & justification:** Address all findings in plan order, as the student requested.
- **Concepts explained:** Each finding will be handled as a small change, reviewed before moving to the next.
- **TODO:** Select an approach for avoiding duplicate saved-weather requests, then implement and verify that behavior.

## 2026-12-14 — Collect saved-weather outcomes before dispatch

- **Did:** Chose to collect outcomes for the current batch of saved-city requests and dispatch only after the batch settles.
- **Options considered:** Batch outcomes before dispatching or track in-flight request IDs separately; considered immediate per-card updates versus simpler request coordination. Reading: `docs/hooks.md` → `useEffect`; `docs/TASK.md` → Feature 6.
- **Decision & justification:** Choose batch outcomes because it is simpler for the student.
- **Concepts explained:** Dispatches inside individual pending requests can change the effect dependency before sibling requests finish; collecting outcomes postpones state changes until the group completes.
- **TODO:** Update the saved-location effect to return success/error actions from each request, then dispatch the collected actions after `Promise.all` and one stale-response check.

## 2026-12-14 — Dispatch saved-weather outcomes after batch settles

- **Did:** Changed the saved-weather effect so each request returns an `Action`, `Promise.all` collects the batch, and dispatch occurs only after the stale-effect check. Annotated the map callback as returning `Promise<Action>`.
- **Options considered:** Follow the selected batch-results approach while preserving success/error reducer actions for each city.
- **Decision & justification:** As previously selected, batch outcomes are simpler for the student.
- **Concepts explained:** Returning actions from the request callbacks does not update React state immediately; dispatching after all requests settle prevents state changes from restarting the effect while sibling requests remain pending.
- **TODO:** Verify with multiple saved cities loading under throttled network and confirm one forecast request per city; continue to the next review finding afterward.

## 2026-12-14 — Distinguish city search outcomes

- **Did:** Chose an explicit result status from `findCity` to distinguish a missing city from a request failure.
- **Options considered:** Return a distinct not-found result and throw request failures, or return an explicit status for found, not found, and request error. Reading: `docs/TASK.md` → Feature 3: Fetch, loading & error.
- **Decision & justification:** Chose the explicit status result because it corresponds to the assignment requirement.
- **Concepts explained:** A missing search result and a failed network request are different outcomes and should lead to different human-readable messages.
- **TODO:** Student defines and implements the result type in `findCity`, then handles each outcome in `useCitySearch`.

## 2026-12-14 — Type the weather API response

- **Did:** Chose to type the parsed weather response with the existing `WeatherResponse` type.
- **Options considered:** Apply the existing TypeScript response type, or also validate the JSON shape at runtime; considered using the already defined API type versus adding runtime validation. Reading: `docs/TASK.md` → Feature 3: Fetch, loading & error.
- **Decision & justification:** Chose option 1 because the project already has a ready type.
- **Concepts explained:** A TypeScript annotation checks field usage during compilation; it does not validate JSON at runtime.
- **TODO:** Apply `WeatherResponse` to `response.json()` in `findWeather`; separately check non-success HTTP responses.

## 2026-12-14 — Type and check weather responses

- **Did:** Applied the existing `WeatherResponse` type to parsed weather JSON and added a `response.ok` check that throws for unsuccessful HTTP responses.
- **Options considered:** Follow the previously selected TypeScript typing approach; detect unsuccessful HTTP responses before parsing the body.
- **Decision & justification:** As previously selected, use the existing response type because it is already defined.
- **Concepts explained:** `fetch` rejects on network failures but generally resolves for HTTP error statuses; `response.ok` must be checked explicitly.
- **TODO:** Continue with the next review finding: inspect the `WeatherCard` callback prop contract.

## 2026-12-14 — Defer WeatherCard callback contract

- **Did:** Deferred choosing between optional callbacks, placeholder callbacks, and mode-specific props for preview versus saved cards.
- **Options considered:** Keep callbacks optional, pass placeholders to preview, or model preview/saved cards with distinct prop types; criteria include prop clarity and avoiding irrelevant handlers.
- **Decision & justification:** Deferred by student — revisit after continuing through the review findings.
- **Concepts explained:** Required props make TypeScript require callbacks at every usage site, including preview cards.
- **TODO:** Revisit the `WeatherCard` callback contract after the next review findings.

## 2026-12-14 — Review current test coverage

- **Did:** Compared the existing test files and coverage configuration with Feature 8.
- **Options considered:** Continue from the already selected test sequence: reducer, user-visible components, then `useLocalStorage`; keep the starter heading smoke test as setup verification only.
- **Decision & justification:** Follow the previously selected sequence, beginning with reducer behavior tests.
- **Concepts explained:** The current single heading smoke test checks setup/rendering only; it does not cover reducer actions, component behavior, or the custom hook. The configured line threshold is 80%, while the task minimum for lines is 50%.
- **TODO:** Student writes the first reducer behavior test for `ADD_SAVED_LOCATION`; review it before proceeding.

## 2026-12-14 — Close WeatherCard prop discussion

- **Did:** Recorded that the student clarified the WeatherCard prop question is already resolved and should not be revisited.
- **Options considered:** None; this was a correction to the review notes.
- **Decision & justification:** Resolved by student — do not return to the card prop question.
- **Concepts explained:** None.
- **TODO:** None for this item.

## 2026-12-14 — Correct remaining work summary

- **Did:** Corrected the remaining-work list to include the planned source-file decomposition/refactor, which was omitted in the previous summary.
- **Options considered:** None; this was a correction to the session summary.
- **Decision & justification:** Student clarified that file decomposition is still outstanding.
- **Concepts explained:** None.
- **TODO:** Finish tests, continue file decomposition, then run final project checks; deployment remains a task requirement for later.

## 2026-12-14 — Test reducer add behavior

- **Did:** Added reducer tests for adding a location to an empty list and prepending one to a non-empty list; both now pass.
- **Options considered:** Exercise the next reducer behavior in the previously selected sequence.
- **Decision & justification:** Continue the existing reducer-first test plan.
- **Concepts explained:** New locations are prepended, so the expected list order is `[newLocation, ...existingLocations]`.
- **TODO:** Add a test for removing one location while preserving the others.

## 2026-12-14 — Test reducer removal behavior

- **Did:** Added and passed a reducer test that removes one location by ID while leaving another in the list.
- **Options considered:** Continue the existing reducer-first test plan with another action.
- **Decision & justification:** Continue the selected sequence through reducer actions.
- **Concepts explained:** Removal is checked by comparing the resulting collection after targeting one item's ID.
- **TODO:** Test that refetch changes the targeted location's status to `loading`.

## 2026-12-15 — Test reducer weather error behavior

- **Did:** Added and passed a reducer test for `WEATHER_ERROR` setting the selected location's error status and message.
- **Options considered:** Complete the selected reducer-action test sequence before moving on to components and `useLocalStorage`.
- **Decision & justification:** Continue the existing test plan in sequence.
- **Concepts explained:** The error action updates only the matching location; other list entries remain unchanged.
- **TODO:** Run the TypeScript build to validate test fixture types, then proceed to user-visible component tests.

## 2026-12-15 — Start SearchBar component tests

- **Did:** Chose `SearchBar` as the first component test target, focusing on entering a city and submitting the form.
- **Options considered:** Start with SearchBar input/submission, WeatherCard display/actions, or ErrorBoundary fallback/retry; considered which user-visible scenario to cover first. Reading: `docs/README.md` → Testing links; `docs/TASK.md` → Feature 2.
- **Decision & justification:** Choose the city-entry scenario because the student wants to test entering a city.
- **Concepts explained:** Test the user interaction and the value passed to `onSearch`, rather than the component's internal state.
- **TODO:** Write a SearchBar test that types a city, submits, and checks the callback value.

## 2026-12-15 — Test SearchBar city submission

- **Did:** Added and passed a SearchBar test that types a city, submits, and checks `onSearch` receives the city with default metric units.
- **Options considered:** Continue testing SearchBar user-visible behaviors one at a time.
- **Decision & justification:** Continue the selected city-input test focus.
- **Concepts explained:** Callback assertions verify the component's observable output after a user interaction.
- **TODO:** Test that surrounding whitespace is trimmed before the submitted city is passed to `onSearch`.

## 2026-12-15 — Test SearchBar whitespace trimming

- **Did:** Added and passed a SearchBar test that submits a city with surrounding whitespace and verifies the callback receives the trimmed value.
- **Options considered:** Continue checking user-visible SearchBar submission behavior.
- **Decision & justification:** Continue the selected city-input test focus.
- **Concepts explained:** Assert the normalized submitted value through the callback rather than inspecting internal state.
- **TODO:** Add a SearchBar test for selecting imperial units and submitting the city with that selection.

## 2026-12-15 — Test SearchBar units selection

- **Did:** Added and passed a SearchBar test that selects imperial units, submits a city, and verifies the callback receives `units: 'imperial'`.
- **Options considered:** Continue checking user-visible SearchBar behavior after city entry and trimming.
- **Decision & justification:** Continue the selected SearchBar input/submission test focus.
- **Concepts explained:** Simulate the checkbox interaction before submitting and assert the resulting callback payload.
- **TODO:** Test that the input is cleared after a successful submission.

## 2026-12-15 — Test SearchBar clears submitted city

- **Did:** Added and passed a SearchBar test that verifies the city input clears after submission.
- **Options considered:** Continue checking user-visible SearchBar submission behavior.
- **Decision & justification:** Continue the selected SearchBar input/submission test focus.
- **Concepts explained:** Assert the resulting input value after the form interaction.
- **TODO:** Test the empty-input behavior (Search disabled while no city is entered).

## 2026-12-15 — Test SearchBar empty submission state

- **Did:** Added and passed a SearchBar test that verifies the Search button is disabled when the input is empty.
- **Options considered:** Continue the component test sequence with WeatherCard behavior or ErrorBoundary fallback/retry.
- **Decision & justification:** SearchBar input and submission cases are covered; next component target is pending the student's choice.
- **Concepts explained:** `toBeDisabled` asserts the user-visible availability state of the submit button.
- **TODO:** Choose the next component test target: WeatherCard or ErrorBoundary.

## 2026-12-15 — Test ErrorBoundary fallback and retry

- **Did:** Chose to cover both ErrorBoundary behaviors: showing fallback after a child render error and invoking retry from the fallback button.
- **Options considered:** Test only fallback rendering, only retry callback, or both; considered the two user-visible responsibilities of the boundary. Reading: `docs/TASK.md` → Feature 7; `docs/README.md` → Testing links.
- **Decision & justification:** Test both behaviors; the student asked for examples of both.
- **Concepts explained:** Error Boundary catches render errors and renders a fallback; the retry control calls its recovery callback.
- **TODO:** Write the fallback and retry tests, then run them and inspect any console output.

## 2026-12-15 — Test ErrorBoundary fallback

- **Did:** Added an ErrorBoundary test with a child that throws during render and verified the fallback button appears. `pnpm build` and all 13 tests pass.
- **Options considered:** Cover fallback rendering and retry callback as separate observable behaviors.
- **Decision & justification:** Cover both behaviors, as selected.
- **Concepts explained:** A render-time child exception is caught by the boundary; the fallback is observable through its accessible button.
- **TODO:** Add and run a test that clicking the fallback invokes `onRetry`.

## 2026-12-15 — Test ErrorBoundary retry callback

- **Did:** Added and passed a test verifying that clicking the ErrorBoundary fallback invokes `onRetry`.
- **Options considered:** Cover fallback display and retry as separate observable behaviors.
- **Decision & justification:** Cover both behaviors, as selected.
- **Concepts explained:** The test asserts the recovery callback in response to a user click.
- **TODO:** Continue component tests with `WeatherCard`; choose its first behavior to cover.

## 2026-12-15 — Test WeatherCard temperature display

- **Did:** Chose temperature display as the first WeatherCard behavior to test.
- **Options considered:** Test temperature/weather display, loading state, or an action button; considered which visible card behavior to cover first.
- **Decision & justification:** Start with temperature because the student asked to test that display.
- **Concepts explained:** Render representative `SavedLocation` props and assert the user-visible temperature value and unit.
- **TODO:** Write and run the WeatherCard temperature test.

## 2026-12-15 — Test WeatherCard Celsius display

- **Did:** Added and passed a WeatherCard test verifying that metric data displays the temperature with `°C`.
- **Options considered:** Continue checking another displayed temperature unit or a different card state/action.
- **Decision & justification:** Started with temperature display as selected.
- **Concepts explained:** Asserted the composed visible temperature text, including its unit.
- **TODO:** Test the imperial temperature display and Fahrenheit unit.

## 2026-12-15 — Choose GitHub Pages deployment

- **Did:** Chose GitHub Pages for deployment.
- **Options considered:** GitHub Pages, Netlify, or Vercel; considered the existing GitHub repository and the deployment workflow needed.
- **Decision & justification:** Choose GitHub Pages because it is connected to the repository.
- **Concepts explained:** This is a project site at `/<repository>/`, so Vite's `base` must match the repository path; GitHub Actions will build and publish `dist`.
- **TODO:** Set Vite base to `/react-task-1/`, then configure a GitHub Pages Actions workflow and Pages source.

## 2026-12-15 — Configure Vite base path for Pages

- **Did:** Set `base: '/react-task-1/'` in Vite config for the repository project-site path.
- **Options considered:** Root path for a user site/custom domain or repository subpath for a project site; the origin repository is `VanoKi/react-task-1`.
- **Decision & justification:** Use the repository subpath because this deployment is tied to the `react-task-1` repository.
- **Concepts explained:** Vite prefixes built asset URLs with `base`; GitHub project pages are served beneath the repository name.
- **TODO:** Configure the deploy workflow and GitHub Pages source; choose which branch push should trigger deployment.

## 2026-12-15 — Set Pages deployment trigger branch

- **Did:** Chose automatic deployment on every push to `functional-components_VanoKi`.
- **Options considered:** Trigger deployments from pushes to the active feature branch or to the course branch; considered which branch should publish the current work.
- **Decision & justification:** Choose the current branch so its pushed updates are published automatically.
- **Concepts explained:** A Pages workflow can filter push events by branch; GitHub Pages must use Actions as its publishing source for this workflow.
- **TODO:** Set the repository Pages source to GitHub Actions; then add the deploy workflow.

## 2026-12-15 — Select GitHub Actions as Pages source

- **Did:** Set the repository's GitHub Pages publishing source to GitHub Actions.
- **Options considered:** Publish from a branch/folder or use a custom GitHub Actions workflow; the selected workflow will build Vite and upload `dist`.
- **Decision & justification:** Use GitHub Actions so it can build the Vite app before publishing it.
- **Concepts explained:** Pages needs an Actions workflow as the source for this build-and-deploy flow.
- **TODO:** Create `.github/workflows/deploy.yml` and add a workflow that builds and publishes the app on pushes to the selected branch.

## 2026-12-15 — Create deployment workflow file

- **Did:** Created `.github/workflows/deploy.yml` for the Pages deployment workflow.
- **Options considered:** Add the workflow structure in small pieces, beginning with its trigger and allowing manual runs.
- **Decision & justification:** Student created the workflow file as the next deployment step.
- **Concepts explained:** GitHub Actions workflow files are YAML files under `.github/workflows`.
- **TODO:** Add workflow name, push trigger for `functional-components_VanoKi`, and `workflow_dispatch`; then add permissions and build/deploy jobs.

## 2026-12-15 — Grant Pages workflow permissions

- **Did:** Added workflow permissions to read repository contents and publish through GitHub Pages.
- **Options considered:** Follow the permissions required by the GitHub Pages deployment actions.
- **Decision & justification:** Apply the Pages workflow permissions so Actions can build and publish the site.
- **Concepts explained:** `pages: write` and `id-token: write` authorize the Pages deployment actions; `contents: read` permits checkout.
- **TODO:** Define workflow jobs for dependency installation, Vite build, artifact upload, and Pages deployment.

## 2026-12-15 — Add Pages build job

- **Did:** Added a build job using the repository's existing pnpm and Node setup, then ran `pnpm build`.
- **Options considered:** Reuse the established CI setup for dependency installation and Vite production build.
- **Decision & justification:** Reuse `.github/workflows/ci.yml` setup to keep deployment aligned with the project's package manager and Node version.
- **Concepts explained:** The build output is placed in `dist`; Pages actions need that directory uploaded as an artifact before deploying it.
- **TODO:** Configure Pages and upload `dist`, then add a deployment job that publishes the artifact.

## 2026-12-15 — Upload Pages artifact

- **Did:** Added Pages setup and uploaded the Vite `dist` directory as an Actions artifact after the build.
- **Options considered:** Follow the Vite GitHub Pages workflow pattern: configure Pages, upload the build output, then deploy it in a dependent job.
- **Decision & justification:** Use the existing build job to create and upload the artifact for the deploy job.
- **Concepts explained:** `upload-pages-artifact` transfers the static build output between workflow jobs; `dist` is the Vite build directory.
- **TODO:** Add a separate deployment job that waits for `build` and publishes the artifact.

## 2026-12-15 — Complete Pages workflow structure

- **Did:** Added a separate `deploy` job that waits for `build` and publishes the uploaded Pages artifact; verified its YAML placement by inspection.
- **Options considered:** Build and publish in separate dependent jobs, as in the Vite Pages workflow pattern.
- **Decision & justification:** Keep build and deployment separate so publishing happens only after a successful artifact build.
- **Concepts explained:** `needs: build` orders the jobs, and the deployment action consumes the artifact uploaded by the build job.
- **TODO:** Commit the Pages workflow and Vite base configuration, push the current branch, then inspect the Actions run and resulting Pages URL.

## 2026-12-15 — Inspect first Pages deployment run

- **Did:** Checked GitHub Actions after push. The Pages build job passed, but deployment was blocked because `functional-components_VanoKi` is not allowed by the `github-pages` environment protection rules. The separate CI workflow also stopped at coverage thresholds (52.53% statements, 43.18% branches, 53.1% lines).
- **Options considered:** Allow the selected feature branch in the Pages environment, or change which branch deploys; keep CI coverage as a separate follow-up.
- **Decision & justification:** Keep publishing from the selected current branch; allow that branch in the deployment environment.
- **Concepts explained:** Workflow branch filters and environment deployment-branch rules are separate gates; a successful build does not bypass environment protection.
- **TODO:** Add `functional-components_VanoKi` to `github-pages` allowed deployment branches, rerun the Pages workflow, then address CI coverage failures.

## 2026-12-15 — Verify GitHub Pages deployment

- **Did:** Allowed the working branch in the `github-pages` environment and reran the Pages workflow; the deploy job passed.
- **Options considered:** Resolve the environment branch restriction while keeping the selected current-branch deployment trigger.
- **Decision & justification:** Keep publishing from `functional-components_VanoKi`; add this branch to the environment allowlist.
- **Concepts explained:** Environment branch rules are a separate deployment gate from workflow push filters.
- **TODO:** Finish test coverage and remaining decomposition before treating the PR as ready; include the live Pages URL in the PR description.

## 2026-12-15 — Test WeatherCard Fahrenheit display

- **Did:** Added and passed a WeatherCard test verifying that Celsius data is converted and shown with `°F` for imperial locations.
- **Options considered:** Continue WeatherCard tests with loading/error status or card actions; considered the remaining visible behavior branches.
- **Decision & justification:** Fahrenheit display is now covered as the second temperature-unit case.
- **Concepts explained:** Saved weather is stored as Celsius; the card converts the value for imperial display.
- **TODO:** Choose the next WeatherCard behavior to test, then test `useLocalStorage`.

## 2026-12-15 — Test WeatherCard status display

- **Did:** Chose visible loading/error status display as the next WeatherCard test area.
- **Options considered:** Test status text or button callbacks for preview/saved cards; considered the card's user-visible states and actions.
- **Decision & justification:** Choose display behavior next; the student asked to test the display.
- **Concepts explained:** Card status is driven by the `SavedLocation.status` prop.
- **TODO:** Add a test that `status: 'loading'` displays `Loading...`, then cover the error status.

## 2026-12-15 — Test WeatherCard loading display

- **Did:** Added and passed a WeatherCard test verifying that `status: 'loading'` displays `Loading...`.
- **Options considered:** Continue the selected status-display tests with the card's error message, then cover actions and persistence.
- **Decision & justification:** Continue checking WeatherCard display behavior, as selected.
- **Concepts explained:** The visible loading message is driven by the location status prop.
- **TODO:** Test the WeatherCard error message; then test remaining card actions and `useLocalStorage`, and rerun coverage.

## 2026-12-15 — Test WeatherCard error display

- **Did:** Added a WeatherCard test for the displayed error message; the full suite now passes (18 tests across 5 files).
- **Options considered:** Treat the display states as covered and continue to card actions, or stop WeatherCard testing here; considered behavior coverage and remaining test thresholds.
- **Decision & justification:** Display scenarios (metric, imperial, loading, error) are covered; button action behavior remains untested and will be revisited alongside coverage work.
- **Concepts explained:** Error text is displayed from the location's `status` and `error` props.
- **TODO:** Test WeatherCard actions as needed for behavior coverage, then test `useLocalStorage` and rerun coverage.

## 2026-12-15 — Test WeatherCard action buttons in order

- **Did:** Chose to test the WeatherCard action buttons in the order presented: preview Add, saved-card remove, then refetch.
- **Options considered:** Test Add-to-list, remove, or refetch callbacks; considered the order of the card actions shown in the component modes. Reading: `docs/TASK.md` → Feature 4.
- **Decision & justification:** Follow the displayed order and begin with Add to list.
- **Concepts explained:** Button tests should assert that the user interaction calls the corresponding callback with the card's location.
- **TODO:** Add and run the preview Add-to-list test.

## 2026-12-15 — Test WeatherCard action buttons

- **Did:** Added and passed tests for the preview Add button and the saved-card remove and refetch buttons. Full test suite passes (21 tests).
- **Options considered:** Consider the card's main states and actions covered, then continue with the local-storage hook and coverage work.
- **Decision & justification:** Follow the selected sequence of card actions: Add, remove, refetch.
- **Concepts explained:** Each button callback is asserted with the specific location passed by the card.
- **TODO:** Test the actual WeatherCard test-error button inside an ErrorBoundary if needed to verify the task's demo trigger; test `useLocalStorage`; rerun coverage and address remaining gaps.

## 2026-12-15 — Test ErrorBoundary with the card trigger

- **Did:** Added and passed an integration test that clicks WeatherCard's `Test Error` button inside `ErrorBoundary` and verifies the fallback appears.
- **Options considered:** Exercise the boundary with an isolated throwing child or through the real card trigger; considered whether the assignment's demo button actually reaches the fallback.
- **Decision & justification:** Add the integration scenario because it verifies the task's actual test-error trigger.
- **Concepts explained:** The click changes card state; the subsequent render throws, and the surrounding ErrorBoundary catches that render error.
- **TODO:** Begin `useLocalStorage` tests; choose which persistence behavior to cover first.

## 2026-12-15 — Start useLocalStorage tests

- **Did:** Chose to test restoration of a value already present in localStorage as the first hook test.
- **Options considered:** Test restoring stored data, using the initial value with empty storage, or persisting state after dispatch; considered the hook's initialization and persistence behaviors. Reading: `docs/hooks.md` → Custom Hooks.
- **Decision & justification:** Start with restoration because it is a basic scenario.
- **Concepts explained:** `renderHook` runs a hook without needing a component; `result.current[0]` is the state returned by the hook.
- **TODO:** Write and run the restoration test, then test initial fallback and persistence after dispatch.

## 2026-12-15 — Test useLocalStorage restoration

- **Did:** Added and passed a `renderHook` test confirming that `useLocalStorage` initializes from a value already stored in localStorage.
- **Options considered:** Continue testing the empty-storage fallback or state persistence after dispatch.
- **Decision & justification:** Continue to the initial-value fallback case next.
- **Concepts explained:** `renderHook` exposes the hook's returned tuple through `result.current`.
- **TODO:** Test that empty localStorage makes the hook use the provided initial state.

## 2026-12-15 — Test useLocalStorage initial fallback

- **Did:** Added and passed a test verifying that empty localStorage uses the hook's provided initial state.
- **Options considered:** Test persistence of a dispatched update after covering restore and empty-storage initialization.
- **Decision & justification:** Continue to the third planned persistence behavior.
- **Concepts explained:** With no stored value, the hook's lazy initializer returns the provided fallback.
- **TODO:** Test that dispatch updates state and the updated value is written to localStorage.

## 2026-12-15 — Test useLocalStorage persistence after dispatch

- **Did:** Added and passed a test verifying that dispatching a location update changes hook state and writes the serialized result to localStorage.
- **Options considered:** After testing restore and fallback initialization, validate the write path after a state update.
- **Decision & justification:** Complete the planned third persistence behavior.
- **Concepts explained:** `act` applies the dispatched action; the hook's effect observes the new state and serializes it into localStorage.
- **TODO:** Run `pnpm coverage`, review remaining uncovered code against Feature 8, and add behavior tests for any remaining gaps.

## 2026-12-15 — Review coverage report

- **Did:** Reviewed `pnpm coverage`: all 25 tests passed, but coverage thresholds failed (56.96% statements, 56.81% branches, 67.3% functions, 57.93% lines).
- **Options considered:** Add behavior tests for `useCitySearch`, `useWeatherLoader`, or direct API functions; considered which uncovered areas most improve meaningful statement and branch coverage. Reading: `docs/hooks.md` → `useEffect`; `docs/README.md` → Testing.
- **Decision & justification:** Not yet selected; next coverage target needs the student's choice.
- **Concepts explained:** Task minimums are statements ≥80%, branches/functions/lines ≥50%; this repo's config sets lines to 80%, so the 57.93% line result also fails its configured threshold. Major uncovered areas include both API functions and the request hooks.
- **TODO:** Choose the next behavior-test target and add tests with mocked API calls; then rerun coverage.

## 2026-12-15 — Align line coverage threshold with the assignment

- **Did:** Chose a 50% line-coverage threshold.
- **Options considered:** Keep the configured 80% line threshold or use the assignment's 50% minimum; considered the stated rubric versus a stricter local gate. Reading: `docs/TASK.md` → Feature 8.
- **Decision & justification:** Set lines to 50% to match the assignment requirement.
- **Concepts explained:** Changing the line threshold does not change the required 80% statement coverage.
- **TODO:** Update `lines` in `vite.config.ts` to 50, rerun `pnpm coverage`, then choose the next uncovered behavior to test.

## 2026-12-15 — Recheck coverage after line threshold change

- **Did:** Reran coverage after setting the line threshold to 50%. All 25 tests pass; line (57.93%), branch (56.81%), and function (67.3%) thresholds pass. Statement coverage is 56.96%, below 80%.
- **Options considered:** Add mocked behavior tests for `useCitySearch`, `useWeatherLoader`, or direct API functions; considered the zero/low-coverage areas shown in the report. Reading: `docs/hooks.md` → `useEffect`; `docs/README.md` → Testing.
- **Decision & justification:** Not yet selected; choose a coverage target before writing the next test.
- **Concepts explained:** Lowering the line threshold fixed that configured gate, but did not change the required 80% statements threshold.
- **TODO:** Select a behavior area to test with mocked API calls, then rerun coverage.

## 2026-12-15 — Choose useCitySearch as the next test target

- **Did:** Selected `useCitySearch` as the next area for coverage tests.
- **Options considered:** Test `useCitySearch`, `useWeatherLoader`, or direct API functions; considered the uncovered code in the coverage report. Reading: `docs/hooks.md` → _Basic Hooks_ (`useEffect`); `docs/README.md` → Testing.
- **Decision & justification:** Chose `useCitySearch`; justification still owed.
- **Concepts explained:** The hook has separate paths for an empty value, a failed lookup, no matching city, a successful city result, and an outdated async result ignored after cleanup.
- **TODO:** Choose the first observable behavior to test and explain why; then write the test.

## 2026-12-15 — Add empty-value useCitySearch test

- **Did:** Added a test for `value: null`; the test command passed. Review found its local `findCity = vi.fn()` is not connected to the hook, so that assertion does not observe the imported API call and should be removed or replaced with a module mock.
- **Options considered:** Check the empty-value effect path by asserting the callbacks remain untouched; optionally mock `findCity` to observe whether the API function is called. Reading: `docs/README.md` → Testing.
- **Decision & justification:** Chose one test with the three assertions; justification still owed.
- **Concepts explained:** A mock created inside the test only tracks calls when the code under test actually uses that mock.
- **TODO:** Correct the disconnected `findCity` assertion, then choose the next `useCitySearch` behavior to test.

## 2026-12-15 — Correct empty-value useCitySearch test

- **Did:** Removed the disconnected local `findCity` mock and its assertion. The test now checks that `setError` and `setPreview` are untouched when `value` is `null`; the focused test run passes (26 total tests).
- **Options considered:** Keep assertions limited to observable callbacks for the empty-value branch, or mock the imported API when a test needs to observe API calls.
- **Decision & justification:** Kept callback assertions only; justification still owed.
- **Concepts explained:** The null-value branch returns before the API lookup, while this test directly asserts the callbacks it owns.
- **TODO:** Select and justify the next `useCitySearch` behavior to cover.

## 2026-12-15 — Select successful useCitySearch behavior

- **Did:** Selected the successful city-search path as the next hook behavior to test.
- **Options considered:** Test success, not-found, or API-error behavior; considered which observable hook outcome to cover next.
- **Decision & justification:** Chose successful search; justification still owed.
- **Concepts explained:** `findCity` resolves asynchronously with a discriminated `FindCityResult`; on `found`, the hook clears the error and builds a loading `SavedLocation` for `setPreview`.
- **TODO:** Mock `findCity`, assert the successful preview and cleared error, then run the focused test.

## 2026-12-15 — Test successful useCitySearch result

- **Did:** Added an async hook test with mocked `findCity`; it verifies that a found Minsk result is passed to `setPreview` with metric units and loading status, and that `setError(null)` is called. The focused run passes (27 total tests).
- **Options considered:** Cover the successful result shape and observable callback behavior using `waitFor` and an API mock.
- **Decision & justification:** Chose the successful-search scenario; justification still owed.
- **Concepts explained:** `waitFor` waits for async effects; `objectContaining` checks relevant fields while allowing a generated ID.
- **TODO:** Select the next hook branch: not-found, API error, or ignored stale result.

## 2026-12-15 — Cover useCitySearch branches

- **Did:** Added tests for null input, a successful search, not-found, geocoding error, and ignoring a pending request after the search value changes. The coverage run passes all 30 tests; `useCitySearch.ts` is at 100% statements, branches, functions, and lines.
- **Options considered:** Exercise each observable result path and the effect cleanup path through a mocked geocoding function.
- **Decision & justification:** Completed the selected `useCitySearch` target; the reason for choosing this target is still owed.
- **Concepts explained:** Changing the hook input runs cleanup for the previous effect; the ignore flag prevents the stale response from updating callbacks.
- **TODO:** Select the next area based on the coverage report; global statement coverage is 68.35%, below 80%.

## 2026-12-15 — Select useWeatherLoader as the next test target

- **Did:** Selected `useWeatherLoader` as the next area for coverage tests.
- **Options considered:** Test `useWeatherLoader`, direct API functions, or `App`; considered the uncovered code and desired behavior coverage shown in the report. Reading: `docs/hooks.md` → _Basic Hooks_ (`useEffect`); `docs/README.md` → Testing.
- **Decision & justification:** Chose `useWeatherLoader`; the reason for choosing it is still owed.
- **Concepts explained:** The coverage report shows the loader's request and cleanup paths are largely uncovered.
- **TODO:** Record the student's reason, inspect the hook's scenarios, and choose the first behavior to test.

## 2026-12-15 — Justify useWeatherLoader test target

- **Did:** Recorded the reason for selecting `useWeatherLoader`: it needs coverage for the assignment and should raise the overall coverage percentage.
- **Options considered:** Choose the test target based on uncovered code and assignment coverage requirements.
- **Decision & justification:** Student's reason: “так надо по заданию для повышения процента”.
- **Concepts explained:** Tests should cover meaningful behavior along with improving the measured coverage.
- **TODO:** Select the first observable `useWeatherLoader` behavior to test.

## 2026-12-15 — Meet the coverage thresholds

- **Did:** Added seven useWeatherLoader tests for saved-location success, imperial conversion, request failure, preview success/error, no-op behavior, and ignoring a stale preview response. The coverage run passes all 37 tests and reports 81.01% statements, 78.4% branches, 78.84% functions, and 82.06% lines.
- **Options considered:** Exercise both loader effects and their success, failure, no-op, conversion, and cleanup paths.
- **Decision & justification:** Completed the selected coverage step to meet the assignment coverage requirement and raise the overall percentage.
- **Concepts explained:** The required thresholds are met: 80% statements and 50% branches, functions, and lines.
- **TODO:** None for the coverage threshold; review remaining uncovered code only if pursuing extra coverage.

## 2026-12-15 — Use one loading indicator for the full search

- **Did:** Chose a single user-facing loading state spanning city lookup and weather loading.
- **Options considered:** Show one indicator for the complete search or distinguish city lookup from weather loading; considered whether users need to see the stages separately. Reading: `docs/hooks.md` → Basic Hooks (`useState`) and `useEffect`.
- **Decision & justification:** Use one shared loading indicator because, in the student's words, “пользователю не нужно видеть разницу”.
- **Concepts explained:** The user-facing loading state should cover the full asynchronous flow, including geocoding and weather lookup.
- **TODO:** Decide how `App` and the existing request hooks coordinate the start and end of this shared loading state.

## 2026-12-15 — Keep the shared loading flag in App

- **Did:** Chose for `App` to own one loading boolean and pass callbacks to the request hooks.
- **Options considered:** Keep one boolean in `App` and pass callbacks to both hooks, or have each hook expose its own request status for `App` to combine; considered ownership of request lifecycle and handling overlapping searches. Reading: `docs/hooks.md` → Custom Hooks.
- **Decision & justification:** Chose the `App` boolean; justification still owed.
- **Concepts explained:** A parent-owned flag can represent the complete user-facing search flow while the hooks perform their respective requests.
- **TODO:** Student to give a one-line reason for keeping this shared state in `App`; then map the callbacks to request start and completion before editing.

## 2026-12-15 — Justify loading-state ownership

- **Did:** Recorded why the shared loading flag lives in `App`.
- **Options considered:** Parent-owned shared boolean with callbacks, or hook-owned request statuses combined by `App`.
- **Decision & justification:** Keep the flag in `App` because “так проще и понятнее”.
- **Concepts explained:** `App` starts the overall search; `useCitySearch` and `useWeatherLoader` report when their asynchronous part fails or completes.
- **TODO:** Wire loading start at form submission and clear it on geocoding failure or preview weather completion; ensure the UI does not show duplicate loading indicators.

## 2026-12-15 — Switch the loading indicator to the preview card

- **Did:** Chose the second display behavior: `App` shows its loading label until the preview has `status: 'loading'`, then the preview `WeatherCard` shows its own loading label.
- **Options considered:** Keep only the App-level label throughout, or switch from the App label to the preview card label once weather loading begins; considered avoiding duplicate labels while keeping loading visible from geocoding through weather lookup. Reading: `docs/TASK.md` → Feature 3.
- **Decision & justification:** Chose the second behavior; the reason for this display choice is still owed.
- **Concepts explained:** `loading` in `App` covers the search; `preview.status` selects the card-level loading display after a city is found.
- **TODO:** Later update `useWeatherLoader` tests to provide the new `setLoading` callback; continue with the other final-review fixes.

## 2026-12-15 — Reuse the setLoading mock across loader tests

- **Did:** Chose one shared `setLoading` mock for `UseWeatherLoader.test.ts`, reset before each test.
- **Options considered:** Create a new callback mock in every test or reuse one file-level mock with its history reset between tests.
- **Decision & justification:** Reuse one mock to avoid repeating the same setup in every test.
- **Concepts explained:** `mockReset()` clears call history and mock implementation so tests remain isolated.
- **TODO:** Finish the `beforeEach` structure and pass the shared mock to every `useWeatherLoader` call.

## 2026-12-15 — Reuse one loading mock in weather-loader tests

- **Did:** Fixed the test setup to reset one shared `setLoading` mock and passed it to all seven `useWeatherLoader` calls; removed the test-local shadowing mock. The focused run passes all 37 tests.
- **Options considered:** Share the callback mock across the file with a reset hook, or create one inside each test.
- **Decision & justification:** Reuse one mock to avoid repeating the same setup.
- **Concepts explained:** A file-level mock is safe across tests when its call history is reset in `beforeEach`.
- **TODO:** Add assertions for the preview effect's loading completion callback in success and error cases.

## 2026-12-15 — Test loading reset after preview weather

- **Did:** Added assertions that the shared loading callback receives `false` after both successful and failed preview-weather requests. The focused run passes all 37 tests.
- **Options considered:** Verify the callback on each preview completion path (success and error), since either outcome ends the pending weather request.
- **Decision & justification:** Assert both terminal outcomes so the shared indicator cannot remain active after a completed or failed preview request.
- **Concepts explained:** The preview effect's `try` and `catch` paths both end the same loading lifecycle.
- **TODO:** Verify that a stale preview response ignored by effect cleanup does not clear loading for a newer search.

## 2026-12-15 — Complete the shared search loading flow

- **Did:** Connected `App`'s loading flag across city geocoding and preview weather loading. Geocoding failures stop it; successful geocoding leaves it active until preview weather succeeds or fails. The App label yields to the preview card label while that card is loading. Updated loader tests to use a shared resettable mock and verify completion and stale-response behavior.
- **Options considered:** One shared user-facing loading flow versus separate phase indicators; for display, keep the App label throughout or switch to the card label once preview weather loading starts.
- **Decision & justification:** Use one shared flow because the user does not need to distinguish request phases; keep the state in `App` because that is simpler and clearer; switch to the preview card label to avoid duplicate indicators.
- **Concepts explained:** The `ignore` guard must run before completion callbacks so stale requests cannot clear a newer search's loading state.
- **TODO:** Revisit the remaining final-review items: check geocoding HTTP failures, add an accessible name to the city input, and review Oxlint warnings.

## 2026-12-15 — Fix test type-checking issues

- **Did:** Marked unused reducer parameters as `_state` in the local-storage hook tests and widened the loader test's `currentPreview` initial props to `SavedLocation | null`, allowing the test to rerender with `null`. `pnpm build` passes.
- **Options considered:** For unused reducer arguments, indicate intentional non-use or make the reducer use the prior state; for rerender props, preserve the non-null inferred type or explicitly allow `null`.
- **Decision & justification:** Use `_state` because those two test reducers return the action without needing prior state; type `currentPreview` as nullable because the test rerenders it with `null`.
- **Concepts explained:** `noUnusedParameters` reports unused parameters; `renderHook` needs a props type broad enough for every value passed to `rerender`.
- **TODO:** Return to handling non-OK HTTP responses from geocoding.

## 2026-12-15 — Choose explicit geocoding HTTP error handling

- **Did:** Selected checking `response.ok` in `findCity` and returning a `FindCityResult` with `status: 'error'` for a non-OK response.
- **Options considered:** Return the error result directly after checking `response.ok`, or throw and let the existing `catch` create the result; considered how clearly the HTTP failure path is represented and how it reuses the current catch behavior. Reading: `docs/TASK.md` → Feature 3.
- **Decision & justification:** Chose the explicit return; justification still owed.
- **Concepts explained:** `response.ok` distinguishes a successful HTTP response from an HTTP error response; a valid JSON body alone does not mean the request succeeded.
- **TODO:** Student to give a one-line reason; then add the HTTP status check and test it.

## 2026-12-15 — Justify explicit geocoding HTTP error handling

- **Did:** Recorded the reason for checking `response.ok` directly in `findCity`.
- **Options considered:** Return an error result explicitly for a non-OK response, or throw and reuse the existing `catch` path.
- **Decision & justification:** Choose the direct return because “мне так удобнее”.
- **Concepts explained:** Explicit branching keeps the HTTP error result visible at the point where the response status is available.
- **TODO:** Add the response status branch in `findCity`, then cover that API behavior with a mocked fetch test.

## 2026-12-15 — Return an error result for non-OK geocoding responses

- **Did:** Added an explicit `response.ok` check in `findCity`; non-OK HTTP responses now return the existing `status: 'error'` result before JSON parsing.
- **Options considered:** Directly return the error result on a non-OK status or throw and rely on the existing catch; selected the direct-return path.
- **Decision & justification:** Direct return because “мне так удобнее”.
- **Concepts explained:** `response.ok` separates HTTP failure from a successful response with no matching city.
- **TODO:** Add a mocked-fetch test for the non-OK response branch.
