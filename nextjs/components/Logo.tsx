/* Üç kitap sırtından oluşan logo; header ve footer'da ortak kullanılır. */
export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <a href="#hero" className={`logo${light ? " logo--light" : ""}`} aria-label="Kitaplık Köşesi ana sayfa">
      <span className="logo__icon" aria-hidden="true">
        <span />
        <span />
        <span />
      </span>
      Kitaplık Köşesi
    </a>
  );
}
