import { useEffect, useRef } from "react";
import Cover from "./Covers";

const external = { target: "_blank", rel: "noopener noreferrer" };
const ease = "cubic-bezier(0.2, 0.8, 0.2, 1)";
const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

// The chosen project steps forward: the panel opens out of the card itself.
export default function Case({ project, from, onClose }) {
  const ref = useRef(null);

  const windowOf = () => {
    const panel = ref.current.getBoundingClientRect();
    const r = from.getBoundingClientRect();
    const side = (v) => `${Math.max(0, v)}px`;
    return `inset(${side(r.top - panel.top)} ${side(panel.right - r.right)} ${side(panel.bottom - r.bottom)} ${side(r.left - panel.left)} round 22px)`;
  };

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
    if (!still()) {
      dialog.animate({ clipPath: [windowOf(), "inset(0 0 0 0 round 22px)"] }, { duration: 520, easing: ease });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const close = async () => {
    const dialog = ref.current;
    if (!still()) {
      await dialog
        .animate({ clipPath: ["inset(0 0 0 0 round 22px)", windowOf()], opacity: [1, 1, 0] }, { duration: 300, easing: "ease-in", fill: "forwards" })
        .finished.catch(() => {});
    }
    dialog.close();
  };

  return (
    <dialog
      ref={ref}
      className="case"
      aria-label={project.name}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && close()}
    >
      <div className="case-in">
        <button type="button" className="case-close" aria-label="Close" autoFocus onClick={close}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
        {project.screen ? (
          <figure className="case-screen">
            <img src={project.screen} alt={project.screenAlt} />
            <figcaption>My dashboard in Power BI</figcaption>
          </figure>
        ) : (
          <Cover project={project} />
        )}
        <div className="case-text">
          {project.logo && <img className="case-logo" src={project.logo} alt={`${project.name} logo`} />}
          <h3>{project.name}</h3>
          <p className="lead">{project.short}</p>
          <ul>
            {project.points.map((point) => <li key={point}>{point}</li>)}
          </ul>
          {project.found && (
            <dl className="case-notes">
              <div><dt>What I found</dt><dd>{project.found}</dd></div>
              <div><dt>What I&apos;d do next</dt><dd>{project.next}</dd></div>
              {project.caution && <div><dt>About the data</dt><dd>{project.caution}</dd></div>}
            </dl>
          )}
          <p className="case-tools">Built with {project.tools.join(", ")} in {project.year}.</p>
          <div className="actions">
            {project.live && <a className="button solid" href={project.live} {...external}>Open live site</a>}
            {project.code && <a className={project.live ? "button" : "button solid"} href={project.code} {...external}>View code on GitHub</a>}
          </div>
        </div>
      </div>
    </dialog>
  );
}
