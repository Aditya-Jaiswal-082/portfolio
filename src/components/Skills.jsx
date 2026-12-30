import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Tide from "./Tide";
import Title from "./Title";
import { useLooseChips } from "../useLooseChips";
import { useSmall } from "../useSmall";
import { education, roles, usesOf } from "../content";

const external = { target: "_blank", rel: "noopener noreferrer" };

function Proof({ skill }) {
  return (
    <div className="proof" aria-live="polite">
      <p>Where I used</p>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.div key={skill} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
          <h3>{skill}</h3>
          <ul>
            {usesOf(skill).map((u) => (
              <li key={u.name}>
                <a href={u.href} {...(u.href.startsWith("#") ? {} : external)}>
                  {u.logo && <img src={u.logo} alt={`${u.name} logo`} />}
                  <span><b>{u.name}</b>{u.note}</span>
                </a>
              </li>
            ))}
          </ul>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

// Pick a skill to see where it was used. Wide screens show the answer beside
// the list, phones show it right under the group that was tapped.
export default function Skills({ role }) {
  const { skills, firstSkill } = roles[role];
  const [picks, setPicks] = useState({});
  const picked = picks[role] ?? firstSkill;
  const small = useSmall();
  const box = useRef(null);
  useLooseChips(box, role);

  return (
    <section id="skills" className="skills">
      <Tide />
      <div className="wrap">
        <Title>Skills</Title>
        <p className="skills-hint">Pick a skill to see where I used it{role === "dev" ? ", or grab one and throw it" : ""}.</p>
        <div className="skills-grid">
          {!small && <Proof skill={picked} />}
          <div className="groups" ref={box}>
            {skills.map(([group, ...list]) => (
              <div key={group}>
                <h3>{group}</h3>
                <ul>
                  {list.map((skill) => (
                    <li key={skill} data-chip>
                      {usesOf(skill).length ? (
                        <button type="button" aria-pressed={skill === picked} onClick={() => setPicks({ ...picks, [role]: skill })}>{skill}</button>
                      ) : (
                        <span>{skill}</span>
                      )}
                    </li>
                  ))}
                </ul>
                {small && list.includes(picked) && <Proof skill={picked} />}
              </div>
            ))}
          </div>
        </div>
        <div className="education">
          <h3>Education</h3>
          <p><b>{education.degree}</b>{education.school}</p>
          <p><b>{education.dates}</b>{education.grade}</p>
        </div>
      </div>
    </section>
  );
}
