import { memo } from "react";

function MissionVisionSectionComponent() {
  return (
    <section id="mision" className="mission-vision" data-animate>
      <div className="container" data-animate>
        <h2 className="section-title" data-animate>
          Misión y Visión
        </h2>
        <div className="section-rule delay-1" aria-hidden="true" data-animate></div>
        <div className="mission-vision-grid">
          <article className="mission-card delay-1" data-animate>
            <span className="icon-square" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="8" />
                <circle cx="12" cy="12" r="4" />
                <path d="M12 4v2" />
                <path d="M12 18v2" />
                <path d="M4 12h2" />
                <path d="M18 12h2" />
              </svg>
            </span>
            <h3>Misión</h3>
            <p>
              Ofrecer atención especializada, personalizada y estratégica para conseguir soluciones eficaces a los problemas de
              los clientes y garantizar la excelencia en la práctica del derecho penal mediante técnicas y métodos innovadores en
              cumplimiento normativo, consultoría, asesoría jurídica y defensa particular.
            </p>
          </article>
          <article className="mission-card delay-2" data-animate>
            <span className="icon-square" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12z" />
                <circle cx="12" cy="12" r="3" />
                <path d="M12 9v1" />
              </svg>
            </span>
            <h3>Visión</h3>
            <p>
              Construir un estudio especializado en derecho penal líder en México, centrado en la prevención y resolución de
              asuntos complejos, consolidando su reputación por excelencia, innovación y confianza, y convirtiéndose en la opción
              número uno para clientes y casos de alto perfil en el país.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

export const MissionVisionSection = memo(MissionVisionSectionComponent);

