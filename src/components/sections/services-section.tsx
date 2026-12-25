import { ServiceDrawing } from "@/components/service-drawing";
import { useLanguage } from "@/contexts/LanguageContext";

// Same order as t.services.list
const TONES = ["band--plum", "band--lavender", "band--mist", "band--lavender"];

export function ServicesSection() {
  const { t } = useLanguage();
  const { services } = t;

  return (
    <section id="servicios" className="services" aria-label={services.title}>
      {services.list.map((service, index) => (
        <article key={service.title} className={`band service ${TONES[index]}`}>
          <div className="stack">
            <h2 className="shout">{service.outcome}</h2>
            <h3 className="lead">{service.title}</h3>
            <p>{`${services.idealLabel} ${service.idealFor}`}</p>
            <ul className="bullets">
              {service.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <ServiceDrawing index={index} lines={service.drawing} />
        </article>
      ))}
    </section>
  );
}
