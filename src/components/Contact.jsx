import { useState } from "react";
import emailjs from "@emailjs/browser";
import Tide from "./Tide";
import Title from "./Title";
import LogoField from "./LogoField";
import { emailjsConfig, person } from "../content";

const external = { target: "_blank", rel: "noopener noreferrer" };
const plain = (url) => url.replace("https://", "");

export default function Contact({ role }) {
  const [state, setState] = useState("idle");

  const send = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setState("sending");
    try {
      await emailjs.sendForm(emailjsConfig.service, emailjsConfig.template, form, { publicKey: emailjsConfig.publicKey });
      form.reset();
      setState("sent");
    } catch {
      setState("failed");
    }
  };

  return (
    <section id="contact" className="contact">
      <Tide />
      <div className="wrap contact-grid">
        <div>
          <Title>{role === "dev" ? "Start a project" : "Contact"}</Title>
          {role === "dev" && <p className="contact-lead">Tell me what you want to build, who it is for and when you need it.</p>}
          <ul className="contact-links">
            {person.email && <li><a href={`mailto:${person.email}`}><span>Email</span>{person.email}</a></li>}
            <li><a href={`tel:${person.phone.replaceAll(" ", "")}`}><span>Phone</span>{person.phone}</a></li>
            <li><p><span>Based in</span>Vadodara, Gujarat</p></li>
            <li><a href={person.linkedin} {...external}><span>LinkedIn</span>{plain(person.linkedin).replace("linkedin.com", "")}</a></li>
            <li><a href={person.github} {...external}><span>GitHub</span>{plain(person.github).replace("github.com", "")}</a></li>
            {role === "data" && person.resume && (
              <li><a href={person.resume} download={person.resumeName}><span>Resume</span>Download PDF</a></li>
            )}
          </ul>
        </div>
        <form onSubmit={send}>
          <label htmlFor="name">Your name</label>
          <input id="name" name="user_name" autoComplete="name" required />
          <label htmlFor="email">Your email</label>
          <input id="email" name="user_email" type="email" autoComplete="email" required />
          <label htmlFor="message">{role === "dev" ? "About your project" : "Message"}</label>
          <textarea id="message" name="message" rows="5" required />
          <button className="button solid" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Send message"}</button>
          <p role="status">
            {state === "sent" && "Message sent. I'll reply by email."}
            {state === "failed" && "That didn't send. Check your connection and try again, or message me on LinkedIn."}
          </p>
        </form>
      </div>
      <div className="wrap"><LogoField /></div>
      <footer className="wrap">
        <p>{person.name}, {new Date().getFullYear()}</p>
        <a href="#top">Back to top</a>
      </footer>
    </section>
  );
}
