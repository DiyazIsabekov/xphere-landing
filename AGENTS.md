# Repository Guidelines

## Instructions for Agents

Carry out every authorized task step you can complete yourself. Start the application when needed, run the relevant tests and checks, and verify the result directly. Ask the user to step in only when a step requires their access, approval, or direct interaction.

Do not use the Sites skill (`sites:sites`) for work in this repository.

## Project Overview

This Next.js landing page for Xphere targets event agency producers and brand marketers planning exhibitions and product launches in the UAE. Its primary action is to start a project inquiry.

## Project Structure

- Use `app/` for App Router pages, layouts, and styles. Start with `app/page.tsx` for the landing page and `app/layout.tsx` for the shared document layout and metadata.
- Put shared components in `components/` and shadcn-compatible UI primitives in `components/ui/`, the `@/components/ui` alias target. Global styles and Tailwind utilities live in `app/globals.css`.
- Store approved images and other static assets in `public/`. Use descriptive filenames such as `interactive-exhibit.webp` and write meaningful alt text for images that convey information.

## Development Commands

- `npm ci` installs the dependencies from `package-lock.json`.
- `npm run dev` starts the local development server.
- `npm run build` checks that the production build succeeds.
- `npm start` serves the production build locally.
- `npm run lint` and `npm run typecheck` check source quality and types.

## Coding Style

Use TypeScript, two-space indentation, and descriptive names. Use `PascalCase` for React components and `camelCase` for functions and variables. Follow the lint and formatting configuration when it is added. Keep interactive components small and use semantic HTML for headings, links, buttons, and forms.

Use Phosphor Icons for all interface icons in this project.

## Verification

There is currently no automated test runner or coverage target. Run the production build and check the page at desktop and mobile widths. Verify navigation and focus with the keyboard. Test invalid fields and a valid inquiry draft without sending an email.

## Commits and Pull Requests

Use short, imperative commit subjects such as `Add project inquiry section`. Describe the user-facing change and how you verified it in the pull request. Link the related issue or brief when available. Include desktop and mobile screenshots for visual changes.
