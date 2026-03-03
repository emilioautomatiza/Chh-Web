import { memo } from "react";

function MetricsSectionComponent() {
  return (
    <section id="respaldo" className="metrics" data-animate>
      <div className="container" data-animate>
        <h2 className="section-title" data-animate>Resultados y Valores</h2>
        <div className="section-rule delay-1" aria-hidden="true" data-animate></div>
        <p className="section-lead delay-2" data-animate>
          Un carrete de logros cuantificables y principios irrenunciables que respaldan cada representación de CHH Penalistas.
        </p>
        <div className="metrics-carousel" data-animate>
          <button className="metrics-control metrics-control--prev" type="button" aria-label="Ver valor anterior">
            <span className="metrics-control-icon" aria-hidden="true">&#x2B07;</span>
          </button>
          <div className="metrics-viewport">
            <div className="metrics-track" role="list" aria-label="Resultados destacados y valores del despacho">
              <article className="metric-card metric-card--image metric-card--img1 delay-1" role="listitem" data-animate>
                <span className="icon-square" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 3l7 3v5c0 5-3.5 8-7 9-3.5-1-7-4-7-9V6l7-3z" /><path d="M9 12.5l2.5 2.5L15 11" /></svg></span><h3>Integridad</h3><p>Honestidad y transparencia en cada paso del proceso.</p>
              </article>
              <article className="metric-card metric-card--image metric-card--img2 delay-2" role="listitem" data-animate>
                <span className="icon-square" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 4v13" /><path d="M6 8h12" /><path d="M7 8l-3 5h6l-3-5z" /><path d="M17 8l-3 5h6l-3-5z" /><path d="M10 17h4" /></svg></span><h3>Responsabilidad</h3><p>Compromiso total al tratar cada caso como propio.</p>
              </article>
              <article className="metric-card metric-card--image metric-card--img3 delay-3" role="listitem" data-animate>
                <span className="icon-square" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 6h10v7H8l-4 4V6z" /><path d="M20 10h-6l-2 2V6h8v4z" /></svg></span><h3>Franqueza</h3><p>Diagnósticos claros y objetivos para pronósticos realistas.</p>
              </article>
              <article className="metric-card delay-4" role="listitem" data-animate><span className="icon-square" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 4h8v3a4 4 0 0 1-8 0V4z" /><path d="M6 4h12" /><path d="M6 7a3 3 0 0 0 3 3" /><path d="M18 7a3 3 0 0 1-3 3" /><path d="M10 14h4" /><path d="M9 18h6" /></svg></span><h3>Excelencia</h3><p>Servicios respaldados por sólida preparación técnica y jurídica.</p></article>
              <article className="metric-card delay-1" role="listitem" data-animate><span className="icon-square" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M9 10a5 5 0 1 1 6 0c-1.2 1-2 2.5-2 4.2h-2c0-1.7-.8-3.2-2-4.2z" /><path d="M10.5 17h3" /><path d="M10 20h4" /></svg></span><h3>Innovación</h3><p>Enfoques modernos y vanguardistas como compliance penal y prueba técnica.</p></article>
              <article className="metric-card delay-2" role="listitem" data-animate><span className="icon-square" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 12l4-4 3 3 3-3 4 4-2.5 2.5" /><path d="M9.5 14.5l2.5 2.5 2.5-2.5" /><path d="M7 14l-2 2" /><path d="M17 14l2 2" /></svg></span><h3>Confianza</h3><p>Relaciones sólidas basadas en discreción y confidencialidad.</p></article>
            </div>
          </div>
          <button className="metrics-control metrics-control--next" type="button" aria-label="Ver siguiente valor">
            <span className="metrics-control-icon" aria-hidden="true">&#x2B07;</span>
          </button>
        </div>
      </div>
    </section>
  );
}

export const MetricsSection = memo(MetricsSectionComponent);


