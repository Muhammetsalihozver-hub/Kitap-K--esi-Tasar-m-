"use client";

import { useEffect, useState } from "react";
import { testimonials } from "@/lib/data";

const AUTOPLAY_MS = 6000;

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const count = testimonials.length;

  const goTo = (i: number) => setIndex((i + count) % count);

  /* Otomatik geçiş: index her değiştiğinde (elle geçişte de) sayaç baştan başlar */
  useEffect(() => {
    const timer = setTimeout(() => setIndex((i) => (i + 1) % count), AUTOPLAY_MS);
    return () => clearTimeout(timer);
  }, [index, count]);

  return (
    <section className="section section--dark">
      <div className="container">
        <div className="slider">
          <div className="slider__track">
            {testimonials.map((t, i) => (
              <blockquote className={`slide${i === index ? " active" : ""}`} key={t.author} aria-hidden={i !== index}>
                <p>“{t.quote}”</p>
                <cite>{t.author}</cite>
              </blockquote>
            ))}
          </div>
          <div className="slider__controls">
            <button className="slider__btn" aria-label="Önceki yorum" onClick={() => goTo(index - 1)}>
              &#8592;
            </button>
            <div className="slider__dots">
              {testimonials.map((t, i) => (
                <button
                  key={t.author}
                  className={i === index ? "active" : undefined}
                  aria-label={`${i + 1}. yorum`}
                  onClick={() => goTo(i)}
                />
              ))}
            </div>
            <button className="slider__btn" aria-label="Sonraki yorum" onClick={() => goTo(index + 1)}>
              &#8594;
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
