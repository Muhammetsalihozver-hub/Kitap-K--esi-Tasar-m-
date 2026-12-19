"use client";

import { useState } from "react";
import { spaceFilters, spaces, type SpaceFilter } from "@/lib/data";
import Reveal from "./Reveal";

export default function Spaces() {
  const [filter, setFilter] = useState<SpaceFilter>("all");

  return (
    <section className="section section--alt" id="mekanlar">
      <div className="container">
        <Reveal className="section__head">
          <span className="eyebrow">Her mekâna uygun</span>
          <h2 className="section__title">Hangi mekânı dönüştürelim?</h2>
        </Reveal>

        <div className="filters" role="group" aria-label="Mekân filtresi">
          {spaceFilters.map((f) => (
            <button
              key={f.value}
              className={`filter${filter === f.value ? " active" : ""}`}
              aria-pressed={filter === f.value}
              onClick={() => setFilter(f.value)}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="cards">
          {spaces.map((space, i) => {
            const hidden = filter !== "all" && space.category !== filter;
            return (
              <article className={`card${hidden ? " hidden" : ""}`} key={space.title}>
                <div className={`card__visual card__visual--${i + 1}`} aria-hidden="true">
                  <div className="spines">
                    <span /><span /><span /><span /><span />
                  </div>
                </div>
                <div className="card__body">
                  <span className="tag">{space.tag}</span>
                  <h3>{space.title}</h3>
                  <p>{space.text}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
