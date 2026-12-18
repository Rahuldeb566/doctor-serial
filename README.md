# SerialCare — Doctor Serial Design Test

A bilingual, responsive prototype for booking and managing a doctor's **serial** (a place in a queue, not a fixed appointment time) in a district town in Bangladesh.

**[View the Figma design — Doctor Serial Test](https://www.figma.com/design/xcWRz7TjpR6U4P8jntzEzR?node-id=1-1984)**

[Flow and key screens (SVG)](public/serialcare-flow.svg) · [Figma frame and interaction guide](FIGMA.md)

## Run locally

Use Node.js 22.18+ (22.x) and pnpm 10.34.3. No environment variables, database or API keys are needed.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open the local URL printed by Vite. Use **fictional information only**. The demo opens on the patient view at widths up to 720px and the assistant desk on wider screens. Both views use the same in-memory data **in one tab**. Refreshing resets the demo.

Open **Design system** in the navigation (or append `#design-system` to the local URL) to inspect components and download 15 SVG boards and JSON tokens.

## Try the two roles

1. Select **Patient view**. Use **English** to switch from Bangla if preferred. Dr. Mahmud Hasan has open places, Dr. Sabrina Ahmed is 30 minutes late and Dr. Anis Rahman is full.
2. Choose Dr. Sabrina Ahmed → **Book serial** → **Someone else**. Enter a fictional name and `০১৭০০০০০০০০` or `01700000000`. Confirm. Serial 11 has seven people waiting ahead, plus one visit in progress.
3. Choose **I’m coming**. Switch to **Assistant desk**. Search for the name to see **Confirmed**, distinct from being physically checked in. Clear the search. Change the delay to **On time**.
4. Call the next patient twice. Return to **Patient view → My serials** and open the ticket: five people are waiting ahead. Advance twice more to see the arrival prompt at three. Check the patient in at the desk.
5. Explore **Skip → Skipped → Return** for an absent patient. For a pending booking, test **Cancel booking → Keep booking**, then confirm cancellation. The doctor regains one place; existing serials do not change.

## Decisions

### Who and what comes first

The brief describes long waits, paper queues and roughly 30% of booked patients not attending. I prioritized helping patients decide **when to travel**, enabling children to book for parents, and giving the assistant one ordered list for walk-ins and online bookings. These are design hypotheses based on the brief, not findings from a completed user study.

### Language choice

Patients start in Bangla because English should not be a prerequisite for getting care. English is one tap away and switching preserves form inputs. The form accepts Bengali and Latin digits. A caregiver enters the patient's name and their own contact number. The assistant desk uses concise English labels for this prototype; staff language preference still needs validation.

### Older adults and lower-cost phones

Patient text starts at 18px, primary controls are at least 56px high, and the patient's own serial is 72px. Labels remain visible while typing. A two-field form avoids passwords and date pickers. Words accompany icons and colors. A confirmation step protects against accidental cancellation. Local WebP portraits, a single-column mobile layout and no video or continuous polling limit unnecessary work. Google fonts have system fallbacks. Real low-end Android and assistive technology testing is still needed.

### Reducing no-shows without penalties

**I’m coming** signals intent; only the assistant records arrival. At five or fewer people waiting ahead the ticket suggests preparing, and at three or fewer it suggests checking in. These are **on-screen prompts**, not SMS, push or background reminders. Cancellation releases capacity immediately. An absent patient can be skipped and returned at their original serial position without interrupting the current consultation.

A pilot should compare no-shows per online booking, cancellations before the patient's turn, and median on-site waiting time with a paper-queue baseline. A skip alone is not a final no-show. No improvement is claimed yet.

### Estimates instead of fixed times

Estimate = 5 minutes × (people waiting ahead + 1 if a visit is in progress) + the assistant's current delay. Five minutes is a demo assumption, not a clinical promise. The estimate changes on queue updates, not with elapsed time. The assistant must clear a resolved delay. Cancelled, completed and skipped patients do not count toward the wait.

### Scope and privacy

No accounts, payment, prescriptions, medical records, automatic rebooking or real messaging. A production service would need verified booking access, staff authorization, protected personal data, durable and concurrency-safe bookings, cross-device updates and consent for reminders. The role switch is for evaluation only, not access control. The offline warning uses browser connectivity events; it cannot detect every network outage.

## Implementation and checks

React 19, TypeScript, Vite 8, Tailwind CSS 4 and Lucide. `src/api.ts` exposes an asynchronous **mock API**, not HTTP endpoints. `doctors()` returns sessions and capacity; `book()` checks capacity and assigns a serial; `update()`, `delay()` and `advance()` change the shared queue. `waitInfo()` derives estimates and reminders. `src/App.tsx` contains the screens and reusable form, session, badge, dialog and ticket components. `src/index.css` contains shared styles and responsive rules.

```sh
pnpm test              # Node test runner: phone input, availability, cancellation, estimates and queue transitions
pnpm exec tsc --noEmit # TypeScript
pnpm build             # production bundle in dist/
```
