<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Portfolio spacing and opacity

- Use Tailwind `gap-3` from each section heading to its first entry. In Recent Work, the first entry is the GitHub name and commit row.
- Allow 5 spacing units at the top and bottom of each section, for 10 units total between adjacent sections. Center visible dividers in that gap. Keep the gap before Recent Work at 5 units and its divider invisible. Use 5 units between Education and the footer.
- Use 80% opacity for left-hand entry text and 60% for right-hand entry text across Recent Work, Experience, and Education. Preserve these values inside expanded Experience cards and throughout the morph animation. Apply the opacity to the text inside the animated elements so Motion cannot override it.
- Keep section headings at 50% opacity on both sides. Keep sections at full opacity after their entrance animations so section-wide dimming does not alter the entry contrast.
