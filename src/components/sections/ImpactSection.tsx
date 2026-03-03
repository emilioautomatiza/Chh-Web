import { memo } from "react";

function ImpactSectionComponent() {
  return (
    <section className="impact" aria-labelledby="impact-title" data-animate>
      <div className="container" data-animate>
        <h2 id="impact-title" className="section-title" data-animate>Indicadores Estratégicos</h2>
        <div className="section-rule delay-1" aria-hidden="true" data-animate></div>
        <p className="section-lead delay-2" data-animate>Resultados cuantificables que respaldan nuestra dedicación permanente en la defensa penal estratégica.</p>
        <div className="impact-cards" role="list" aria-label="Indicadores clave del despacho">
          <article className="impact-card delay-1" role="listitem" data-animate><span className="icon-square" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 19h16" /><path d="M6 19V9" /><path d="M10 19V5" /><path d="M14 19V9" /><path d="M18 19V5" /><path d="M5 9h14" /></svg></span><strong className="impact-number" data-number="20" data-suffix="+">20+</strong><p>Años de experiencia combinada en litigio penal estratégico.</p></article>
          <article className="impact-card delay-2" role="listitem" data-animate><span className="icon-square" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="4" /><path d="M12 8v4l2 2" /><path d="M16 8l3-3" /></svg></span><strong className="impact-number" data-number="95" data-suffix="%">95%</strong><p>Índice de resolución favorable en procedimientos complejos.</p></article>
          <article className="impact-card delay-3" role="listitem" data-animate><span className="icon-square" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" /><path d="M12 8v4l2.5 1.5" /><path d="M16.5 7.5L19 5" /><path d="M7.5 16.5L5 19" /></svg></span><strong className="impact-number" data-number="24/7">24/7</strong><p>Acompañamiento permanente durante crisis corporativas.</p></article>
        </div>
      </div>
    </section>
  );
}

export const ImpactSection = memo(ImpactSectionComponent);
