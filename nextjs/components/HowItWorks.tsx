import { steps } from "@/lib/data";
import Reveal from "./Reveal";

export default function HowItWorks() {
  return (
    <section className="section" id="nasil-calisir">
      <div className="container">
        <Reveal className="section__head">
          <span className="eyebrow">4 adımda hazır</span>
          <h2 className="section__title">Nasıl çalışır?</h2>
          <p className="section__text">Siz rafınızın fotoğrafını gönderin, gerisini biz halledelim.</p>
        </Reveal>

        <ol className="steps">
          {steps.map((step, i) => (
            <Reveal as="li" className="step" key={step.title}>
              <span className="step__no">{String(i + 1).padStart(2, "0")}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
