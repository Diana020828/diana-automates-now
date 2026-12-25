import { useState } from "react";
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
    <section className="section on-mist">
      <div className="shell omw">
        <div className="split">
          <h2 className="title">{project.title}</h2>
          <div className="stack">
            <p className="lead">{project.description}</p>
            <Link className="link" to="/projects">
              {t.featured.cta}
            </Link>
          </div>
        </div>
        <div>
          <div className="omw__tabs" role="group" aria-label={t.featured.screensLabel}>
            {t.featured.screens.map((name, index) => (
              <button key={name} type="button" aria-pressed={index === screen} onClick={() => setScreen(index)}>
                {name}
              </button>
            ))}
          </div>
          <div className="omw__screen">
            <img key={screen} src={SCREENS[screen]} alt={`${project.title}: ${t.featured.screens[screen]}`} loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  );
}
