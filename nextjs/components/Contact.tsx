import QuoteForm from "./QuoteForm";
import Reveal from "./Reveal";

export default function Contact() {
  return (
    <section className="section section--alt" id="iletisim">
      <div className="container contact">
        <Reveal className="contact__info">
          <span className="eyebrow">Ücretsiz teklif</span>
          <h2 className="section__title">Rafınızı anlatın, köşenizi tasarlayalım.</h2>
          <p className="section__text">
            Formu doldurun; 24 saat içinde size özel bir kürasyon önerisi ve fiyat teklifi gönderelim.
          </p>
          <ul className="contact__list">
            <li><strong>E-posta:</strong> merhaba@kitaplikkosesi.com</li>
            <li><strong>Telefon:</strong> 0 (212) 555 00 00</li>
            <li><strong>Çalışma saatleri:</strong> Hafta içi 09:00 – 18:00</li>
          </ul>
        </Reveal>

        <QuoteForm />
      </div>
    </section>
  );
}
