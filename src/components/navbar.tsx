import { Link, useLocation } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { CALENDLY_URL } from "@/lib/links";

export function Navbar() {
  const { language, setLanguage, t } = useLanguage();
  const { pathname } = useLocation();
  const otherLanguage = language === "en" ? "es" : "en";

  const links = [
    { name: t.nav.services, to: "/#servicios" },
    { name: t.nav.cases, to: "/projects" },
    { name: t.nav.about, to: "/#sobre-mi" },
  ];

  return (
    <header>
      <div className="top">
        <Link to="/">Diana Pinzon</Link>
        <button type="button" lang={otherLanguage} onClick={() => setLanguage(otherLanguage)}>
          {otherLanguage === "es" ? "Español" : "English"}
        </button>
      </div>
      <nav className="dock" aria-label={t.nav.label}>
        {links.map((item) => (
          <Link key={item.to} to={item.to} aria-current={item.to === pathname ? "page" : undefined}>
            {item.name}
          </Link>
        ))}
        <a className="dock__book" href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
          {t.nav.book}
        </a>
      </nav>
    </header>
  );
}
