import type { CSSProperties, ReactNode } from "react";
import awardsImage from "@/assets/Awards-CFOPro.webp";
import linkedinImage from "@/assets/Content-linkedin-I.webp";
import postgresPoster from "@/assets/Flujo-posgress-poster.webp";
import postgresVideo from "@/assets/Flujo-posgress.mp4";
import cfoproImage from "@/assets/Web-site.webp";
import adesuImage from "@/assets/adesu-website.webp";
import cvImage from "@/assets/cv-wit-ia.webp";
import omwImage from "@/assets/omw-appointments.webp";
import whatsappImage from "@/assets/workflow-n8n.webp";
import { Words } from "@/components/words";
import { useLanguage } from "@/contexts/LanguageContext";
import { useSeo } from "@/hooks/use-seo";
import { tiltTiles } from "@/lib/tilt";

// Screenshot of each case, by the stable key of the translations. The student
// tracker has none: its code and data belong to the client.
const IMAGES: Record<string, { src: string; width: number; height: number }> = {
  dashboard: { src: omwImage, width: 1430, height: 796 },
  whatsapp: { src: whatsappImage, width: 1000, height: 324 },
  linkedin: { src: linkedinImage, width: 1200, height: 606 },
  portfolio: { src: cfoproImage, width: 1200, height: 815 },
  adesu: { src: adesuImage, width: 1200, height: 666 },
  awards: { src: awardsImage, width: 1200, height: 663 },
  cv: { src: cvImage, width: 1000, height: 550 },
};

type Case = {
  key: string;
  title: string;
  subtitle: string;
  description: string;
  tools: string[];
  results: string[];
  link?: string;
  linkKind?: string;
};

function CaseStudy({ project, media, wide }: { project: Case; media?: ReactNode; wide?: boolean }) {
  const { t } = useLanguage();

  return (
    <article id={project.key} className="tile" style={{ "--span": wide ? 12 : 6 } as CSSProperties}>
      {media}
      <h2 className="title">{project.title}</h2>
      <p className="lead">{project.subtitle}</p>
      <p>{project.description}</p>
      <div>
        <h3>{t.projects.resultsLabel}</h3>
        <ul className="bullets">
          {project.results.map((result) => (
            <li key={result}>{result}</li>
          ))}
        </ul>
      </div>
      <div>
        <h3>{t.projects.toolsLabel}</h3>
        <p>{project.tools.join(", ")}</p>
      </div>
      {project.link && (
        <a className="link" href={project.link} target="_blank" rel="noopener noreferrer">
          {project.linkKind === "code" ? t.projects.viewCode : t.projects.viewWebsite}
        </a>
      )}
    </article>
  );
}

export function ProjectsPage() {
  const { t } = useLanguage();
  useSeo({ title: t.pageTitles.projects, description: t.pageDescriptions.projects });

  const postgres: Case = { key: "postgres", ...t.projects.postgres };

  return (
    <>
      <header className="page-head">
        <h1 className="display">
          <Words>{t.projects.title}</Words>
        </h1>
        <p className="lead">{t.projects.intro}</p>
      </header>

      <section
        className="mosaic"
        aria-label={t.projects.listLabel}
        onPointerMove={tiltTiles}
        onPointerLeave={tiltTiles}
      >
        {t.projects.items.map((project, index) => {
          const image = IMAGES[project.key];
          return (
            <CaseStudy
              key={project.key}
              project={project}
              wide={index === 0}
              media={image && <img {...image} alt={project.title} loading={index === 0 ? "eager" : "lazy"} />}
            />
          );
        })}
        <CaseStudy
          project={postgres}
          media={
            <video
              src={postgresVideo}
              poster={postgresPoster}
              width={1280}
              height={658}
              controls
              muted
              playsInline
              preload="none"
            />
          }
        />
      </section>
    </>
  );
}
