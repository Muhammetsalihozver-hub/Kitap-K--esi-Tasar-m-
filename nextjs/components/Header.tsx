"use client";

import { useEffect, useState } from "react";
import { navItems } from "@/lib/data";
import Logo from "./Logo";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState(navItems[0].href);

  /* Kaydırma: header arka planı + ekranın üst üçte birindeki bölüme göre aktif menü */
  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector<HTMLElement>(item.href))
      .filter((el): el is HTMLElement => el !== null);

    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      const offset = y + window.innerHeight / 3;
      let current = sections[0];
      sections.forEach((sec) => {
        if (sec.offsetTop <= offset) current = sec;
      });
      if (current) setActive(`#${current.id}`);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Mobil menü açıkken sayfa kaydırmasını kilitle, ESC ile kapat */
  useEffect(() => {
    document.body.classList.toggle("no-scroll", menuOpen);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`header${scrolled ? " scrolled" : ""}`} id="header">
      <div className="container header__inner">
        <Logo />

        <nav className={`nav${menuOpen ? " open" : ""}`} id="nav" aria-label="Ana menü">
          <ul className="nav__list">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`nav__link${active === item.href ? " active" : ""}`}
                  onClick={closeMenu}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#iletisim" className="btn btn--primary nav__cta" onClick={closeMenu}>
            Ücretsiz Teklif Al
          </a>
        </nav>

        <button
          className={`menu-toggle${menuOpen ? " open" : ""}`}
          aria-label={menuOpen ? "Menüyü kapat" : "Menüyü aç"}
          aria-expanded={menuOpen}
          aria-controls="nav"
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
