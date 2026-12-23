import { useRef } from "react";
import Decode from "./Decode";
import HeroFx from "./HeroFx";
import RoleSwitch from "./RoleSwitch";
import { person, roles } from "../content";

export default function Hero({ role, onRole, shown, theme }) {
  const view = roles[role];
  const area = useRef(null);
  const name = useRef(null);
  const slot = useRef(null);
  return (
    <header id="top" ref={area} className="hero">
      <HeroFx theme={theme} role={role} slot={slot} name={name} area={area} />
      <div className="hero-in wrap">
        <h1 ref={name}>
          <Decode play={shown} pace={62}>{person.name}</Decode>
        </h1>
        <div ref={slot} className="hero-logo" />
        <div className="hero-text">
          <p className="title" data-pull>
            <Decode key={role} play={shown}>{view.title}</Decode>
          </p>
          <p className="intro-text" data-pull>{view.intro}</p>
          <div className="actions">
            <div data-pull><RoleSwitch role={role} onChange={onRole} /></div>
            {role === "data" && person.resume && (
              <a className="button solid" data-pull href={person.resume} download={person.resumeName}>Download resume</a>
            )}
            {role === "dev" && <a className="button solid" data-pull href="#contact">Start a project</a>}
            <a className="button" data-pull href="#work">See projects</a>
          </div>
        </div>
      </div>
    </header>
  );
}
