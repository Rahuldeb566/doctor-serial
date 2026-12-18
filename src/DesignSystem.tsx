import license from "./lucide-license.txt?raw";
import { useEffect, useRef, useState } from "react";
import {
  Activity,
  ArrowLeft,
  ArrowUpRight,
  Accessibility,
  Box,
  Check,
  ChevronRight,
  Download,
  FileJson,
  Grid2X2,
  HeartPulse,
  Layers,
  LayoutPanelTop,
  Maximize2,
  Menu,
  MousePointer2,
  Palette,
  PanelTop,
  Shapes,
  Table,
  TextCursorInput,
  Type,
  MessagesSquare,
  X,
} from "lucide-react";
import { zipSync, strToU8 } from "fflate";
import { Board, number, sections, tokens } from "./Boards";
import "./design.css";

const icons = [
  Grid2X2,
  Activity,
  Palette,
  Type,
  LayoutPanelTop,
  Shapes,
  MousePointer2,
  TextCursorInput,
  Menu,
  PanelTop,
  MessagesSquare,
  Table,
  Box,
  HeartPulse,
  Accessibility,
];
const groups = [
  ["Foundations", 1, 6],
  ["Components", 6, 14],
  ["Guidelines", 14, 15],
] as const;
const instructions = `1. Unzip the kit and open a Figma Design file.
2. Use Inter and Noto Sans Bengali. Drag the SVG files onto the canvas.
3. Check text and Bengali shaping after import. Some editors outline text. Ungroup vectors as needed.
4. Create components, variants and Auto Layout in Figma. tokens.json is a reference in pixels, not a native variables file.
5. The icons are from Lucide. See the included license.`;
function save(name: string, bytes: Uint8Array, type: string) {
  const url = URL.createObjectURL(new Blob([new Uint8Array(bytes)], { type }));
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}
function label(i: number) {
  return `${number(i)}-${sections[i].toLowerCase().replace(/[^a-z]+/g, "-")}.svg`;
}
function serialize(svg: SVGSVGElement) {
  const copy = svg.cloneNode(true) as SVGSVGElement;
  // Flatten Lucide's nested viewports, preserving presentation attributes for vector editors.
  copy.querySelectorAll("svg").forEach((el) => {
    const group = document.createElementNS(svg.namespaceURI, "g");
    for (const k of ["fill", "stroke", "stroke-width", "stroke-linecap", "stroke-linejoin"])
      group.setAttribute(k, el.getAttribute(k) ?? "none");
    group.append(...el.childNodes);
    el.replaceWith(group);
  });
  return strToU8(new XMLSerializer().serializeToString(copy));
}
const json = strToU8(JSON.stringify(tokens, null, 2));
function Playground({ index }: { index: number }) {
  const [active, set] = useState(0),
    [value, write] = useState(""),
    [confirmed, confirm] = useState(false);
  if (index === 2)
    return (
      <div className="ds-play">
        <strong>Inspect a color</strong>
        <div className="ds-ramp">
          {tokens.colors.primary.map((c, i) => (
            <button key={c} style={{ background: c }} aria-label={c} onClick={() => set(i)}>
              {i === active && <Check color={i > 5 ? "white" : "#005C54"} />}
            </button>
          ))}
        </div>
        <code>
          Primary / {active * 100 || 50} · {tokens.colors.primary[active]}
        </code>
      </div>
    );
  if (index === 7)
    return (
      <div className="ds-play">
        <label>
          Mobile number
          <input
            type="tel"
            value={value}
            placeholder="01700 000000"
            onChange={(e) => write(e.target.value)}
          />
        </label>
        <div className="options">
          {["Myself", "Someone else"].map((s, i) => (
            <button key={s} aria-pressed={i === active} onClick={() => set(i)}>
              {s}
            </button>
          ))}
        </div>
      </div>
    );
  if (index === 6 || index === 13)
    return (
      <div className="ds-play">
        <strong>Attendance example</strong>
        <button className="btn primary" disabled={confirmed} onClick={() => confirm(true)}>
          {confirmed ? "Attendance confirmed" : "I’m coming"}
        </button>
        <button className="btn" onClick={() => confirm(false)}>
          Reset
        </button>
      </div>
    );
  return null;
}
export default function DesignSystem() {
  const [index, choose] = useState(0),
    [expanded, zoom] = useState(false);
  const archive = useRef<HTMLDivElement>(null),
    dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    document.documentElement.lang = "en";
    window.scrollTo(0, 0);
  }, []);
  function board(i: number) {
    return serialize(archive.current!.children[i] as SVGSVGElement);
  }
  function kit() {
    const files: Record<string, Uint8Array> = {
      "tokens.json": json,
      "Import.txt": strToU8(instructions),
      "Lucide-license.txt": strToU8(license),
    };
    sections.forEach((_, i) => (files[label(i)] = board(i)));
    save("SerialCare-design-kit.zip", zipSync(files), "application/zip");
  }
  function select(i: number) {
    choose(i);
    zoom(false);
    window.scrollTo(0, 0);
  }
  function item(i: number) {
    const Icon = icons[i];
    return (
      <button key={i} aria-current={index === i ? "page" : undefined} onClick={() => select(i)}>
        <Icon />
        {sections[i]}
      </button>
    );
  }
  return (
    <div className="ds">
      <header>
        <div className="ds-wrap row">
          <div className="brand">
            <span>
              <Activity />
            </span>
            Serial<b>Care</b>
          </div>
          <a href="#">
            <ArrowLeft />
            Back to app
          </a>
        </div>
      </header>
      <div className="ds-wrap ds-grid">
        <aside>
          {item(0)}
          {groups.map(([name, start, end]) => (
            <div key={name}>
              <h4>{name}</h4>
              {sections.slice(start, end).map((_, j) => item(start + j))}
            </div>
          ))}
          <button onClick={() => save("tokens.json", json, "application/json")}>
            <FileJson />
            Design tokens <Download />
          </button>
        </aside>
        <main>
          <select
            aria-label="Select design board"
            value={index}
            onChange={(e) => select(+e.target.value)}
          >
            {sections.map((s, i) => (
              <option key={s} value={i}>
                {number(i)} · {s}
              </option>
            ))}
          </select>
          {!index ? (
            <>
              <div className="ds-intro">
                <div className="ds-art" aria-hidden="true">
                  <Activity />
                </div>
                <span>
                  <Layers /> SERIALCARE &nbsp; / &nbsp; V1.0
                </span>
                <h1>Design system</h1>
                <p>
                  Foundations, components and accessibility guidance for the patient and assistant
                  experiences.
                </p>
                <div className="ds-buttons">
                  <button className="btn" onClick={kit}>
                    <Download />
                    Download Figma kit
                  </button>
                  <button className="btn" onClick={() => dialog.current?.showModal()}>
                    How to import
                    <ArrowUpRight />
                  </button>
                </div>
              </div>
              <div className="ds-downloads">
                <button onClick={() => save(label(0), board(0), "image/svg+xml")}>
                  <Download />
                  Cover SVG
                </button>
                <button onClick={() => save("tokens.json", json, "application/json")}>
                  <FileJson />
                  Tokens JSON
                </button>
              </div>
              {groups.map(([name, start, end]) => (
                <section key={name}>
                  <h2>{name}</h2>
                  <div className="ds-tiles">
                    {sections.slice(start, end).map((s, j) => (
                      <button className="panel" key={s} onClick={() => select(start + j)}>
                        <div className="ds-sample">
                          {start + j === 1 ? (
                            <div className="brand">
                              <span>
                                <Activity />
                              </span>
                              Serial<b>Care</b>
                            </div>
                          ) : start + j === 2 ? (
                            <div className="ds-palette">
                              {tokens.colors.primary.slice(2, 8).map((c) => (
                                <div key={c} style={{ background: c }} />
                              ))}
                            </div>
                          ) : start + j === 3 ? (
                            <div className="ds-type">
                              Aa <b>অ</b>
                            </div>
                          ) : (
                            <Board index={start + j} />
                          )}
                        </div>
                        <div className="row">
                          <small>{number(start + j)}</small>
                          {s}
                          <ChevronRight />
                        </div>
                      </button>
                    ))}
                  </div>
                </section>
              ))}
            </>
          ) : (
            <>
              <div className="ds-heading">
                <h1>{sections[index]}</h1>
                <div className="ds-buttons">
                  <button className="btn" onClick={() => zoom(!expanded)}>
                    <Maximize2 />
                    {expanded ? "Fit" : "Zoom"}
                  </button>
                  <button
                    className="btn primary"
                    onClick={() => save(label(index), board(index), "image/svg+xml")}
                  >
                    <Download />
                    Download SVG
                  </button>
                </div>
              </div>
              <div className={"ds-board panel " + (expanded ? "expanded" : "")}>
                <Board index={index} />
              </div>
              <Playground key={index} index={index} />
              <div className="ds-downloads">
                <button onClick={kit}>
                  <Download />
                  Download full kit
                </button>
                <button onClick={() => dialog.current?.showModal()}>
                  Import guide
                  <ArrowUpRight />
                </button>
              </div>
            </>
          )}
        </main>
      </div>
      <div hidden ref={archive}>
        {sections.map((s, i) => (
          <Board index={i} key={s} />
        ))}
      </div>
      <dialog ref={dialog}>
        <div className="stack p-6">
          <div className="row">
            <h2>Import into Figma</h2>
            <button className="icon" aria-label="Close" onClick={() => dialog.current?.close()}>
              <X />
            </button>
          </div>
          {instructions.split("\n").map((s) => (
            <p key={s}>{s}</p>
          ))}
          <button className="btn primary" onClick={kit}>
            <Download />
            Download ZIP · 15 boards
          </button>
        </div>
      </dialog>
    </div>
  );
}
