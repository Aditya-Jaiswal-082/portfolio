import { questions } from "../questions";
import Title from "./Title";

export default function Questions({ role }) {
  return (
    <section id="questions" className="questions">
      <div className="wrap">
        <Title key={role}>Questions people ask</Title>
        <div className="questions-list">
          {questions[role].map(([question, answer], n) => (
            <details key={question} name="questions" open={n === 0}>
              <summary><h3>{question}</h3><i aria-hidden="true" /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
