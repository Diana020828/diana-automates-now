import type { CSSProperties } from "react";
import dianaProfile from "@/assets/diana-profile.webp";
import { OmwCase } from "@/components/sections/omw-case";
import { useLanguage } from "@/contexts/LanguageContext";
import { VULCANO_URL } from "@/lib/links";
import { tiltTiles } from "@/lib/tilt";

const span = (columns: number) => ({ "--span": columns }) as CSSProperties;

// Same order as t.services.list
const SERVICE_TILES = [
  { columns: 7, tone: "tile--lavender" },
  { columns: 5, tone: "" },
  { columns: 5, tone: "" },
  { columns: 7, tone: "tile--lavender" },
];

export function MosaicSection() {
  const { t } = useLanguage();
  const { about, services } = t;

  return (
    <>
      <section
        id="servicios"
        className="mosaic"
        aria-label={services.title}
        onPointerMove={tiltTiles}
        onPointerLeave={tiltTiles}
      >
        {services.list.map((service, index) => {
          const { columns, tone } = SERVICE_TILES[index];
          return (
            <article key={service.title} className={`tile ${tone}`} style={span(columns)}>
              <h2 className="title">{service.outcome}</h2>
              <h3>{service.title}</h3>
              <p>{`${services.idealLabel} ${service.idealFor}`}</p>
              <ul className="bullets">
                {service.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          );
        })}
      </section>

      <div className="mosaic" onPointerMove={tiltTiles} onPointerLeave={tiltTiles}>
        <OmwCase />
        <section id="sobre-mi" className="tile" style={span(5)}>
          <img className="tile__photo" src={dianaProfile} alt="" width={800} height={1000} loading="lazy" />
          <h2 className="title">{about.title}</h2>
          <p>{about.paragraphs[0]}</p>
        </section>
        <section className="tile" style={span(7)}>
          <p className="lead">{about.paragraphs[1]}</p>
          <ul className="bullets">
            {about.facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
          <div className="tile tile--plum">
            <h2 className="title">{`${about.vulcanoLabel} ${about.vulcanoTitle}`}</h2>
            <p>{about.vulcanoBody}</p>
            <a className="link" href={VULCANO_URL} target="_blank" rel="noopener noreferrer">
              {about.vulcanoCta}
            </a>
          </div>
        </section>
      </div>
    </>
  );
}
