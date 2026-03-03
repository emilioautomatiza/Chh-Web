import { memo } from "react";

function HeroSectionComponent() {
  return (
    <section id="inicio" className="hero" data-animate>
      <div className="hero-grid" aria-hidden="true"></div>
      <div className="container hero-content" data-animate>
        <div className="badge" data-animate>
          Penalistas
        </div>
        <h1 data-animate className="delay-1">
          CHH Penalistas
        </h1>
        <p data-animate className="tagline delay-2">
          Atención penal especializada, personalizada y estratégica
        </p>
        <p data-animate className="delay-3">
          Ofrecemos soluciones eficaces a los problemas de nuestros clientes, garantizando excelencia en la práctica del derecho
          penal mediante técnicas y métodos innovadores en cumplimiento normativo, consultoría, asesoría jurídica y defensa
          particular.
        </p>
        <div className="hero-actions delay-4" data-animate>
          <a className="btn" href="#consulta">
            Agendar consulta
          </a>
          <small>Respuestas en menos de 24 horas</small>
        </div>
      </div>
      <a className="chevron" href="#mision" aria-label="Descubrir más">
        ⬇
      </a>
    </section>
  );
}

export const HeroSection = memo(HeroSectionComponent);
