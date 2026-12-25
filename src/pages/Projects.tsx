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

const TONES = ["band--plum", "", "band--mist", "band--lavender"];

function CaseStudy({ project, index, media }: { project: Case; index: number; media?: ReactNode }) {
  const { t } = useLanguage();

  return (
    <article id={project.key} className={`band case ${TONES[index % TONES.length]}`}>
      <h2 className="shout">{project.title}</h2>
      {media}
      <div className="case__text">
        <div className="stack">
          <p className="lead">{project.subtitle}</p>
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
  const cases: Case[] = [...t.projects.items, postgres];

  return (
    <>
      <header className="band band--lavender cases-head">
        <h1 className="display">{t.projects.title}</h1>
        <p className="lead">{t.projects.intro}</p>
        <nav aria-label={t.projects.listLabel}>
          <ul>
            {cases.map((project) => (
              <li key={project.key}>
                <a className="title" href={`#${project.key}`}>
                  {project.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>
      {t.projects.items.map((project, index) => {
        const image = IMAGES[project.key];
        return (
          <CaseStudy
            key={project.key}
            project={project}
            index={index}
            media={image && <img {...image} alt={project.title} loading={index === 0 ? "eager" : "lazy"} />}
          />
        );
      })}
      <CaseStudy
        project={postgres}
        index={t.projects.items.length}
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
    </>
  );
}
