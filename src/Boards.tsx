import {
  Activity,
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronRight,
  Clock3,
  ClockAlert,
  DoorOpen,
  Ellipsis,
  LayoutDashboard,
  Phone,
  Plus,
  Radio,
  Search,
  SkipForward,
  Smartphone,
  UserRound,
  Users,
  CheckCircle2,
  FastForward,
  X,
  Languages,
  Monitor,
  BellRing,
  LoaderCircle,
  TriangleAlert,
  Info,
  WifiOff,
  HeartPulse,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";

export const sections = [
  "Overview",
  "Brand identity",
  "Colors",
  "Typography",
  "Spacing & layout",
  "Icons",
  "Buttons",
  "Form elements",
  "Navigation",
  "Cards",
  "Status & feedback",
  "Tables",
  "Modals",
  "Healthcare",
  "Accessibility",
];
const teal = "#007F74",
  dark = "#005C54",
  ink = "#17273B",
  muted = "#607084",
  paper = "#F5F8FA",
  line = "#E1E7EC",
  white = "#FFFFFF",
  red = "#B03B36",
  mint = "#DEF7ED";
const colors = {
  primary: [
    "#F0FDFA",
    "#CCFBF1",
    "#99F6E4",
    "#5EEAD4",
    "#2DD4BF",
    "#14B8A6",
    teal,
    "#00675E",
    "#115E59",
    "#134E4A",
  ],
  neutral: [
    paper,
    "#EEF2F6",
    line,
    "#D5DFE6",
    "#8B99AB",
    muted,
    "#516277",
    "#435369",
    "#23364B",
    ink,
  ],
  success: [mint, "#087753"],
  warning: ["#FFEFD4", "#9B5A03"],
  error: ["#FFE7E4", red],
  info: ["#E2EEFF", "#205BAD"],
};
const sizes = {
  serial: 72,
  heading: 30,
  section: 23,
  card: 21,
  body: 18,
  compact: 16,
  table: 14,
  caption: 12,
};
const spacing = [4, 8, 12, 16, 20, 24, 32, 40, 48, 56, 64],
  radius = [8, 10, 14, 18, 999];
export const tokens = {
  colors,
  semantic: { surface: white, action: teal, ink, muted, line, dark },
  font: ["Inter", "Noto Sans Bengali"],
  sizes,
  spacing,
  radius,
  controls: { patient: 56, assistant: 46 },
  shadow: {
    button: "0 1px 2px #112a4210",
    card: "0 2px 5px #253e5406, 0 1px 2px #253e5405",
    overlay: "#10233866",
  },
};
const status = [
  "Waiting",
  "Confirmed",
  "Checked in",
  "Completed",
  "Skipped",
  "Cancelled",
  "Serving",
];
const symbols = {
  Activity,
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronRight,
  Clock3,
  ClockAlert,
  DoorOpen,
  Ellipsis,
  LayoutDashboard,
  Phone,
  Plus,
  Radio,
  Search,
  SkipForward,
  Smartphone,
  UserRound,
  Users,
  CheckCircle2,
  FastForward,
  X,
  Languages,
  Monitor,
  BellRing,
  LoaderCircle,
  TriangleAlert,
  Info,
  WifiOff,
  HeartPulse,
  Stethoscope,
};
export const number = (i: number) => String(i).padStart(2, "0");
function box(x: number, y: number, w: number, h: number, fill = white, r = 14, stroke = "none") {
  return <rect x={x} y={y} width={w} height={h} fill={fill} rx={r} stroke={stroke} />;
}
function txt(x: number, y: number, value: string | number, size = 18, color = ink, weight = 500) {
  return (
    <text
      x={x}
      y={y}
      fontSize={size}
      fill={color}
      fontWeight={weight}
      fontFamily={/[ঀ-৿]/.test(String(value)) ? "Noto Sans Bengali" : "Inter"}
    >
      {value}
    </text>
  );
}
function icon(I: LucideIcon, x: number, y: number, color = teal, size = 24) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size / 24})`}>
      <I size={24} color={color} strokeWidth={1.85} />
    </g>
  );
}
function btn(x: number, y: number, label: string, fill = teal, color = white, w = 208) {
  return (
    <g>
      {box(x, y, w, 56, fill, 10, fill === white ? "#D5DFE6" : "none")}
      <g textAnchor="middle">{txt(x + w / 2, y + 35, label, 18, color, 600)}</g>
    </g>
  );
}
function badge(x: number, y: number, i: number) {
  const [bg, fg] = [
    colors.warning,
    colors.info,
    colors.success,
    colors.success,
    colors.error,
    colors.error,
    colors.info,
  ][i];
  return (
    <g>
      {box(x, y, 145, 38, bg, 19)}
      <circle cx={x + 19} cy={y + 19} r={4} fill={fg} />
      {txt(x + 32, y + 25, status[i], 16, fg, 600)}
    </g>
  );
}
function logo(x: number, y: number, inverse = false) {
  return (
    <g>
      {box(x, y, 56, 56, inverse ? white : teal, 16)}
      {icon(Activity, x + 8, y + 8, inverse ? teal : white, 40)}
      {txt(x + 70, y + 41, "Serial", 36, inverse ? white : ink, 700)}
      {txt(x + 172, y + 41, "Care", 36, inverse ? "#99F6E4" : teal, 700)}
    </g>
  );
}
function content(i: number) {
  switch (i) {
    case 0:
      return (
        <>
          {box(48, 150, 1104, 338, dark, 22)}
          {logo(94, 195, true)}
          {txt(94, 356, "Design system", 72, white, 700)}
          {txt(94, 420, "Patient mobile   /   Assistant desk   /   বাংলা ও English", 26, "#CCFBF1")}
          {icon(Activity, 851, 196, "#5EEAD4", 236)}
          {sections.slice(1).map((s, j) => (
            <g key={s}>
              {txt(60 + Math.floor(j / 5) * 375, 555 + (j % 5) * 48, number(j + 1), 16, teal, 700)}
              {txt(105 + Math.floor(j / 5) * 375, 555 + (j % 5) * 48, s, 21)}
            </g>
          ))}
        </>
      );
    case 1:
      return (
        <>
          {[false, true].map((inv, j) => (
            <g key={j}>
              {box(48 + j * 560, 152, 544, 256, inv ? dark : white)}
              {logo(192 + 560 * j, 251, inv)}
            </g>
          ))}
          {txt(48, 482, "App mark", 22, ink, 700)}
          {[96, 64, 48, 32].map((s, j) => (
            <g key={s}>
              {box(48 + j * 142, 540, s, s, teal, s * 0.28)}
              {icon(Activity, 48 + j * 142 + s * 0.125, 540 + s * 0.125, white, s * 0.75)}
              {txt(48 + j * 142, 676, `${s} px`, 16, muted)}
            </g>
          ))}
          {txt(634, 482, "Usage", 22, ink, 700)}
          {[
            "Keep one mark-width of clear space.",
            "Use white on dark teal.",
            "Never stretch the pulse or split the name.",
          ].map((v, j) => (
            <g key={v}>{txt(634, 554 + j * 49, v, 19)}</g>
          ))}
        </>
      );
    case 2:
      return (
        <>
          {Object.entries(colors).map(([key, values], j) => {
            const x = j < 2 ? 48 : 48 + (j - 2) * 279,
              y = j < 2 ? 156 + j * 192 : 550;
            return (
              <g key={key}>
                {txt(x, y, key.toUpperCase(), 16, muted, 700)}
                {values.map((v, k) => (
                  <g key={v}>
                    {box(x + 110 * k, y + 18, 104, 74, v, 9, line)}
                    {txt(x + 110 * k, y + 119, j < 2 ? k * 100 || 50 : k ? "Text" : "Surface", 16)}
                    {txt(x + 110 * k, y + 144, v, 15, muted)}
                  </g>
                ))}
              </g>
            );
          })}
          {txt(
            48,
            774,
            "Primary 600  /  Actions                 Neutral 900  /  Text                 Neutral 50  /  Canvas",
            18,
            teal,
            600,
          )}
        </>
      );
    case 3:
      return (
        <>
          {txt(48, 160, "STYLE   /   PX", 15, muted, 700)}
          {txt(310, 160, "INTER", 15, teal, 700)}
          {txt(738, 160, "NOTO SANS BENGALI", 15, teal, 700)}
          {Object.entries(sizes).map(([k, s], j) => {
            const y = 262 + j * 70;
            return (
              <g key={k}>
                {txt(48, y, `${k}   /   ${s}`, 17, muted)}
                {txt(310, y, j ? "Your serial" : "21", s, ink, j < 4 ? 700 : 500)}
                {txt(738, y, j ? "আপনার সিরিয়াল" : "২১", s, ink, j < 4 ? 700 : 500)}
                {box(48, y + 16, 1104, 1, line, 0)}
              </g>
            );
          })}
        </>
      );
    case 4:
      return (
        <>
          {txt(48, 164, "Spacing   /   4px base", 22)}
          {spacing.map((s, j) => (
            <g key={s}>
              {box(48 + j * 98, 270 - s, s, s, teal, 2)}
              {txt(48 + j * 98, 306, s, 16)}
            </g>
          ))}
          {txt(48, 376, "Corner radius", 22)}
          {radius.map((r, j) => (
            <g key={r}>
              {box(48 + j * 220, 405, 190, 65, "#CCFBF1", r, teal)}
              {txt(76 + j * 220, 445, j === 4 ? "Full" : `${r}px`)}
            </g>
          ))}
          {["Mobile · 390 / 4", "Tablet · 1024 / 8", "Desktop · 1440 / 12"].map((s, j) => (
            <g key={s}>
              {txt(48 + j * 375, 550, s, 20)}
              {Array.from({ length: 4 * (j + 1) }, (_, k) => (
                <g key={k}>
                  {box(48 + j * 375 + (84 * k) / (j + 1), 575, 84 / (j + 1) - 6, 90, "#99F6E4", 3)}
                </g>
              ))}
            </g>
          ))}
          {txt(
            48,
            737,
            "Elevation   /   Button: 0 1 2 at 6%     •     Card: 0 2 5 at 2%     •     Dialog overlay: ink at 40%",
            19,
            muted,
          )}
        </>
      );
    case 5:
      return (
        <>
          {Object.entries(symbols).map(([k, I], j) => {
            const x = 48 + (j % 6) * 186,
              y = 147 + Math.floor(j / 6) * 102;
            return (
              <g key={k}>
                {box(x, y, 173, 92)}
                {icon(I, x + 72, y + 14, teal, 30)}
                <g textAnchor="middle">{txt(x + 86, y + 73, k, 15)}</g>
              </g>
            );
          })}
          {txt(
            48,
            785,
            "Lucide   /   24px grid   /   1.85 stroke   /   Pair unfamiliar symbols with a visible label.",
            17,
            muted,
          )}
        </>
      );
    case 6:
      return (
        <>
          {["Primary", "Secondary", "Outline", "Danger", "Ghost"].map((v, j) => (
            <g key={v}>{txt(211 + j * 190, 167, v, 17, muted)}</g>
          ))}
          {["Default", "Hover", "Pressed", "Focus", "Disabled", "Loading"].map((s, j) => (
            <g key={s}>
              {txt(48, 238 + j * 95, s, 17)}
              {[teal, "#CCFBF1", white, white, paper].map((v, k) => {
                const x = 210 + k * 190,
                  y = 202 + j * 95,
                  c = [white, dark, teal, red, teal][k];
                return (
                  <g key={k} opacity={j === 4 ? 0.5 : 1}>
                    {j === 3 && box(x - 4, y - 4, 178, 64, "none", 13, "#2168CC")}
                    {btn(
                      x,
                      y,
                      j === 5 ? "" : k === 3 ? "Cancel" : "Book serial",
                      j === 1 || j === 2
                        ? k === 0
                          ? j === 1
                            ? "#00675E"
                            : dark
                          : k === 3
                            ? "#FFE7E4"
                            : j === 1
                              ? "#E6F7F4"
                              : "#CCFBF1"
                        : v,
                      c,
                      170,
                    )}
                    {j === 5 && icon(LoaderCircle, x + 73, y + 16, c)}
                  </g>
                );
              })}
            </g>
          ))}
        </>
      );
    case 7:
      return (
        <>
          {["Empty", "Filled", "Focus", "Error", "Disabled", "Bangla"].map((v, j) => {
            const x = 48 + (j % 2) * 565,
              y = 169 + Math.floor(j / 2) * 146;
            return (
              <g key={v}>
                {txt(x, y, v + "   /   " + (j === 5 ? "মোবাইল নম্বর" : "Mobile number"), 18)}
                {box(
                  x,
                  y + 16,
                  510,
                  56,
                  j === 4 ? line : white,
                  10,
                  j === 2 ? teal : j === 3 ? red : "#D5DFE6",
                )}
                {txt(
                  x + 16,
                  y + 52,
                  [
                    "Enter mobile number",
                    "01700 000000",
                    "01700 |",
                    "017",
                    "Not available",
                    "০১৭০০ ০০০০০০",
                  ][j],
                  18,
                  j === 0 ? muted : ink,
                )}
                {j === 3 && txt(x, y + 100, "Enter 11 digits starting with 01.", 16, red)}
              </g>
            );
          })}
          {btn(48, 610, "Myself", mint, teal)}
          {btn(270, 610, "Someone else", white, ink)}
          {box(48, 726, 24, 24, teal, 5)}
          {icon(Check, 48, 726, white)}
          {txt(86, 744, "Confirmed")}
          <circle cx="367" cy="738" r="12" fill={white} stroke={teal} />
          <circle cx="367" cy="738" r="7" fill={teal} />
          {txt(393, 744, "Online")}
          {box(665, 722, 58, 32, teal, 16)}
          <circle cx="707" cy="738" r="12" fill={white} />
          {txt(742, 744, "Updates on")}
        </>
      );
    case 8:
      return (
        <>
          {box(48, 152, 1104, 110)}
          {logo(78, 179)}
          {icon(LayoutDashboard, 474, 194)}
          {txt(512, 213, "Assistant desk", 19, teal)}
          {icon(Smartphone, 714, 194, muted)}
          {txt(750, 213, "Patient view", 19, muted)}
          {box(470, 258, 191, 4, teal)}
          {box(48, 316, 1104, 96)}
          {["In queue   12", "Completed   6", "Skipped   1", "All patients   20"].map((s, j) => (
            <g key={s}>{txt(84 + j * 259, 372, s, 19, j ? muted : teal)}</g>
          ))}
          {box(82, 408, 139, 4, teal)}
          {txt(48, 493, "Language", 21)}
          {btn(48, 525, "বাংলা", white, teal)}
          {btn(273, 525, "English", white, teal)}
          {txt(620, 493, "Search", 21)}
          {box(620, 525, 532, 56, white, 10, line)}
          {icon(Search, 636, 541, muted)}
          {txt(677, 560, "Search name or phone", 18, muted)}
          {icon(ArrowLeft, 48, 676)}
          {txt(85, 695, "সব ডাক্তার ও আমার সিরিয়াল", 20, teal)}
        </>
      );
    case 9:
      return (
        <>
          {["Dr. Mahmud Hasan", "Dr. Sabrina Ahmed", "Dr. Anis Rahman"].map((s, j) => {
            const x = 48 + j * 374;
            return (
              <g key={s}>
                {box(x, 152, 354, 365)}
                {icon(Stethoscope, x + 24, 179, teal, 34)}
                {txt(x + 24, 259, s, 24, ink, 700)}
                {txt(
                  x + 24,
                  295,
                  ["Cardiologist", "Pediatrician", "Medicine specialist"][j],
                  18,
                  muted,
                )}
                {txt(
                  x + 24,
                  351,
                  ["4 serials left", "30 minutes late", "No serials left"][j],
                  19,
                  j ? "#9B5A03" : teal,
                )}
                {btn(
                  x + 24,
                  420,
                  j === 2 ? "Full" : "Book serial",
                  j === 2 ? line : teal,
                  j === 2 ? muted : white,
                  306,
                )}
              </g>
            );
          })}
          {["Active", "Confirmed", "Cancelled"].map((v, j) => (
            <g key={v}>
              {box(48 + j * 374, 548, 354, 182, j === 2 ? white : dark)}
              {txt(76 + j * 374, 600, v, 20, j === 2 ? red : white)}
              {txt(76 + j * 374, 685, "21", 65, j === 2 ? muted : white, 700)}
            </g>
          ))}
        </>
      );
    case 10:
      return (
        <>
          {status.map((s, j) => (
            <g key={s}>{badge(48 + 156 * j, 151, j)}</g>
          ))}
          {[CheckCircle2, ClockAlert, TriangleAlert, Info].map((I, j) => {
            const [bg, c] = [colors.success, colors.warning, colors.error, colors.info][j];
            return (
              <g key={j}>
                {box(48, 237 + j * 81, 1104, 66, bg)}
                {icon(I, 72, 258 + j * 81, c)}
                {txt(
                  116,
                  277 + j * 81,
                  [
                    "Attendance confirmed",
                    "Doctor running 30 minutes late",
                    "Booking cancelled",
                    "Five people are waiting ahead. Get ready to leave.",
                  ][j],
                  19,
                  c,
                )}
              </g>
            );
          })}
          {[Search, Users, WifiOff].map((I, j) => (
            <g key={j}>
              {box(48 + j * 374, 604, 354, 145)}
              {icon(I, 76 + j * 374, 632)}
              {txt(76 + j * 374, 710, ["No results", "Queue empty", "Offline · Retry"][j], 21)}
            </g>
          ))}{" "}
        </>
      );
    case 11:
      return (
        <>
          {box(48, 148, 1104, 612)}
          {["Serial", "Patient", "Source", "Status", "Action"].map((s, j) => (
            <g key={s}>{txt([79, 210, 495, 705, 951][j], 200, s, 16, muted)}</g>
          ))}
          {status.map((s, j) => {
            const y = 228 + j * 74;
            return (
              <g key={s}>
                {box(48, y, 1104, 1, line)}
                {txt(79, y + 44, number(9 + j))}
                {txt(
                  210,
                  y + 44,
                  [
                    "Fatema Begum",
                    "Mohammad Ali",
                    "Nusrat Jahan",
                    "Hasan Mahmud",
                    "Ayesha Siddika",
                    "Rafiqul Islam",
                    "Sultana Nasrin",
                  ][j],
                )}
                {txt(495, y + 44, j === 2 ? "Walk-in" : "Online", 17, muted)}
                {badge(705, y + 18, j)}
                {txt(
                  951,
                  y + 44,
                  ["Check in", "Check in", "Undo", "Details", "Return", "Details", "Skip"][j],
                  17,
                  teal,
                )}
              </g>
            );
          })}
        </>
      );
    case 12:
      return (
        <>
          {["Cancel booking?", "Add patient", "Set doctor delay"].map((s, j) => {
            const x = 48 + j * 374;
            return (
              <g key={s}>
                {box(x, 160, 354, 540)}
                {txt(x + 24, 225, s, 23, ink, 700)}
                {icon(X, x + 303, 205, muted)}
                {j === 0 ? (
                  <>
                    {txt(x + 24, 300, "Release serial 21?")}
                    {txt(x + 24, 337, "This can’t be undone.", 18, muted)}
                    {btn(x + 24, 489, "Yes, cancel booking", white, red, 306)}
                    {btn(x + 24, 565, "Keep booking", teal, white, 306)}
                  </>
                ) : j === 1 ? (
                  <>
                    {txt(x + 24, 305, "Patient name")}
                    {btn(x + 24, 326, "Rahim Ali", white, ink, 306)}
                    {txt(x + 24, 425, "Mobile number")}
                    {btn(x + 24, 446, "01700 000000", white, ink, 306)}
                    {btn(x + 24, 565, "Add to queue", teal, white, 306)}
                  </>
                ) : (
                  ["On time", "15 minutes", "30 minutes", "45 minutes", "60 minutes"].map(
                    (v, k) => (
                      <g key={v}>
                        {btn(x + 24, 277 + k * 74, v, k === 2 ? mint : white, teal, 306)}
                      </g>
                    ),
                  )
                )}
              </g>
            );
          })}
        </>
      );
    case 13:
      return (
        <>
          {box(48, 148, 498, 616)}
          {box(72, 172, 450, 204, dark)}
          <g textAnchor="middle">
            {txt(297, 220, "আপনার সিরিয়াল", 21, white)}
            {txt(297, 315, "২১", 72, white, 700)}
          </g>
          {txt(80, 430, "এখন চলছে   ০৮", 21)}
          {txt(284, 430, "আগে অপেক্ষায়   ১২", 21)}
          {txt(80, 503, "আনুমানিক অপেক্ষা: ৬৫ মিনিট", 22, teal)}
          {btn(76, 562, "আমি আসব", teal, white, 440)}
          {btn(76, 650, "সিরিয়াল বাতিল করুন", white, red, 440)}
          {box(575, 148, 577, 297, dark)}
          {icon(Radio, 609, 185, white)}
          {txt(650, 205, "Now serving", 20, white)}
          {txt(609, 303, "08", 78, white, 700)}
          {txt(765, 286, "Abdul Karim", 26, white)}
          {btn(609, 349, "Call next patient", white, teal, 252)}
          {btn(890, 349, "Skip", teal, white)}
          {["In queue   12", "Completed   6", "Skipped   1"].map((s, j) => (
            <g key={s}>
              {box(575 + j * 195, 480, 185, 96)}
              {txt(600 + j * 195, 535, s, 18)}
            </g>
          ))}
          {box(575, 603, 577, 70, colors.warning[0])}
          {txt(602, 646, "Doctor running 15 minutes late", 18, colors.warning[1])}
          {txt(589, 738, "Skipped patient", 20)}
          {btn(890, 700, "Return", white, teal)}
        </>
      );
    default:
      return (
        <>
          {["Readable text", "Touch targets", "Status", "Language", "Contrast", "Recovery"].map(
            (v, j) => {
              const y = 158 + j * 102;
              return (
                <g key={v}>
                  {box(48, y, 1104, 90)}
                  {txt(75, y + 53, v, 19, ink, 700)}
                  {icon(Check, 305, y + 32)}
                  {txt(
                    344,
                    y + 53,
                    [
                      "18px patient body",
                      "56px primary button",
                      "Text with symbol",
                      "বাংলা ও English",
                      "4.5:1 normal text target",
                      "Keep booking or cancel",
                    ][j],
                    18,
                    teal,
                  )}
                  {icon(X, 754, y + 32, red)}
                  {txt(
                    792,
                    y + 53,
                    [
                      "Tiny instructions",
                      "Small adjacent links",
                      "Color alone",
                      "English only",
                      "Faint text on white",
                      "Instant deletion",
                    ][j],
                    18,
                    red,
                  )}
                </g>
              );
            },
          )}
        </>
      );
  }
}
export function Board({ index }: { index: number }) {
  return (
    <svg
      width="1200"
      height="820"
      viewBox="0 0 1200 820"
      role="img"
      aria-label={sections[index]}
    >
      {box(0, 0, 1200, 820, paper, 0)}
      {txt(48, 51, "SERIALCARE     /     DESIGN SYSTEM", 15, teal, 700)}
      {txt(48, 109, sections[index], 40, ink, 700)}
      {txt(1045, 98, `${number(index)}   /   14`, 20, muted)}
      {content(index)}
    </svg>
  );
}
