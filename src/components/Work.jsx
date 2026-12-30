import { useEffect, useRef, useState } from "react";
import { lightMiddle } from "../touch";
import Tide from "./Tide";
import Title from "./Title";
import Stage from "./Stage";
import Case from "./Case";
import Cover from "./Covers";
import { centerOf } from "../ink";
import { roles } from "../content";

const external = { target: "_blank", rel: "noopener noreferrer" };

export default function Work({ role, onRole }) {
  const [open, setOpen] = useState(null);
  const view = roles[role];
  const rows = useRef(null);
  useEffect(() => lightMiddle(rows.current), [role]);
  const next = role === "data" ? "dev" : "data";
  return (
    <section id="work" className="work">
      <Tide />
      <Title className="wrap">Projects</Title>
      <Stage key={role} projects={view.main} onOpen={(project, from) => setOpen({ project, from })} />
      <div className="wrap other">
        <h3>Other work</h3>
        <ul ref={rows}>
          {view.other.map((p) => (
            <li key={p.id}>
              {p.logo ? <img src={p.logo} alt={`${p.name} logo`} loading="lazy" /> : <span className="thumb" aria-hidden="true"><Cover project={p} /></span>}
              <span className="other-name">{p.name}</span>
              <span className="other-short">{(role === "data" && p.dataShort) || p.short}</span>
              <span className="other-links">
                {p.live && <a href={p.live} {...external} aria-label={`${p.name}, live site`}>Live site</a>}
                {p.code && <a href={p.code} {...external} aria-label={`${p.name}, code on GitHub`}>Code</a>}
              </span>
            </li>
          ))}
        </ul>
        <a
          className="button"
          href={next === "dev" ? "/developer" : "/"}
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey) return;
            e.preventDefault();
            onRole(next, centerOf(e.currentTarget));
          }}
        >
          Show {next === "dev" ? "developer" : "data"} projects first
        </a>
      </div>
      {open && <Case {...open} onClose={() => setOpen(null)} />}
    </section>
  );
}
