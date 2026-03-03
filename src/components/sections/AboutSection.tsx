import { memo } from "react";

function AboutSectionComponent() {
  return (
    <section id="nosotros" data-animate>
      <div className="container" data-animate>
        <h2 className="section-title" data-animate>
          Nosotros
        </h2>
        <div className="section-rule delay-1" aria-hidden="true" data-animate></div>
        <p className="section-lead delay-2" data-animate>
          Somos un despacho penal especializado que combina integridad, responsabilidad y franqueza para acompañar a personas y
          organizaciones en asuntos complejos, resguardando su reputación y patrimonio.
        </p>
        <div className="about-grid">
          <article className="card-dark delay-1" data-animate>
            <span className="icon-square icon-square--light" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6l7-3z" />
                <path d="M9 12l3 3 3-3" />
              </svg>
            </span>
            <h3>Excelencia penal estratégica</h3>
            <p>
              Desde Ciudad de México hasta Aguascalientes, integramos equipos multidisciplinarios para diseñar estrategias a la
              medida de cada caso. Priorizamos el análisis profundo, la comunicación directa y la máxima confidencialidad.
            </p>
            <p>
              Trabajamos junto a directivos, consejos y personas físicas para anticipar riesgos, activar defensas ágiles y
              resolver controversias de alto impacto con profesionalismo absoluto.
            </p>
            <p className="signature">
              “Cada estrategia está guiada por la misión de proteger a nuestros clientes con innovación, excelencia e
              integridad.”
            </p>
          </article>
          <div className="about-support delay-2" data-animate>
            <h3 data-animate>Metodología CHH Penalistas</h3>
            <p data-animate className="delay-1">
              Integramos células especializadas para anticipar riesgos, activar defensas y cuidar la reputación de cada cliente
              con absoluta confidencialidad.
            </p>
            <div className="timeline" role="list">
              <div className="timeline-item" role="listitem" data-animate>
                <span className="timeline-marker" aria-hidden="true"></span>
                <div className="timeline-content">
                  <h4>Diagnóstico estratégico inmediato</h4>
                  <p>Analizamos hechos, documentación y contexto regulatorio para proyectar escenarios realistas desde el primer contacto.</p>
                </div>
              </div>
              <div className="timeline-item delay-1" role="listitem" data-animate>
                <span className="timeline-marker" aria-hidden="true"></span>
                <div className="timeline-content">
                  <h4>Diseño de táctica personalizada</h4>
                  <p>Construimos rutas de acción con base en compliance penal, litigio estratégico y producción probatoria innovadora.</p>
                </div>
              </div>
              <div className="timeline-item delay-2" role="listitem" data-animate>
                <span className="timeline-marker" aria-hidden="true"></span>
                <div className="timeline-content">
                  <h4>Acompañamiento 24/7</h4>
                  <p>Mantenemos comunicación directa con directivos y equipos jurídicos para ejecutar la estrategia y ajustar en tiempo real.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export const AboutSection = memo(AboutSectionComponent);
