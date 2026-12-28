import Delivered from "./Delivered";
import Count from "./Count";
import Play from "./Play";
import Tide from "./Tide";
import Title from "./Title";
import { job, roles } from "../content";

const Bar = ({ label, value, share, hot }) => (
  <div className="bar">
    <span>{label}</span>
    <i style={{ width: `${share}%`, animationDelay: hot ? "0.55s" : "0s" }} className={hot ? "hot" : ""} />
    <b>{value}</b>
  </div>
);

export default function Experience({ role }) {
  return role === "dev" ? <Delivered /> : <Results />;
}

// Every number here comes from the resume. Each tile draws its own number.
function Results() {
  return (
    <section id="experience" className="experience">
      <Tide />
      <div className="wrap">
        <Title>Experience</Title>
        <div className="job-head">
          <div>
            <h3>{job.title}, {job.company}</h3>
            <p>{job.place}</p>
          </div>
          <p className="job-dates">{job.dates}</p>
          <p className="job-daily">{roles.data.daily}</p>
        </div>
        <div className="tiles">
          <Play as="article" className="tile tile-navy">{(run) => (<>
            <h4><b><Count to={69} run={run} />%</b> <span>less effort</span></h4>
            <div key={run} className="bars">
              <Bar label="Before" value="32 days" share={100} />
              <Bar label="After" value="10 days" share={31} hot />
            </div>
            <p>My estimate for about 80,000 mapping and attribute records. JavaScript scripts read the files and validate each entry, and the whole team now reuses them.</p>
          </>)}</Play>
          <Play as="article" className="tile">{(run) => (<>
            <h4><b><Count to={40} run={run} />%</b> <span>more output</span></h4>
            <div key={run} className="bars">
              <Bar label="Before" value="1,200" share={71} />
              <Bar label="After" value="1,680" share={100} hot />
            </div>
            <p>Mappings per 8-hour day, across about 19,800 mappings. A Python script (openpyxl) standardises each client&apos;s Excel workbook.</p>
          </>)}</Play>
          <Play as="article" className="tile">{(run) => (<>
            <h4><b><Count to={14} run={run} /></b> <span>automated checks</span></h4>
            <div key={run} className="ticks" aria-hidden="true">
              {Array.from({ length: 14 }, (_, i) => (
                <svg key={i} viewBox="0 0 24 24" style={{ animationDelay: `${i * 0.06}s` }}><path pathLength="1" style={{ animationDelay: `${0.15 + i * 0.06}s` }} d="M5 12.500l5 5L19.500 7" /></svg>
              ))}
            </div>
            <p>They compare each workbook with its source file. A separate sheet flags unclear entries, so there is less to review by hand.</p>
          </>)}</Play>
          <Play as="article" className="tile tile-coral">{(run) => (<>
            <h4><b><Count to={90} run={run} />%</b> <span>on time</span></h4>
            <div key={run} className="tickets" aria-hidden="true">
              {Array.from({ length: 10 }, (_, i) => <i key={i} style={{ animationDelay: `${i * 0.08}s` }} className={i < 9 ? "full" : ""} />)}
            </div>
            <p>Client onboarding tickets closed within the 14-working-day target, at about two a week. I scope each one with the client.</p>
          </>)}</Play>
        </div>
      </div>
    </section>
  );
}
