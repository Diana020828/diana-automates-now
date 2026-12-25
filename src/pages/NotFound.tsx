import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";

const NotFound = () => {
  const { t } = useLanguage();

  return (
    <section className="page-head on-lavender">
      <div className="shell stack">
        <h1 className="display">{t.notFound.title}</h1>
        <p className="lead">{t.notFound.body}</p>
        <Link to="/" className="btn">
          {t.notFound.cta}
        </Link>
      </div>
    </section>
  );
};

export default NotFound;
