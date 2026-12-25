import { useLanguage } from "@/contexts/LanguageContext";
import { CV, EMAIL, GITHUB_URL, LINKEDIN_URL, VULCANO_URL } from "@/lib/links";

export function Footer() {
  const { language, t } = useLanguage();

  return (
    <footer className="on-plum">
      <div className="shell site-footer">
        <p>{t.footer.line}</p>
        <div className="site-footer__links">
          <a className="link" href={`mailto:${EMAIL}`}>
            {t.nav.email}
          </a>
          <a className="link" href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a className="link" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a className="link" href={VULCANO_URL} target="_blank" rel="noopener noreferrer">
            Vulcano
          </a>
          <a className="link" href={CV[language].href} download={CV[language].file}>
            {t.nav.cv}
          </a>
        </div>
      </div>
    </footer>
  );
}
