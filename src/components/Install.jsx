import Play from "./Play";
import { installApp } from "../content";
import screen from "../assets/dayflow-phone.webp";

const external = { target: "_blank", rel: "noopener noreferrer" };

// DayFlow AJ, shown the way people get it: its icon lands on the home screen
// and opens full screen. Tapping the phone plays it again.
export default function Install() {
  const { name, logo, live, code, text, steps, qr } = installApp;
  return (
    <article className="install">
      <div className="install-text">
        <h3>{name}, an app with no app store</h3>
        <p>{text}</p>
        <ol>
          {steps.map((s) => <li key={s}>{s}</li>)}
        </ol>
        <div className="actions">
          <a className="button solid" href={live} {...external}>Open DayFlow AJ</a>
          <a className="button" href={code} {...external}>See the code</a>
        </div>
        <div className="install-qr">
          <svg viewBox={`-3 -3 ${qr.size + 6} ${qr.size + 6}`} role="img" aria-label="QR code for dayflowaj.vercel.app"><path d={qr.path} /></svg>
          <p><b>On a computer?</b> Scan this with your phone and install it.</p>
        </div>
      </div>
      <Play className="phone" rest={5200}>
        {(run) => (
          <div key={run} className="phone-screen">
            <div className="phone-home" aria-hidden="true">
              {Array.from({ length: 11 }, (_, i) => <i key={i} />)}
              <span><img src={logo} alt="DayFlow AJ logo" /></span>
            </div>
            <img className="phone-app" src={screen} alt="DayFlow AJ on a phone, with two of today's three tasks done" />
          </div>
        )}
      </Play>
    </article>
  );
}
