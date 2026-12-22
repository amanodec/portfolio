# Repository Guidelines

## Copy & Style
- **Never use em dashes** anywhere in this repository (UI copy, HTML metadata, titles, comments, tests, or documentation). Use commas, colons, periods, parentheses, or middots (`·`) instead.
- This rule is enforced automatically by `npm run lint` (`scripts/lint.mjs`).

## Verification
- Run `npm run lint && npm run typecheck && npm run test:motion && npm run build && npm run test:smoke` after making code or copy changes.
