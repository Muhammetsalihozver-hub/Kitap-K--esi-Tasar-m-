import Logo from "./Logo";

const columns = [
  { title: "Keşfet", links: [["#nasil-calisir", "Nasıl Çalışır"], ["#mekanlar", "Mekânlar"], ["#paketler", "Paketler"]] },
  { title: "Destek", links: [["#sss", "SSS"], ["#iletisim", "İletişim"]] },
  { title: "Takip Et", links: [["#", "Instagram"], ["#", "Pinterest"], ["#", "LinkedIn"]] },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <Logo light />
          <p>Boş kalan rafları, mekâna ruh katan kitaplarla tamamlıyoruz.</p>
        </div>
        {columns.map((col) => (
          <div className="footer__col" key={col.title}>
            <h4>{col.title}</h4>
            {col.links.map(([href, label]) => (
              <a href={href} key={label}>{label}</a>
            ))}
          </div>
        ))}
      </div>
      <div className="container footer__bottom">
        <p>&copy; {new Date().getFullYear()} Kitaplık Köşesi. Tüm hakları saklıdır.</p>
      </div>
    </footer>
  );
}
