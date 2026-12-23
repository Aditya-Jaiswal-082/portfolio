import Play from "./Play";
import ServiceArt from "./ServiceArt";
import Tide from "./Tide";
import Title from "./Title";
import { services } from "../content";

// Developer view only: what a client can hire Aditya for, each with proof.
export default function Services() {
  return (
    <section id="services" className="services">
      <Tide />
      <div className="wrap">
        <Title>What I can build for you</Title>
        <ul>
          {services.map(({ name, text, proof }, n) => (
            <Play as="li" rest={6000} key={name}>
              {(run) => (<>
              <ServiceArt key={run} n={n} />
              <h3>{name}</h3>
              <p>{text}</p>
              <p className="services-proof">
                {proof.map((p) => (
                  <a key={p.name} href={p.live ?? p.code} target="_blank" rel="noopener noreferrer">{p.name}</a>
                ))}
              </p>
              </>)}
            </Play>
          ))}
        </ul>
      </div>
    </section>
  );
}
