import type { ReactNode } from "react";
import awardsImage from "@/assets/Awards-CFOPro.webp";
import linkedinImage from "@/assets/Content-linkedin-I.webp";
import postgresPoster from "@/assets/Flujo-posgress-poster.webp";
import postgresVideo from "@/assets/Flujo-posgress.mp4";
import cfoproImage from "@/assets/Web-site.webp";
import adesuImage from "@/assets/adesu-website.webp";
import cvImage from "@/assets/cv-wit-ia.webp";
import omwImage from "@/assets/omw-appointments.webp";
import whatsappImage from "@/assets/workflow-n8n.webp";
import { useLanguage } from "@/contexts/LanguageContext";
import { useSeo } from "@/hooks/use-seo";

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

function CaseStudy({ project, media }: { project: Case; media?: ReactNode }) {
  const { t } = useLanguage();

  return (
    <article id={project.key} className="case">
      <div className="stack">
        <h2 className="title">{project.title}</h2>
        <p className="lead">{project.subtitle}</p>
      </div>
      {media}
      <div className="case__detail">
        <div className="stack">
          <p>{project.description}</p>
          {project.link && (
            <a className="link" href={project.link} target="_blank" rel="noopener noreferrer">
              {project.linkKind === "code" ? t.projects.viewCode : t.projects.viewWebsite}
            </a>
          )}
        </div>
        <div className="stack">
          <h3>{t.projects.resultsLabel}</h3>
          <ul className="bullets">
            {project.results.map((result) => (
              <li key={result}>{result}</li>
            ))}
          </ul>
          <h3>{t.projects.toolsLabel}</h3>
          <p>{project.tools.join(", ")}</p>
        </div>
      </div>
    </article>
  );
}

export function ProjectsPage() {
  const { t } = useLanguage();
  useSeo({ title: t.pageTitles.projects, description: t.pageDescriptions.projects });

  const postgres: Case = { key: "postgres", ...t.projects.postgres };

  return (
    <>
      <section className="page-head on-lavender">
        <div className="shell stack">
          <h1 className="display">{t.projects.title}</h1>
          <p className="lead">{t.projects.intro}</p>
        </div>
      </section>

      <div className="section shell cases">
        <nav className="cases__index" aria-label={t.projects.listLabel}>
          {[...t.projects.items, postgres].map((project) => (
            <a key={project.key} href={`#${project.key}`}>
              {project.title}
            </a>
          ))}
        </nav>
        <div className="cases__list">
          {t.projects.items.map((project, index) => {
            const image = IMAGES[project.key];
            return (
              <CaseStudy
                key={project.key}
                project={project}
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
        </div>
      </div>
    </>
  );
}
