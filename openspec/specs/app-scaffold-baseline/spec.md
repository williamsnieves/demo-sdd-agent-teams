# app-scaffold-baseline Specification

## Purpose
TBD - created by archiving change add-app-foundation-react-ts-vite-vitest. Update Purpose after archive.
## Requirements
### Requirement: Project scaffold uses React + TypeScript + Vite
The project SHALL use React 19, TypeScript ~6.0, and Vite 8 as the core scaffold. `npm run dev` SHALL start the development server. `npm run build` SHALL produce a production bundle without TypeScript errors. `npm run lint` SHALL report zero errors on a clean codebase.

#### Scenario: Development server starts
- **WHEN** `npm run dev` is executed in the project root
- **THEN** the Vite dev server starts and the application is accessible in a browser

#### Scenario: Production build succeeds
- **WHEN** `npm run build` is executed
- **THEN** the build completes without TypeScript or bundler errors

#### Scenario: Lint passes on clean codebase
- **WHEN** `npm run lint` is executed on the committed codebase
- **THEN** ESLint reports zero errors

### Requirement: Vitest is configured as the test runner
The project SHALL use Vitest 4 with `globals: true`, `jsdom` environment, and `setupFiles: ['src/setupTests.ts']`. `src/setupTests.ts` SHALL import `@testing-library/jest-dom` to make DOM matchers available globally. `npm run test -- --run` SHALL execute all tests and exit with a non-zero code if any test fails.

#### Scenario: Test suite runs and passes
- **WHEN** `npm run test -- --run` is executed
- **THEN** all tests pass and Vitest exits with code 0

#### Scenario: setupTests loads jest-dom matchers
- **WHEN** a test file uses a matcher like `toBeInTheDocument()`
- **THEN** the matcher is available without an explicit import in the test file

### Requirement: Tailwind CSS v3 and Zustand are installed and functional
Tailwind CSS v3 SHALL be configured via `tailwind.config.js` and `postcss.config.js`. Zustand v5 SHALL be installed and usable as the state management layer. Both SHALL be verified by the existing working application.

#### Scenario: Tailwind utility classes render correctly
- **WHEN** a component uses a Tailwind utility class (e.g. `bg-blue-600`)
- **THEN** the corresponding styles are applied in the browser

#### Scenario: Zustand store initialises without errors
- **WHEN** the application loads
- **THEN** the Zustand store initialises with the defined initial state and no console errors appear

