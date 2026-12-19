"use client";

import { useState } from "react";
import { plans } from "@/lib/data";
import { usePlan } from "./PlanContext";
import Reveal from "./Reveal";

export default function Packages() {
  const [monthly, setMonthly] = useState(false);
  const { setPlan } = usePlan();

  return (
    <section className="section" id="paketler">
      <div className="container">
        <Reveal className="section__head">
          <span className="eyebrow">Şeffaf fiyatlar</span>
          <h2 className="section__title">Size uygun paketi seçin</h2>
        </Reveal>

        {/* Tek seferlik / abonelik geçişi */}
        <div className="billing" role="group" aria-label="Ödeme tipi">
          <span className={`billing__label${!monthly ? " active" : ""}`}>Tek seferlik</span>
          <button
            className="switch"
            role="switch"
            aria-checked={monthly}
            aria-label="Abonelik fiyatlarını göster"
            onClick={() => setMonthly((m) => !m)}
          >
            <span />
          </button>
          <span className={`billing__label${monthly ? " active" : ""}`}>
            Abonelik <small>(aylık rotasyon)</small>
          </span>
        </div>

        <div className="plans">
          {plans.map((plan) => {
            const price = monthly ? plan.monthly : plan.once;
            const isQuote = price === "Teklif";
            return (
              <Reveal as="article" className={`plan${plan.featured ? " plan--featured" : ""}`} key={plan.name}>
                {plan.featured && <span className="plan__badge">En popüler</span>}
                <h3>{plan.name}</h3>
                <p className="plan__desc">{plan.desc}</p>
                <p className="plan__price">
                  {price}
                  {!isQuote && " ₺"}
                  <small className="plan__period">{monthly && !isQuote ? " / ay" : ""}</small>
                </p>
                <ul className="plan__list">
                  {plan.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <a
                  href="#iletisim"
                  className={`btn ${plan.featured ? "btn--primary" : "btn--ghost"} plan__btn`}
                  onClick={() => setPlan(plan.name)}
                >
                  Bu paketi seç
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
