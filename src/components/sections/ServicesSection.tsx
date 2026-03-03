import { memo } from "react";

function ServicesSectionComponent() {
  return (
    <section id="servicios" className="services" data-animate>
      <div className="container" data-animate>
        <h2 className="section-title" data-animate>Servicios</h2>
        <div className="section-rule delay-1" aria-hidden="true" data-animate></div>
        <p className="section-lead delay-2" data-animate>Diseñamos soluciones estratégicas con integridad y franqueza para directivos, empresas e instituciones financieras que enfrentan procedimientos penales o buscan prevenir riesgos mediante programas de cumplimiento innovadores.</p>
        <div className="services-grid">
          <article className="service delay-1" data-animate><span className="icon-square" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 10h16" /><path d="M6 10v8" /><path d="M18 10v8" /><path d="M4 18h16" /><path d="M9 18v-5h6v5" /><path d="M8 6l4-2 4 2" /></svg></span><h3>Defensa Penal Corporativa</h3><p>Representación integral para empresas y ejecutivos ante autoridades investigadoras y tribunales.</p><ul><li>Asistencia en investigaciones federales y locales</li><li>Estrategia en delitos financieros, fiscales y patrimoniales</li><li>Negociaciones con autoridades y criterios de oportunidad</li></ul></article>
          <article className="service delay-2" data-animate><span className="icon-square" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 5h14v14H5z" /><path d="M8 9l2 2 4-4" /><path d="M8 14h8" /><path d="M8 17h6" /></svg></span><h3>Prevención y Compliance Penal</h3><p>Diseño e implementación de programas de integridad y prevención de riesgos penales.</p><ul><li>Mapeo y gestión de riesgos corporativos</li><li>Capacitación a consejo de administración y mandos directivos</li><li>Protocolos de actuación y respuesta ante crisis</li></ul></article>
          <article className="service delay-3" data-animate><span className="icon-square" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 18l2-7h3l-1 3 4 4" /><path d="M12 5a3 3 0 0 1 3 3" /><path d="M5 21h14" /></svg></span><h3>Litigio Estratégico</h3><p>Coordinación de estrategias multidisciplinarias en litigios complejos y de alto impacto mediático.</p><ul><li>Defensa integral ante procedimientos administrativos sancionadores</li><li>Acciones de reparación del daño y litigio civil relacionado</li><li>Gestión de reputación y comunicación de crisis</li></ul></article>
          <article className="service delay-4" data-animate><span className="icon-square" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6" /><path d="M15.5 15.5L20 20" /><path d="M11 8v3l2 2" /></svg></span><h3>Investigaciones Internas</h3><p>Equipos especializados para esclarecer hechos dentro de la organización con enfoque jurídico y forense.</p><ul><li>Entrevistas y análisis documental</li><li>Coordinación con firmas forenses y peritos</li><li>Recomendaciones ejecutables y seguimiento</li></ul></article>
          <article className="service delay-1" data-animate><span className="icon-square" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12a4 4 0 0 1 4-4h2" /><path d="M19 12a4 4 0 0 0-4-4h-2" /><path d="M5 12v5l3 2 4-3 4 3 3-2v-5" /></svg></span><h3>Atención a Víctimas</h3><p>Representación de empresas o personas afectadas por delitos económicos y de corrupción.</p><ul><li>Presentación de denuncias y querellas</li><li>Recuperación patrimonial y medidas cautelares</li><li>Coordinación con autoridades de procuración de justicia</li></ul></article>
          <article className="service delay-2" data-animate><span className="icon-square" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 4l7 4v4c0 4.5-3 6.5-7 8-4-1.5-7-3.5-7-8V8l7-4z" /><path d="M10 12h4" /><path d="M9 15h6" /><path d="M12 9v3" /></svg></span><h3>Asesoría a Consejos y Comités</h3><p>Acompañamiento permanente a órganos de gobierno corporativo frente a riesgos penales.</p><ul><li>Sesiones estratégicas y opinión especializada</li><li>Evaluación de operaciones sensibles</li><li>Actualización normativa y mejores prácticas</li></ul></article>
        </div>
        <div className="services-offices-action delay-3" data-animate><a className="btn" href="#contacto">Nuestras Oficinas</a></div>
        <div className="cta-band delay-3" data-animate>
          <span className="icon-square" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 9v6l10 3V6L4 9z" /><path d="M18 10v4" /><path d="M6 15v2a2 2 0 0 0 2 2h1" /></svg></span>
          <h3>Deja que nuestros clientes hablen por nosotros.</h3>
          <p>Buscamos la mejor solución para nuestros clientes. Obtenga una evaluación estratégica sin costo.</p>
          <a className="btn" href="#consulta">CASOS DE ÉXITO</a>
        </div>
      </div>
    </section>
  );
}

export const ServicesSection = memo(ServicesSectionComponent);
