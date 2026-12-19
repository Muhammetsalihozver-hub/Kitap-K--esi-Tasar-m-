import Counter from "./Counter";
import Reveal from "./Reveal";

/* Dekoratif kitaplık rafları: her span bir kitap sırtı; renk/yükseklik CSS nth-child ile gelir. */
const shelves: (string | null)[][] = [
  [null, null, null, null, null, null, null, null, "plant"],
  ["lean", null, null, null, null, null, null, null, null],
  [null, null, null, "stack", null, null, null, null, null],
];

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="container hero__inner">
        <Reveal className="hero__content">
          <span className="eyebrow">Kitapla dekorasyon hizmeti</span>
          <h1 className="hero__title">
            Boş rafları <em>hikâyelerle</em> doldurun.
          </h1>
          <p className="hero__text">
            Evinizdeki, ofisinizdeki ya da spor salonunuzdaki boş kalan mobilyaları; mekânın tarzına ve
            ziyaretçilerinize uygun seçilmiş kitaplarla şık birer okuma köşesine dönüştürüyoruz.
          </p>
          <div className="hero__actions">
            <a href="#iletisim" className="btn btn--primary">Köşemi Tasarla</a>
            <a href="#mekanlar" className="btn btn--ghost">Örnekleri İncele</a>
          </div>

          <ul className="stats">
            <li><Counter target={1200} /><span>+ köşe tasarlandı</span></li>
            <li><Counter target={85000} /><span>+ kitap yerleştirildi</span></li>
            <li><strong>4.9</strong><span>/5 müşteri puanı</span></li>
          </ul>
        </Reveal>

        <Reveal className="bookcase">
          {shelves.map((row, r) => (
            <div className="bookcase__row" key={r} aria-hidden="true">
              {row.map((type, i) => (
                <span key={i} className={type ?? undefined} />
              ))}
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
