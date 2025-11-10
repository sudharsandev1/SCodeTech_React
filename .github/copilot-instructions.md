# Copilot Instructions for AI Agents

## Project Overview
This is a Vite-powered React application for S CodeTech, focused on displaying a list of programming courses. The main UI consists of a navigation bar, a dynamic course list, and a footer. Courses are rendered as cards with images, names, descriptions, and prices.

## Architecture & Key Files
- **Entry Point:** `src/main.jsx` mounts the `App` component.
- **App Layout:** `src/App.jsx` composes the UI from `Navbar`, `CourseList`, and `Footer`.
- **Course List:** `src/CourseList.jsx` defines and sorts the course data, passing props to `Course`.
- **Course Card:** `src/Course/Course.jsx` renders individual course cards using props and CSS modules.
- **Assets:** Images for courses are stored in `src/assets/`.
- **Styling:** Uses both global CSS (`App.css`, `index.css`) and CSS modules (`Course.module.css`).

## Developer Workflows
- **Start Dev Server:** `npm run dev` (uses Vite)
- **Build for Production:** `npm run build`
- **Preview Production Build:** `npm run preview`
- **Linting:** `npm run lint` (ESLint config in `eslint.config.js`)

## Patterns & Conventions
- **Component Props:** Course data is passed as props; use `PropTypes` for validation (see `Course.jsx`).
- **Course Sorting:** Courses are sorted by price descending before rendering.
- **Default Props:** `Course` uses default props for images.
- **Naming:** Component files are PascalCase; assets are referenced via imports.
- **Strict Linting:** Unused variables must be ignored with a leading uppercase or underscore (see ESLint config).
- **Module Imports:** Use relative imports for components and assets.

## External Dependencies
- **React 19** and **React DOM 19**
- **Vite** (with custom override in `package.json`)
- **PropTypes** for runtime prop validation
- **ESLint** with React Hooks and Refresh plugins

## Integration Points
- **No backend/API calls**; all course data is static in `CourseList.jsx`.
- **Images:** Use imported assets for course images; fallback/defaults handled in `Course.jsx`.

## Example: Adding a New Course
1. Add image to `src/assets/`
2. Add course object to `Courses` array in `CourseList.jsx`
3. Ensure all required props are provided

## Troubleshooting
- If the dev server fails, check Vite version override in `package.json`.
- For lint errors, review ESLint rules in `eslint.config.js`.

---
For questions or missing conventions, ask the user for clarification or examples from their workflow.
