export type Status = "Waiting" | "Checked in" | "Serving" | "Completed" | "Skipped" | "Cancelled";
export type Patient = {
  name: string;
  phone: string;
  serial: number;
  status: Status;
  source: "Online" | "Walk-in";
  mine?: boolean;
  confirmed?: boolean;
};
const names = [
  "Arif Hossain",
  "Farhana Islam",
  "Kamal Uddin",
  "Nasima Akter",
  "Jahid Hasan",
  "Sadia Khan",
  "Mizanur Rahman",
  "Abdul Karim",
  "Fatema Begum",
  "Mohammad Ali",
  "Nusrat Jahan",
  "Hasan Mahmud",
  "Ayesha Siddika",
  "Rafiqul Islam",
  "Sultana Nasrin",
  "Tanvir Ahmed",
  "Shirin Akter",
  "Imran Chowdhury",
  "Jannatul Ferdous",
  "Anwar Hossain",
];
function queue(count: number, current: number, offset: number): Patient[] {
  return Array.from({ length: count }, (_, i) => ({
    serial: i + 1,
    name: names[(i + offset) % names.length],
    phone: String(1712345678 + ((i * 17867931) % 280000000)).padStart(11, "0"),
    source: i % 3 === 0 ? "Walk-in" : "Online",
    status:
      i + 1 < current
        ? i === 3
          ? "Skipped"
          : "Completed"
        : i + 1 === current
          ? "Serving"
          : i <= current + 1 || i % 3 === 0
            ? "Checked in"
            : "Waiting",
  }));
}
const sessions = [
  {
    name: "Dr. Mahmud Hasan",
    specialty: "Cardiologist",
    time: "4:00 – 8:00 PM",
    room: 201,
    limit: 24,
    delay: 0,
    patients: queue(20, 8, 0),
  },
  {
    name: "Dr. Sabrina Ahmed",
    specialty: "Pediatrician",
    time: "3:00 – 7:00 PM",
    room: 102,
    limit: 20,
    delay: 30,
    patients: queue(10, 3, 5),
  },
  {
    name: "Dr. Anis Rahman",
    specialty: "Medicine specialist",
    time: "5:00 – 8:00 PM",
    room: 204,
    limit: 15,
    delay: 0,
    patients: queue(15, 2, 3),
  },
];
export type Doctor = (typeof sessions)[number] & { id: number; left: number };
export const pending = (p: Patient) => p.status === "Waiting" || p.status === "Checked in";
export const num = (n: number) => String(n).padStart(2, "0");
// In-memory mock: return snapshots, keeping both roles on one queue per doctor.
function list(): Doctor[] {
  return sessions.map((s, id) => ({
    ...s,
    id,
    left: s.limit - s.patients.filter((p) => p.status !== "Cancelled").length,
    patients: s.patients.map((p) => ({ ...p })),
  }));
}
export const api = {
  async doctors() {
    return list();
  },
  async book(id: number, name: string, phone: string, mine: boolean) {
    const s = sessions[id];
    if (!list()[id].left) throw Error("No serials left");
    const serial = s.patients.length + 1;
    s.patients.push({
      serial,
      name,
      phone,
      mine,
      source: mine ? "Online" : "Walk-in",
      status: mine ? "Waiting" : "Checked in",
    });
    return serial;
  },
  async delay(id: number, minutes: number) {
    sessions[id].delay = minutes;
  },
  async update(id: number, serial: number, change: Partial<Pick<Patient, "status" | "confirmed">>) {
    Object.assign(sessions[id].patients[serial - 1], change);
  },
  async advance(id: number, skip: boolean) {
    const q = sessions[id].patients;
    const current = q.find((p) => p.status === "Serving");
    if (current) current.status = skip ? "Skipped" : "Completed";
    const next = q.find(pending);
    if (next) next.status = "Serving";
  },
};

export function normalizePhone(value: string) {
  return value
    .replace(/[০-৯]/g, (d) => String("০১২৩৪৫৬৭৮৯".indexOf(d)))
    .replace(/[\s-]/g, "")
    .replace(/^\+88/, "");
}
export function waitInfo(d: Doctor, serial: number) {
  const ahead = d.patients.filter((p) => p.serial < serial && pending(p)).length;
  // A visit in progress contributes one estimated slot, not a queued patient.
  const minutes = (ahead + Number(d.patients.some((p) => p.status === "Serving"))) * 5 + d.delay;
  return { ahead, minutes, stage: ahead <= 3 ? "arrive" : ahead <= 5 ? "prepare" : "wait" };
}
