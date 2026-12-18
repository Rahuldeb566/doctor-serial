# SerialCare — Figma frame plan

Use `public/serialcare-flow.svg` as a starting reference, not as the final interactive file. Follow the running app for the current bilingual copy and ticket. Create editable frames with Auto Layout. Build two prototype starting points: **Patient / P01** and **Assistant / A01**.

## 01 · Brief & flows

- Explain the serial system, long on-site waits and the brief's approximate 30% no-show rate. Identify the patient, caregiver and chamber assistant. Label untested assumptions.
- Patient: choose doctor → self or family → patient details → live ticket → confirm attendance → arrive and check in → called. Branch to cancellation or missed turn.
- Assistant: choose session → register walk-in or check in online patient → call next → complete visit. Branch to delay, skip or return.

## 02 · Design system

- Inter and Noto Sans Bengali. Patient body 18, headings 21/30, serial 72; desk table 14, current serial 78. Check Bengali line height and wrapping at 320px.
- Primary `#007F74`, ink `#17273B`, background `#F5F8FA`, divider `#E1E7EC`, white surfaces. Use text plus color for status.
- Make components for primary, outline and destructive buttons; labeled input with error; self/family selector; doctor card; availability, delay and offline notices; serial ticket; queue row; tabs; dialog; status badge. Include default, focus, pressed, disabled and relevant error variants.

## 03 · Patient mobile — 390 × 844, Bangla first

| Frame | Content and interaction |
| --- | --- |
| P01 Doctors | Clinic, date, open/late/full cards. Book Dr. Sabrina → P02. English → P01-EN. Full has no booking action. |
| P02 Patient details | Self selected. Someone else → P03. Valid confirm → P04. Invalid → E01. |
| P03 Caregiver | Patient's name and caregiver phone. Confirm → P04. |
| P04 Booked / live ticket | Serial ১১, serving ০৩, seven waiting ahead, estimated ৭০ min including ৩০ min delay. I’m coming → P05. Cancel → P08. |
| P05 Confirmed | Checkmark and attendance confirmation. Back → P06. |
| P06 My serials | Patient name, serial, doctor and status. Tap ticket → P05 or updated P07. |
| P07 Prepare / arrive | Variants at five and three waiting ahead. After check-in: wait near chamber. Called: show room ১০২. |
| P08 Cancel dialog | Keep → previous ticket. Confirm cancellation → P09. |
| P09 Cancelled | Place released. Back → P06 with cancelled state. |

Provide an English variant for the main booking path. Use the alternate language button to switch without clearing fields.

## 04 · Assistant web — 1440 × 1024, plus A01 at 1024 × 768

| Frame | Content and interaction |
| --- | --- |
| A01 Queue dashboard | Now serving, doctor/session, counts, tabs, search, patient rows. Call next → A06. |
| A02 Doctor picker | Choose session → updated A01. |
| A03 Add patient | Walk-in form → patient added dialog → A01 with checked-in row. |
| A04 Patient details | Confirmed vs checked in, undo check-in, skip and cancellation actions. |
| A05 Delay picker | On time or 15/30/45/60 minutes → A01 with delay. Show corresponding P04 variant. |
| A06 Queue progress | Previous patient completed, next serving. Skip → A07. |
| A07 Skipped tab | Return → A01 with patient restored. Include empty and search-no-results states. |

## 05 · Edge cases and review

E01 invalid phone and empty name; E02 no serials left; E03 delayed doctor; E04 cancelled; E05 offline/retry; E06 missed turn and contact assistant; E07 completed visit. Reuse component variants rather than duplicating full flows.

Use overlays for dialogs and links between frames for the main paths. Add labeled scenario links on the cover for alternate states; do not imply that static Figma frames exchange live data. Test both flows in Present mode. Share **Anyone with the link → Can view**, verify in a signed-out browser, then add the file URL to README.md.

### Usability checks to run before submission

Ask a consenting older adult and a caregiver to book with fictional data, identify their serial versus the one being served, explain when they would travel, and cancel without help. Ask a staff member to record a walk-in and recover a skipped patient. Record confusion and task completion without collecting medical details. Check 320px width, enlarged text, keyboard navigation, Android TalkBack and offline recovery. Report only tests actually performed.
