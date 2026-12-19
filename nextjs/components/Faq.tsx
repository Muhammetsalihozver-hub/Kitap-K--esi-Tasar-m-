"use client";

import { useState } from "react";
import { faqs } from "@/lib/data";
import Reveal from "./Reveal";

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null); // aynı anda tek soru açık

  return (
    <section className="section" id="sss">
      <div className="container container--narrow">
        <Reveal className="section__head">
          <span className="eyebrow">Merak edilenler</span>
          <h2 className="section__title">Sıkça sorulan sorular</h2>
        </Reveal>

        <div className="faq">
          {faqs.map((item, i) => {
            const open = openIndex === i;
            return (
              <div className={`faq__item${open ? " open" : ""}`} key={item.q}>
                <button
                  className="faq__q"
                  aria-expanded={open}
                  aria-controls={`faq-${i}`}
                  onClick={() => setOpenIndex(open ? null : i)}
                >
                  {item.q}
                </button>
                <div className="faq__a" id={`faq-${i}`}>
                  <p>{item.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
