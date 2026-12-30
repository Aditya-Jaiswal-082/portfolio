import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Install from "./Install";
import Tide from "./Tide";
import Title from "./Title";
import { caseStudy, deliveries } from "../content";
import desktop from "../assets/purakam-services.webp";
import phone from "../assets/purakam-phone.webp";

const external = { target: "_blank", rel: "noopener noreferrer" };

// The Experience section of the developer view: one client project in full,
// then the other live products, each as a need and what was built for it.
export default function Delivered() {
  // The two screenshots scroll at different speeds
  const shots = useRef(null);
  const { scrollYProgress } = useScroll({ target: shots, offset: ["start end", "end start"] });
  const still = useReducedMotion();
  const low = useTransform(scrollYProgress, [0, 0.5, 1], still ? [0, 0, 0] : [26, 0, -10]);
  const high = useTransform(scrollYProgress, [0, 0.5, 1], still ? [0, 0, 0] : [120, 0, -46]);
  return (
    <section id="experience" className="experience">
      <Tide />
      <div className="wrap">
        <Title>Experience</Title>

        <article className="study">
          <div className="study-top">
            <div className="study-text">
              <img src={caseStudy.logo} alt={`${caseStudy.name} logo`} className="study-logo" />
              <h3>Purakam, client project</h3>
              <p>{caseStudy.intro}</p>
              <a className="button solid" href={caseStudy.live} {...external}>Open purakam.com</a>
            </div>
            <div className="study-shots" ref={shots}>
              <motion.img style={{ y: low }} src={desktop} alt="Purakam on a computer: choosing a service with prices" loading="lazy" />
              <motion.img style={{ y: high }} src={phone} alt="Purakam on a phone" loading="lazy" />
            </div>
          </div>
          <dl>
            {caseStudy.features.map(([name, text]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
          <p className="study-tools">Built with {caseStudy.tools.join(", ")}. Hosted on Render.</p>
        </article>

        <Install />

        <div className="deliveries">
          {deliveries.map((p) => (
            <article key={p.name}>
              <img className="delivery-shot" src={p.image} alt={p.imageAlt} loading="lazy" />
              <div className="delivery-name">
                <img src={p.logo} alt={`${p.name} logo`} loading="lazy" />
                <h3>{p.name}</h3>
              </div>
              <p>{p.need}</p>
              <p><b>What I built</b>{p.built}</p>
              <a href={p.live} {...external}>Open live site</a>
            </article>
          ))}
        </div>

        <p className="day-job">
          <b>Product Analyst at Exxat since March 2026.</b> My scripts there cut an estimated 32 working days of checking to about 10.
        </p>
      </div>
    </section>
  );
}
