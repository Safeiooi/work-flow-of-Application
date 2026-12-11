# Unified design + Figma "Mock up UI Screen" page

Date: 2026-12-11 · Status: approved in chat (user replied with the Figma reference instead of a separate yes)

## Intent

The site is coursework for "Workflow of Application or Mock up UI Screen". Graders look for: understanding of the real process, happy path + decision + error path, and clear communication. Today the six pages use four unrelated looks (React paper/ink, purple kamphon brand, teal atlas, plain UX doc) and only the home page has dark mode.

## Goals

1. A Figma design file in the user's drafts: mobile screens of order A1042 laid out left to right like a Figma prototype board (reference: Bangchak Connect flow). Frame titles above each screen, orange connector lines with action labels ("กด ยืนยันออเดอร์"), a decision fork (ธนาคารอนุมัติ / ปฏิเสธ) splitting into two rows, numbered markers on UI parts that match the 11 workflow steps on the home page, and a system lane under the screens (API ร้าน, ฐานข้อมูล, Payment Gateway, ธนาคาร) with lines from each UI part to where its data goes and the payload on the line. Light page + dark page. Prototype links on buttons.
2. A new page `/mockup.html` (7th nav destination) that embeds that file with Figma's iframe embed code, switches between design view and clickable prototype, follows the site theme, and explains each number in HTML with the data payload.
3. One shared design layer for all pages: tokens (warm backdrop, white rounded cards, lavender / coral / apricot / pink accents; dark: near-black cards with lime / yellow / violet), one header + nav with a theme toggle, dark mode on every page. Existing lesson content and simulators keep working.

## Non-goals

- Rewriting legacy vanilla-JS pages in React (option B, not chosen).
- Screenshots of real third-party apps (copyright, brand impersonation). Mockups are original A1042 screens in device frames; real-app references are links.

## Anti-goals

- Generic "AI" look: gradient hero blobs, emoji icons, glassmorphism, centered everything, purple-to-pink gradients.
- Breaking existing deep links (`/#step=bank`, `/order.html#krapao`, `/mood-tone.html#prototype`).

## Constraints

- Figma account is Starter (free): drafts only, 1 variable mode, ≤3 pages per file. Dark version is a recolored copy, not a variable mode.
- The embed only works for visitors after the user sets Share → "Anyone with the link · can view". Claude cannot change sharing.
- Static Vite site on Vercel; legacy pages are copied into dist by the `preserve-lessons` plugin, so new root `.html` files ship automatically.
- Push / deploy only after the user says yes.

## Approaches considered

- Embed: Figma iframe embed code (user's choice) vs exported PNGs. Embed chosen; theme handled by pointing the iframe at the light or dark page node.
- Unify: A shared CSS/JS layer (chosen, user passed over the question) vs B full React rewrite.

## Builder's calls

- Screen set: 1 เมนู, 2 ตะกร้า, 3 ชำระเงิน, 4 รอผลธนาคาร, fork → 5A ชำระสำเร็จ → 6A ติดตามออเดอร์ / 5B จ่ายไม่สำเร็จ → 6B เลือกบัตรใหม่ (loops back to 3).
- Fonts: Prompt (headings) + Sarabun (body), already used by the React app and available in Figma.
- Files: `assets/design-system.css` (tokens + overrides), theme toggle inside `assets/site-navigation.js`, new `mockup.html` + `assets/mockup.css` + `assets/mockup.js`.
