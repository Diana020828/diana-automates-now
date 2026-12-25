import { type CSSProperties, useState } from "react";
import { Link } from "react-router-dom";
import omwAppointments from "@/assets/omw-appointments.webp";
import omwBilling from "@/assets/omw-billing.webp";
import omwDashboard from "@/assets/omw-dashboard.webp";
import { useLanguage } from "@/contexts/LanguageContext";
import { leanTowardsPointer } from "@/lib/lean";

// Same order as t.featured.screens
const SCREENS = [omwAppointments, omwBilling, omwDashboard];

export function OmwCase() {
  const { t } = useLanguage();
  const [screen, setScreen] = useState(0);
  const project = t.projects.items[0];

  return (
    <section
      className="band band--plum screens"
      onPointerMove={leanTowardsPointer}
      onPointerLeave={leanTowardsPointer}
    >
      <h2 className="shout">{project.title}</h2>
      <div className="screens__side">
        <p className="lead">{project.subtitle}</p>
        <div className="screens__tabs" role="group" aria-label={t.featured.screensLabel}>
          {t.featured.screens.map((name, index) => (
            <button key={name} type="button" aria-pressed={index === screen} onClick={() => setScreen(index)}>
              {name}
            </button>
          ))}
        </div>
      </div>
      <div className="screens__view">
        {SCREENS.map((src, index) => {
          // 0 is the front of the deck
          const depth = (index - screen + SCREENS.length) % SCREENS.length;
          return (
            <img
              key={src}
              src={src}
              alt={depth === 0 ? `${project.title}: ${t.featured.screens[index]}` : ""}
              style={{ "--depth": depth, zIndex: SCREENS.length - depth } as CSSProperties}
              loading="lazy"
            />
          );
        })}
      </div>
      <Link className="btn" to="/projects">
        {t.featured.cta}
      </Link>
    </section>
  );
}
