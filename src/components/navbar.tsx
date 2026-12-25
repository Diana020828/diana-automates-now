import { Link, useLocation } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { CALENDLY_URL } from "@/lib/links";

export function Navbar() {
  const { language, setLanguage, t } = useLanguage();
  const { pathname, key } = useLocation();
  const otherLanguage = language === "en" ? "es" : "en";

  const links = [
    { name: t.nav.services, to: "/#servicios" },
    { name: t.nav.cases, to: "/projects" },
    { name: t.nav.about, to: "/#sobre-mi" },
    { name: t.nav.contact, to: "/#contacto" },
  ].map((item) => (
    <Link key={item.to} to={item.to} aria-current={item.to === pathname ? "page" : undefined}>
      {item.name}
    </Link>
  ));

  return (
    <header className="site-header">
      <nav className="shell site-header__inner" aria-label={t.nav.label}>
        <Link to="/" className="brand">
          Diana Pinzon
        </Link>
        <div className="site-header__links">{links}</div>
        <div className="site-header__actions">
          <button type="button" lang={otherLanguage} onClick={() => setLanguage(otherLanguage)}>
            {otherLanguage === "es" ? "Español" : "English"}
          </button>
          <a className="btn site-header__book" href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
            {t.nav.book}
          </a>
          {/* A new key per navigation remounts the menu closed */}
          <details key={key} className="menu">
            <summary>{t.nav.menu}</summary>
            <div className="menu__panel">{links}</div>
          </details>
        </div>
      </nav>
    </header>
  );
}
