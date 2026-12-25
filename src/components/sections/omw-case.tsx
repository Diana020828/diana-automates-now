import { type CSSProperties, useState } from "react";
import { Link } from "react-router-dom";
import omwAppointments from "@/assets/omw-appointments.webp";
import omwBilling from "@/assets/omw-billing.webp";
import omwDashboard from "@/assets/omw-dashboard.webp";
import { useLanguage } from "@/contexts/LanguageContext";

// Same order as t.featured.screens
const SCREENS = [omwAppointments, omwBilling, omwDashboard];

export function OmwCase() {
  const { t } = useLanguage();
  const [screen, setScreen] = useState(0);
  const project = t.projects.items[0];

  return (
    <section className="tile" style={{ "--span": 12 } as CSSProperties}>
      <h2 className="title">{project.title}</h2>
      <div className="screens__tabs" role="group" aria-label={t.featured.screensLabel}>
        {t.featured.screens.map((name, index) => (
          <button key={name} type="button" aria-pressed={index === screen} onClick={() => setScreen(index)}>
            {name}
          </button>
        ))}
      </div>
      <div className="screens__view">
        <img
          key={screen}
          src={SCREENS[screen]}
          alt={`${project.title}: ${t.featured.screens[screen]}`}
          loading="lazy"
        />
      </div>
      <Link className="btn" to="/projects">
        {t.featured.cta}
      </Link>
    </section>
  );
}
