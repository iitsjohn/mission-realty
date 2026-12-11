# CLAUDE.md

## 1. Project context

- **Project:** Mission Realty
- **Framework:** React 19
- **Language:** TypeScript
- **Build tool:** Vite
- **Routing:** React Router 8
- **Styling:** Tailwind CSS
- **State management:** Redux
- **API client:** Not yet specified. Do not assume Fetch, Axios, or another client.

Before making changes, inspect the existing source code, `package.json`, lockfile, routing setup, Redux configuration, Tailwind configuration, and current conventions. Treat the repository as the source of truth. Do not replace established patterns or introduce new dependencies without a clear need.

## 2. General working rules

1. Understand the relevant components, routes, state, and data flow before editing.
2. Make the smallest coherent change that solves the task.
3. Prefer existing utilities, components, hooks, and dependencies over creating duplicates.
4. Keep TypeScript strict and accurately model data. Avoid `any`; use `unknown` and narrow it when the type is not known.
5. Do not silence TypeScript, ESLint, or test failures with broad suppressions. If a suppression is genuinely necessary, keep it narrow and explain why.
6. Do not add dependencies, change package versions, or alter build tooling unless the task requires it.
7. Never hardcode secrets, private keys, access tokens, or credentials in source code. Use the project's established environment-variable approach.
8. Do not expose server-only credentials in Vite client-side environment variables. Anything bundled into a browser application must be treated as public.
9. Preserve existing behavior unless the task explicitly calls for a behavior change.
10. Do not claim a test, build, or check passed unless it was actually run. Report checks that could not be run.

## 3. UI and component development

### Component architecture

- Build small, focused components with clear responsibilities.
- Extract a component when it has a distinct purpose, is reused, or would otherwise make its parent difficult to understand.
- Keep page-level composition separate from reusable presentation components.
- Keep data, presentation, and side effects appropriately separated; do not create unnecessary abstraction layers.
- Use clear, consistent names. React components and types should use PascalCase; variables, functions, and hooks should use camelCase.
- Keep props explicit and typed. Prefer narrow prop interfaces over overly generic component APIs.
- Use composition and `children` where they make components more flexible. Avoid building a large collection of boolean props when composition would be clearer.
- Use semantic HTML elements before reaching for generic `div` elements.
- Do not create one-off global styles or broad CSS selectors that unintentionally affect unrelated pages.

### Styling and responsive design

- Follow the existing Tailwind CSS conventions and configured version. Check the project configuration before using version-specific utilities or syntax.
- Prefer utility classes and existing design tokens over duplicating styles.
- Keep spacing, typography, colors, borders, radii, and shadows consistent with the site's established visual system.
- Build mobile-first layouts and verify behavior at small, medium, and large viewport widths.
- Prevent horizontal overflow, clipped content, awkward wrapping, and overlapping fixed or sticky elements.
- Ensure navigation, cards, forms, dialogs, and interactive controls remain usable on touch devices.
- Use responsive images and appropriate sizing so images do not distort or cause layout shifts.
- Respect reduced-motion preferences. Avoid unnecessary animation and provide a reduced-motion alternative for nonessential motion.
- Do not use color as the only way to communicate status or meaning.

### Accessibility

- Use semantic landmarks and a logical heading hierarchy.
- Give meaningful images appropriate alternative text. Use empty `alt` text for decorative images.
- Associate every form control with a visible or programmatic label.
- Ensure interactive elements are keyboard accessible and have visible focus indicators.
- Use buttons for actions and links for navigation. Do not use clickable `div` or `span` elements as substitutes.
- Provide accessible names for icon-only controls.
- Ensure dialogs and menus support appropriate keyboard interaction, focus management, and escape behavior.
- Maintain sufficient text and UI contrast.
- Use ARIA only when native HTML semantics are insufficient. Do not add redundant or incorrect ARIA attributes.
- Check that validation errors and dynamic status messages can be perceived by assistive technologies.

### Performance

- Avoid unnecessary component state and avoidable re-renders. Use memoization only when it addresses a measured or clear performance concern.
- Keep expensive work out of render paths where practical.
- Use React's current APIs and patterns appropriately; do not introduce deprecated patterns.
- Lazy-load route-level or heavy components when it meaningfully reduces initial loading cost and fits the existing routing setup.
- Optimize images and media: use suitable formats, dimensions, and loading behavior. Lazy-load below-the-fold media when appropriate.
- Avoid loading large libraries for small tasks. Prefer native browser capabilities or existing dependencies when suitable.
- Prevent layout shifts by reserving space for images and asynchronously loaded content.
- Keep client-side JavaScript and third-party scripts to a reasonable minimum.

### SEO and shareability

- Give each route a descriptive, unique page title and meta description where appropriate.
- Use semantic page structure and meaningful heading text.
- Use descriptive link text rather than vague labels such as “click here.”
- Provide canonical URLs, Open Graph metadata, and social preview metadata where the deployment and routing setup support them.
- Use descriptive image alternative text; do not stuff keywords into alt text.
- Ensure important page content is available in the rendered application and does not depend solely on inaccessible interaction.
- Do not invent structured data or metadata values. Use accurate project and page information.
- Consider the portfolio's discoverability, but prioritize useful content and accessibility over keyword repetition.

## 4. API integration and data handling

The API client has not been specified. **Do not assume or migrate to Fetch, Axios, or another library.** First inspect the repository for existing API utilities, generated clients, service modules, and established request patterns. Follow the existing approach. If no approach exists, ask for clarification before introducing a client when the choice affects architecture or dependencies.

### API boundaries

- Keep network requests out of presentational components when practical.
- Centralize shared request configuration and common response/error handling in the existing API layer.
- Organize API functions by feature or resource when that matches the current project structure.
- Give request and response data explicit TypeScript types. Do not assume external data matches a TypeScript interface; validate or safely narrow untrusted data at runtime when needed.
- Keep API-specific types separate from UI-only view models when their responsibilities differ.
- Avoid duplicating endpoint paths, headers, serialization, and error handling across components.
- Do not put secrets or privileged operations in browser code.

### Request lifecycle and errors

- Represent loading, success, empty, and error states clearly in the UI.
- Handle network failures, non-success HTTP responses, malformed or unexpected data, and relevant timeout or cancellation cases.
- Avoid swallowing errors or displaying raw server responses to users.
- Show concise, actionable user-facing messages while retaining useful diagnostic details for development without exposing sensitive data.
- Prevent stale requests from overwriting newer results where applicable.
- Cancel or ignore obsolete requests when components unmount or request parameters change, using the facilities supported by the project's chosen client.
- Avoid duplicate requests caused by unclear effects or event handling.
- Do not retry non-idempotent operations automatically unless the API and operation explicitly support safe retries.

### Forms and security

- Validate user input on the client for usability, but never treat client-side validation as a security boundary. The server must validate independently.
- Normalize input only where appropriate and preserve legitimate user content.
- Do not rely on client-side checks for authorization.
- Do not expose authentication tokens, personal data, or sensitive API responses in logs, URLs, analytics, or error messages.
- Follow the backend's documented authentication and session approach. Do not invent an authentication scheme.
- For user-generated content, render it safely as text by default. Do not inject raw HTML unless it is necessary, trusted, and properly sanitized.
- Protect forms against accidental duplicate submission and provide clear submission, success, and failure feedback.

## 5. State management

- Use local React state for state that is only needed by one component or a small component subtree.
- Use the existing Redux setup for shared application state that genuinely needs to be accessed across features.
- Follow the repository's existing Redux architecture, typed hooks, slice conventions, and async data patterns.
- Keep Redux state serializable. Do not store functions, DOM nodes, class instances, or other non-serializable values.
- Avoid duplicating server data in multiple places without a clear reason.
- Derive values from existing state rather than storing redundant copies.
- Keep reducers predictable and free of side effects. Put asynchronous work in the project's established middleware or async layer.
- Do not add another state-management library without explicit justification.

## 6. Routing

- Follow the existing React Router 8 route configuration and project conventions.
- Use the router's navigation and data APIs where appropriate instead of manually manipulating browser history.
- Keep route definitions readable and avoid duplicating route paths.
- Handle unknown routes with a useful not-found page.
- Ensure navigation links have meaningful labels and correct destinations.
- Preserve intended scroll, loading, and error behavior when changing routes.
- Do not assume a route is protected merely because its UI is hidden; authorization must be enforced by the server or API.

## 7. Testing

Use the testing tools already configured in the repository. The intended testing toolkit includes **Vitest, Playwright, Cypress, and manual testing**. Inspect `package.json` and existing test configuration before deciding where or how to add tests. Do not install or configure a second tool unnecessarily.

### Vitest

- Use Vitest for focused unit and component-level tests according to the current project setup.
- Test meaningful behavior, not implementation details.
- Cover normal cases, boundary conditions, invalid input, and failure states.
- Mock network boundaries and external services rather than depending on live APIs in unit tests.
- Keep tests deterministic, isolated, and independent of execution order.
- Use descriptive test names that explain the expected behavior.

### Playwright and Cypress

- Inspect the repository to determine which E2E scenarios belong to Playwright and which belong to Cypress. Avoid duplicating the same coverage in both tools without a specific reason.
- Use end-to-end tests for critical user journeys, navigation, forms, and important responsive interactions.
- Prefer stable selectors such as accessible roles, labels, and text. Avoid brittle selectors tied to styling or DOM structure.
- Do not use arbitrary fixed waits when a reliable condition, locator, or network state can be awaited.
- Keep tests independent and clean up data or state they create.
- Use test fixtures and controlled test data where possible. Do not make production data a test dependency.
- Include failure and validation paths for important forms and API-backed flows.

### Manual testing

For UI changes, manually check as applicable:

- Desktop, tablet, and mobile layouts.
- Keyboard-only navigation and visible focus.
- Forms, validation messages, loading states, empty states, and error states.
- Links, buttons, menus, dialogs, and route transitions.
- Image loading, text wrapping, overflow, and layout stability.
- Browser console errors and failed network requests.
- Reduced-motion behavior and basic accessibility.

### Test quality

- Add or update tests when behavior changes or a bug is fixed.
- Test user-observable behavior and important edge cases.
- Do not weaken or delete valid tests merely to make a change pass.
- Keep test data representative but free of real personal or secret information.
- Run the relevant tests after changes. Run the broader suite when the change has cross-feature impact.
- Report the exact checks run and any failures or limitations.

## 8. Definition of done

Before considering a task complete:

1. The change meets the requested behavior and follows the existing project architecture.
2. TypeScript types are accurate and there are no avoidable type errors.
3. UI behavior is responsive and accessible for the affected flows.
4. Loading, empty, success, and error states are handled where relevant.
5. Relevant Vitest, Playwright, Cypress, or manual checks have been completed as appropriate.
6. No secrets, sensitive data, or unnecessary dependencies have been introduced.
7. No unrelated files or behavior have been changed.
8. The final summary states what changed, which checks were run, and anything that remains unresolved.

## 9. When information is missing

- Inspect the repository before asking questions; the answer may already be established in code or configuration.
- Do not guess API providers, endpoints, authentication behavior, environment-variable names, deployment configuration, or backend contracts.
- If an architectural decision is necessary and cannot be inferred safely, ask one focused question before proceeding.
- If a task can be completed safely without the missing detail, proceed using the least-assumptive approach and document the assumption.
