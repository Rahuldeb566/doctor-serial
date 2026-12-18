import {
  lazy,
  Suspense,
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
  type ReactNode,
} from "react";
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
  Layers,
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
} from "lucide-react";
import { api, type Doctor, type Patient, pending, num, normalizePhone, waitInfo } from "./api";
const DesignSystem = lazy(() => import("./DesignSystem"));
const Bangla = createContext(false);
function useCopy() {
  return copyFor(useContext(Bangla));
}
function copyFor(bn: boolean) {
  const t = (en: string, local: string) => (bn ? local : en);
  const n = (value: string | number) =>
    bn ? String(value).replace(/\d/g, (x) => "০১২৩৪৫৬৭৮৯"[Number(x)]) : String(value);
  return { bn, t, n };
}
const localDoctors = [
  ["ডা. মাহমুদ হাসান", "হৃদরোগ বিশেষজ্ঞ", "বিকেল ৪টা – রাত ৮টা"],
  ["ডা. সাবরিনা আহমেদ", "শিশুরোগ বিশেষজ্ঞ", "বিকেল ৩টা – সন্ধ্যা ৭টা"],
  ["ডা. আনিস রহমান", "মেডিসিন বিশেষজ্ঞ", "বিকেল ৫টা – রাত ৮টা"],
];
const localStatus = {
  Waiting: "অপেক্ষায়",
  "Checked in": "চেম্বারে এসেছেন",
  Serving: "আপনার পালা",
  Cancelled: "বাতিল",
  Skipped: "পালা পেরিয়ে গেছে",
  Completed: "দেখানো শেষ",
};
const today = (bn: boolean) =>
  new Date().toLocaleDateString(bn ? "bn-BD" : "en-GB", {
    weekday: "long",
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Dhaka",
  });
const date = today(false);
const phone = (p: Patient) => p.phone.slice(0, 5) + " " + p.phone.slice(5);
function Modal({
  title,
  close,
  children,
}: {
  title: string;
  close: () => void;
  children: ReactNode;
}) {
  const { t } = useCopy();
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    ref.current?.showModal();
  }, []);
  return (
    <dialog
      ref={ref}
      aria-label={title}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div className="stack p-6">
        <div className="row">
          <h2>{title}</h2>
          <button aria-label={t("Close", "বন্ধ করুন")} className="icon" onClick={close}>
            <X />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
function DoctorInfo({ d }: { d: Doctor }) {
  const { t } = useCopy();
  return (
    <div className="flex items-center gap-3">
      <img className="portrait" src={`/profile${d.id}.webp`} alt="" />
      <div>
        <h3>{t(d.name, localDoctors[d.id][0])}</h3>
        <p>{t(d.specialty, localDoctors[d.id][1])}</p>
      </div>
    </div>
  );
}
function Session({ d }: { d: Doctor }) {
  const { t, n } = useCopy();
  return (
    <div className="session">
      <span>
        <Clock3 />
        {t(d.time, localDoctors[d.id][2])}
      </span>
      <span>
        <DoorOpen />
        {t("Room", "কক্ষ")} {n(d.room)}
      </span>
    </div>
  );
}
function Notice({ d }: { d: Doctor }) {
  const { t, n } = useCopy();
  return d.delay > 0 ? (
    <div className="notice">
      <ClockAlert />
      {t(`Doctor running ${d.delay} minutes late`, `ডাক্তার ${n(d.delay)} মিনিট দেরিতে দেখছেন`)}
    </div>
  ) : null;
}
function Booking({
  d,
  mine,
  save,
}: {
  d: Doctor;
  mine: boolean;
  save: (name: string, phone: string) => void;
}) {
  const { bn, t, n } = useCopy();
  const [error, setError] = useState("");
  const [family, setFamily] = useState(false);
  return (
    <form
      noValidate
      className="stack"
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const name = String(data.get("name")).trim(),
          mobile = normalizePhone(String(data.get("phone")));
        const invalid = !name ? "name" : !/^01[3-9]\d{8}$/.test(mobile) ? "phone" : "";
        setError(invalid);
        if (invalid) {
          (e.currentTarget.elements.namedItem(invalid) as HTMLInputElement).focus();
          return;
        }
        save(name, mobile);
      }}
    >
      <DoctorInfo d={d} />
      <Session d={d} />
      <Notice d={d} />
      {!d.left ? (
        <div className="notice">
          {t(
            "No serials left today. Choose another doctor.",
            "আজ আর সিরিয়াল নেই। অন্য ডাক্তার বেছে নিন।",
          )}
        </div>
      ) : (
        <>
          {mine && (
            <div>
              <strong>{t("Who is visiting?", "কার জন্য সিরিয়াল নিচ্ছেন?")}</strong>
              <div className="options mt-2">
                {[t("Myself", "নিজের জন্য"), t("Someone else", "অন্যের জন্য")].map((v, i) => (
                  <button
                    key={v}
                    type="button"
                    aria-pressed={family === !!i}
                    onClick={() => setFamily(!!i)}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>
          )}
          <label>
            {t(family ? "Their full name" : "Patient name", "রোগীর পুরো নাম")}
            <input
              required
              pattern=".*\S.*"
              maxLength={60}
              placeholder={t("Enter full name", "এখানে নাম লিখুন")}
              aria-invalid={error === "name"}
              name="name"
            />
          </label>
          <label>
            {t(
              family ? "Your contact number" : "Mobile number",
              family ? "আপনার যোগাযোগের নম্বর" : "মোবাইল নম্বর",
            )}
            <input
              type="tel"
              required
              aria-invalid={error === "phone"}
              inputMode="tel"
              maxLength={20}
              placeholder={t("01700 000000", "০১৭০০ ০০০০০০")}
              name="phone"
            />
          </label>
          {error && (
            <p className="error" role="alert">
              {error === "name"
                ? t("Enter the patient’s name.", "রোগীর নাম লিখুন।")
                : t(
                    "Enter an 11-digit mobile number starting with 01.",
                    "০১ দিয়ে শুরু করে ১১ সংখ্যার মোবাইল নম্বর লিখুন।",
                  )}
            </p>
          )}
          <p>
            {t("Next serial", "পরবর্তী সিরিয়াল")}: <strong>{n(num(d.patients.length + 1))}</strong> ·{" "}
            {today(bn)}
          </p>
          <button className="btn primary">
            {mine ? t("Confirm booking", "সিরিয়াল নিশ্চিত করুন") : "Add to queue"}
            <ArrowRight />
          </button>
        </>
      )}
    </form>
  );
}
function Guide() {
  return (
    <div className="stack guide">
      <h3>
        <Smartphone />
        Patient or caregiver
      </h3>
      <p>
        Choose a doctor → Book for yourself or someone else → Confirm attendance → Follow the live
        serial → Check in at the desk.
      </p>
      <p>
        Can’t go? Cancel to free the place. When the doctor is late, the ticket shows the updated
        delay.
      </p>
      <h3>
        <Monitor />
        Chamber assistant
      </h3>
      <p>
        Choose a session → Add walk-ins or check in online bookings → Call next to finish the
        current visit and advance → Skip absent patients or return them to the queue.
      </p>
      <h3>Design system</h3>
      <a className="back underline" href="/serialcare-flow.svg" download>
        Download flow & key screens for Figma (SVG)
      </a>
      <div className="flex gap-2 flex-wrap">
        {["Waiting", "Checked in", "Completed", "Skipped", "Cancelled"].map((s) => (
          <Badge key={s} text={s} />
        ))}
      </div>
      <p>
        Teal actions change the queue. Outlined buttons offer alternatives. Text and symbols
        accompany color to keep states readable.
      </p>
      <p>
        Demo only. Use fictional details. Both views share one temporary queue until you refresh.
      </p>
    </div>
  );
}
function Badge({ text }: { text: string }) {
  return (
    <span className="badge" data-status={text}>
      <i />
      {text}
    </span>
  );
}
const tabs = ["In queue", "Completed", "Skipped", "All patients"];
export default function App() {
  const [system, showSystem] = useState(location.hash === "#design-system");
  useEffect(() => {
    function route() {
      showSystem(location.hash === "#design-system");
      window.scrollTo(0, 0);
    }
    window.addEventListener("hashchange", route);
    return () => window.removeEventListener("hashchange", route);
  }, []);
  const [doctors, setDoctors] = useState<Doctor[]>([]),
    [id, select] = useState(0),
    [view, setView] = useState<"desk" | "find" | "book" | "ticket">(
      window.matchMedia("(max-width: 720px)").matches ? "find" : "desk",
    ),
    [modal, open] = useState(""),
    [serial, pick] = useState(0),
    [filter, tab] = useState(0),
    [query, search] = useState("");
  const [bangla, setBangla] = useState(true);
  const { bn, t, n } = copyFor(view !== "desk" && bangla);
  const [offline, setOffline] = useState(!navigator.onLine);
  useEffect(() => {
    function check() {
      setOffline(!navigator.onLine);
    }
    window.addEventListener("online", check);
    window.addEventListener("offline", check);
    return () => {
      window.removeEventListener("online", check);
      window.removeEventListener("offline", check);
    };
  }, []);
  useEffect(() => {
    document.documentElement.lang = !system && bn ? "bn" : "en";
  }, [bn, system]);
  useEffect(() => {
    api.doctors().then(setDoctors);
  }, []);
  if (system)
    return (
      <Suspense fallback={<p className="p-6">Loading design system…</p>}>
        <DesignSystem />
      </Suspense>
    );
  const d = doctors[id];
  if (!d) return null;
  const desk = view === "desk",
    q = d.patients,
    current = q.find((p) => p.status === "Serving"),
    selected = q[serial - 1],
    groups = [
      q.filter(pending),
      q.filter((p) => p.status === "Completed"),
      q.filter((p) => p.status === "Skipped"),
      q,
    ],
    waiting = groups[0],
    rows = groups[filter].filter((p) =>
      `${p.name} ${p.phone} ${num(p.serial)}`
        .toLowerCase()
        .includes(
          normalizePhone(query).match(/^\d+$/) ? normalizePhone(query) : query.trim().toLowerCase(),
        ),
    );
  function reset() {
    tab(0);
    search("");
  }
  function close() {
    open("");
  }
  async function sync(action: Promise<unknown>) {
    await action;
    setDoctors(await api.doctors());
    close();
  }
  async function save(name: string, mobile: string) {
    try {
      const n = await api.book(id, name, mobile, !desk);
      pick(n);
      setDoctors(await api.doctors());
      close();
      reset();
      if (!desk) {
        setView("ticket");
        window.scrollTo(0, 0);
      } else open("Patient added");
    } catch {
      open("No serials left");
    }
  }
  function ticket(doc: Doctor, p: Patient) {
    select(doc.id);
    pick(p.serial);
    setView("ticket");
    window.scrollTo(0, 0);
  }
  const mine = doctors.flatMap((doc) =>
    doc.patients.filter((p) => p.mine).map((p) => ({ doc, p })),
  );
  const change = (p: Patient, status: Patient["status"]) =>
    sync(api.update(id, p.serial, { status }));
  return (
    <Bangla.Provider value={bn}>
      <header>
        <div className="wrap row">
          <div className="brand">
            <span>
              <Activity />
            </span>
            Serial<b>Care</b>
          </div>
          <nav>
            <button aria-pressed={desk} onClick={() => setView("desk")}>
              <LayoutDashboard />
              {t("Assistant desk", "সহকারীর ডেস্ক")}
            </button>
            <button aria-pressed={!desk} onClick={() => setView("find")}>
              <Smartphone />
              {t("Patient view", "রোগীর পাতা")}
            </button>
            <a href="#design-system" className="system-link" aria-label="Design system">
              <Layers />
              <span>Design system</span>
            </a>
          </nav>
          <button
            className={desk ? "profile" : "language"}
            onClick={() => (desk ? open("Prototype guide") : setBangla(!bangla))}
            aria-label={desk ? "Open prototype guide" : t("বাংলায় দেখুন", "View in English")}
          >
            {desk ? (
              <>
                <img src="/profile3.webp" alt="" />
                <div>
                  Rakib Hasan<p>Assistant</p>
                </div>
                <ChevronDown />
              </>
            ) : (
              <>
                <Languages />
                {t("বাংলা", "English")}
              </>
            )}
          </button>
        </div>
      </header>
      {offline && (
        <div role="alert" className="notice wrap mt-4 flex-wrap">
          {t(
            "You’re offline. Reconnect to continue.",
            "ইন্টারনেট সংযোগ নেই। সংযোগ ফিরে এলে আবার চেষ্টা করুন।",
          )}
          <button className="btn" onClick={() => setOffline(!navigator.onLine)}>
            {t("Retry", "আবার চেষ্টা করুন")}
          </button>
        </div>
      )}
      <div inert={offline}>
        {desk ? (
          <main className="wrap">
            <div className="row title">
              <div className="flex items-center heading">
                <h1>Today’s queue</h1>
                <span>
                  <CalendarDays />
                  {date}
                </span>
              </div>
              <div className="actions">
                <button className="btn" onClick={() => open("Set doctor delay")}>
                  <ClockAlert />
                  {d.delay ? `${d.delay} min late` : "Set delay"}
                </button>
                <button className="btn primary" onClick={() => open("Add patient")}>
                  <Plus />
                  Add patient
                </button>
              </div>
            </div>
            <div className="dashboard">
              <section className="hero stack">
                <div className="row">
                  <h3>
                    <Radio />
                    Now serving
                  </h3>
                  <span className="live">
                    <i />
                    Live
                  </span>
                </div>
                <div className="person" aria-live="polite">
                  <strong>{current ? num(current.serial) : "–"}</strong>
                  <div>
                    <h2>{current?.name || "Ready to start"}</h2>
                    {current && (
                      <span>
                        <Phone />
                        {phone(current)}
                      </span>
                    )}
                  </div>
                </div>
                <div className="actions">
                  <button
                    className="btn"
                    disabled={!current && !waiting.length}
                    onClick={() => sync(api.advance(id, false))}
                  >
                    {waiting.length ? "Call next patient" : "Finish visit"}
                    <ArrowRight />
                  </button>
                  <button
                    className="btn ghost"
                    disabled={!current}
                    onClick={() => sync(api.advance(id, true))}
                  >
                    <SkipForward />
                    Skip
                  </button>
                </div>
              </section>
              <section className="panel summary">
                <button className="row w-full text-left" onClick={() => open("Choose a doctor")}>
                  <DoctorInfo d={d} />
                  <span className="icon">
                    <ChevronDown />
                  </span>
                </button>
                <Session d={d} />
                <div className="stats">
                  {[Users, CheckCircle2, FastForward].map((Icon, i) => (
                    <button
                      onClick={() => {
                        tab(i);
                        search("");
                      }}
                      key={i}
                    >
                      <span>
                        <Icon />
                        {tabs[i]}
                      </span>
                      <strong>{groups[i].length}</strong>
                    </button>
                  ))}
                </div>
              </section>
            </div>
            <section className="panel list">
              <div className="row toolbar">
                <div className="tabs">
                  {tabs.map((t, i) => (
                    <button key={t} aria-pressed={filter === i} onClick={() => tab(i)}>
                      {t}
                      <small>{groups[i].length}</small>
                    </button>
                  ))}
                </div>
                <label className="search">
                  <Search />
                  <input
                    type="search"
                    placeholder="Search name or phone"
                    aria-label="Search name or phone"
                    value={query}
                    onChange={(e) => search(e.target.value)}
                  />
                </label>
              </div>
              <div className="entry labels">
                <div>Serial</div>
                <div>Patient name</div>
                <div>Phone number</div>
                <div>Source</div>
                <div>Status</div>
                <div>Actions</div>
              </div>
              {rows.map((p) => (
                <div className="entry" key={p.serial}>
                  <strong>{num(p.serial)}</strong>
                  <div className="name">
                    <span className={"initial tone" + (p.serial % 5)}>
                      {p.name
                        .split(/\s+/)
                        .slice(0, 2)
                        .map((n) => n[0])
                        .join("")
                        .toUpperCase()}
                    </span>
                    <div>
                      {p.name}
                      <p>{phone(p)}</p>
                    </div>
                  </div>
                  <div>{phone(p)}</div>
                  <span>
                    {p.source === "Online" ? <Smartphone /> : <UserRound />}
                    {p.source}
                  </span>
                  <div>
                    <Badge text={p.confirmed && p.status === "Waiting" ? "Confirmed" : p.status} />
                  </div>
                  <div className="tools">
                    {pending(p) ? (
                      <button
                        className="mini"
                        onClick={() => change(p, p.status === "Waiting" ? "Checked in" : "Waiting")}
                      >
                        {p.status === "Waiting" ? "Check in" : "Undo check-in"}
                      </button>
                    ) : (
                      p.status === "Skipped" && (
                        <button className="mini" onClick={() => change(p, "Checked in")}>
                          Return
                        </button>
                      )
                    )}
                    <button
                      className="icon"
                      aria-label={`Details for ${p.name}`}
                      onClick={() => {
                        pick(p.serial);
                        open("Patient details");
                      }}
                    >
                      <Ellipsis />
                    </button>
                  </div>
                </div>
              ))}
              {!rows.length && (
                <p className="p-10 text-center">
                  {query ? "No patients match your search." : "No patients in this group."}
                </p>
              )}
            </section>
          </main>
        ) : (
          <main className="patient stack">
            {view === "find" ? (
              <PatientHome
                doctors={doctors}
                mine={mine}
                ticket={ticket}
                choose={(doc) => {
                  select(doc.id);
                  setView("book");
                  window.scrollTo(0, 0);
                }}
              />
            ) : (
              <>
                <button className="back" onClick={() => setView("find")}>
                  <ArrowLeft />
                  {t("All doctors & serials", "সব ডাক্তার ও আমার সিরিয়াল")}
                </button>
                {view === "book" ? (
                  <>
                    <h1>{t("Patient details", "রোগীর তথ্য")}</h1>
                    <section className="panel p-5">
                      <Booking d={d} mine save={save} />
                    </section>
                  </>
                ) : (
                  selected && (
                    <Ticket
                      d={d}
                      p={selected}
                      confirm={() => sync(api.update(id, serial, { confirmed: true }))}
                      cancel={() => open("Cancel booking?")}
                    />
                  )
                )}
              </>
            )}
          </main>
        )}
      </div>
      {modal && (
        <Modal
          title={
            modal === "Cancel booking?"
              ? t(modal, "সিরিয়াল বাতিল করবেন?")
              : modal === "No serials left"
                ? t(modal, "সিরিয়াল নেই")
                : modal
          }
          close={close}
        >
          {offline ? (
            <div className="notice">
              {t(
                "Offline. Reconnect to continue.",
                "ইন্টারনেট সংযোগ নেই। সংযোগ ফিরে এলে আবার চেষ্টা করুন।",
              )}
            </div>
          ) : (
            <>
              {modal === "Prototype guide" ? (
                <Guide />
              ) : modal === "Choose a doctor" ? (
                doctors.map((doc) => (
                  <button
                    key={doc.id}
                    className="row text-left"
                    onClick={() => {
                      select(doc.id);
                      reset();
                      close();
                    }}
                  >
                    <DoctorInfo d={doc} />
                    {id === doc.id && <Check />}
                  </button>
                ))
              ) : modal === "Set doctor delay" ? (
                <>
                  <p>Show an updated delay on patient tickets for {d.name}.</p>
                  {[0, 15, 30, 45, 60].map((m) => (
                    <button className="btn" key={m} onClick={() => sync(api.delay(id, m))}>
                      {m ? `${m} minutes` : "On time"}
                      {d.delay === m && <Check />}
                    </button>
                  ))}
                </>
              ) : modal === "Add patient" ? (
                <Booking d={d} mine={false} save={save} />
              ) : modal === "No serials left" ? (
                <p>{t("This session is full.", "আজ আর সিরিয়াল নেই।")}</p>
              ) : modal === "Cancel booking?" ? (
                <>
                  <p>
                    {t(
                      `Release serial ${num(serial)} for ${selected.name}? This can’t be undone.`,
                      `${selected.name} এর ${n(num(serial))} নম্বর সিরিয়াল বাতিল করলে আর ফেরত পাবেন না।`,
                    )}
                  </p>
                  <button className="btn danger" onClick={() => change(selected, "Cancelled")}>
                    {t("Yes, cancel booking", "হ্যাঁ, বাতিল করুন")}
                  </button>
                  <button className="btn" onClick={close}>
                    {t("Keep booking", "না, সিরিয়াল রাখুন")}
                  </button>
                </>
              ) : (
                <>
                  <h3>
                    Serial {num(serial)} · {selected.name}
                  </h3>
                  <p>
                    {phone(selected)} · {selected.source} · {selected.status}
                  </p>
                  {pending(selected) && (
                    <>
                      <button className="btn" onClick={() => change(selected, "Skipped")}>
                        Mark as skipped
                      </button>
                      <button className="btn danger" onClick={() => open("Cancel booking?")}>
                        Cancel booking
                      </button>
                    </>
                  )}
                  <button className="btn primary" onClick={close}>
                    Done
                  </button>
                </>
              )}
            </>
          )}
        </Modal>
      )}
    </Bangla.Provider>
  );
}
function PatientHome({
  doctors,
  mine,
  ticket,
  choose,
}: {
  doctors: Doctor[];
  mine: { doc: Doctor; p: Patient }[];
  ticket: (doc: Doctor, p: Patient) => void;
  choose: (doc: Doctor) => void;
}) {
  const { t, n, bn } = useCopy();
  return (
    <>
      {mine.length > 0 && (
        <>
          <h2>{t("My serials", "আমার সিরিয়াল")}</h2>
          {mine.map(({ doc, p }) => (
            <button
              className="panel row p-4 text-left"
              key={`${doc.id}-${p.serial}`}
              onClick={() => ticket(doc, p)}
            >
              <div>
                <b>
                  {n(num(p.serial))} · {p.name}
                </b>
                <p>
                  {t(doc.name, localDoctors[doc.id][0])} · {t(p.status, localStatus[p.status])}
                </p>
              </div>
              <ChevronRight />
            </button>
          ))}
        </>
      )}
      <h1>{t("Book a serial", "সিরিয়াল নিন")}</h1>
      <p>
        {t("Green Life Clinic, Cumilla", "গ্রিন লাইফ ক্লিনিক, কুমিল্লা")}
        <br />
        {today(bn)}
      </p>
      {doctors.map((doc) => (
        <section className="panel stack p-5" key={doc.id}>
          <DoctorInfo d={doc} />
          <Session d={doc} />
          <Notice d={doc} />
          <div className="row availability">
            <strong>
              {doc.left
                ? t(`${doc.left} serials left`, `আর ${n(doc.left)}টি সিরিয়াল আছে`)
                : t("No serials left", "আজ আর সিরিয়াল নেই")}
            </strong>
            {doc.left > 0 && (
              <button className="btn primary" onClick={() => choose(doc)}>
                {t("Book serial", "সিরিয়াল নিন")}
                <ArrowRight />
              </button>
            )}
          </div>
        </section>
      ))}
      <p>
        {t(
          "Demo only. Use fictional details. Refreshing clears your serials.",
          "এটি নমুনা। আসল তথ্য দেবেন না। পাতা রিফ্রেশ করলে সিরিয়াল মুছে যাবে।",
        )}
      </p>
    </>
  );
}
function Ticket({
  d,
  p,
  confirm,
  cancel,
}: {
  d: Doctor;
  p: Patient;
  confirm: () => void;
  cancel: () => void;
}) {
  const { t, n, bn } = useCopy();
  const { ahead, minutes, stage } = waitInfo(d, p.serial);
  const current = d.patients.find((item) => item.status === "Serving");
  const heading = {
    Cancelled: t("Booking cancelled", "সিরিয়াল বাতিল হয়েছে"),
    Skipped: t("Your turn has passed", "আপনার পালা পেরিয়ে গেছে"),
    Completed: t("Visit completed", "ডাক্তার দেখানো শেষ"),
    Serving: t("It’s your turn", "এখন আপনার পালা"),
    Waiting: t("Serial booked", "সিরিয়াল নেওয়া হয়েছে"),
    "Checked in": t("Checked in", "চেম্বারে উপস্থিতি নথিভুক্ত হয়েছে"),
  }[p.status];
  const reminder =
    p.status === "Checked in"
      ? t("Please wait near the chamber.", "চেম্বারের কাছে অপেক্ষা করুন।")
      : stage === "arrive"
        ? t(
            "Please go to the chamber now and check in at the desk.",
            "এখনই চেম্বারে গিয়ে সহকারীকে আপনার সিরিয়াল জানান।",
          )
        : stage === "prepare"
          ? t(
              "Get ready to leave. Allow time for travel.",
              "চেম্বারে যাওয়ার প্রস্তুতি নিন। যাতায়াতের সময় হাতে রাখুন।",
            )
          : t(
              "Plan your trip to arrive when 3 people are waiting ahead.",
              "আপনার আগে ৩ জন বাকি থাকতেই চেম্বারে পৌঁছানোর পরিকল্পনা করুন।",
            );
  return (
    <>
      <h1>{heading}</h1>
      <section className="panel stack p-5">
        <div className="stub">
          {t("Your serial", "আপনার সিরিয়াল")}
          <strong>{n(num(p.serial))}</strong>
          {p.name}
        </div>
        {pending(p) ? (
          <>
            <Notice d={d} />
            <div aria-live="polite" className="stack">
              <div className="ticket row">
                <div>
                  {t("Now serving", "এখন চলছে")}
                  <h2>{current ? n(num(current.serial)) : "–"}</h2>
                </div>
                <div>
                  {t("Waiting ahead", "আগে অপেক্ষায়")}
                  <h2>{n(ahead)}</h2>
                </div>
              </div>
              <strong>
                {t(`Estimated wait: ${minutes} min`, `আনুমানিক অপেক্ষা: ${n(minutes)} মিনিট`)}
              </strong>
              <div className="notice">
                <BellRing />
                {reminder}
              </div>
            </div>
            {p.status === "Waiting" &&
              (p.confirmed ? (
                <h3 role="status">
                  <Check />
                  {t("Attendance confirmed", "আপনি আসবেন বলে জানিয়েছেন")}
                </h3>
              ) : (
                <button className="btn primary" onClick={confirm}>
                  <Check />
                  {t("I’m coming", "আমি আসব")}
                </button>
              ))}
          </>
        ) : (
          <strong>
            {p.status === "Cancelled"
              ? t("Your place has been released.", "আপনার জায়গা এখন অন্য কেউ নিতে পারবেন।")
              : p.status === "Skipped"
                ? t(
                    "Ask the assistant to return you to the queue.",
                    "আবার সিরিয়াল পেতে সহকারীর সঙ্গে কথা বলুন।",
                  )
                : p.status === "Serving"
                  ? t(`Go to room ${d.room} now.`, `এখন ${n(d.room)} নম্বর কক্ষে যান।`)
                  : t("Thank you for visiting.", "ধন্যবাদ।")}
          </strong>
        )}
        <DoctorInfo d={d} />
        <Session d={d} />
        <p>
          {t("Green Life Clinic, Cumilla", "গ্রিন লাইফ ক্লিনিক, কুমিল্লা")} · {today(bn)}
        </p>
        {pending(p) && (
          <button className="btn danger" onClick={cancel}>
            {t("Cancel booking", "সিরিয়াল বাতিল করুন")}
          </button>
        )}
      </section>
    </>
  );
}
