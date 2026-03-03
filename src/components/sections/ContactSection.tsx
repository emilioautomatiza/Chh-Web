import { memo } from "react";

function ContactSectionComponent() {
  return (
    <section id="contacto" className="contact" data-animate>
      <div className="container" data-animate>
        <h2 className="section-title" data-animate>Contacto</h2>
        <div className="section-rule delay-1" aria-hidden="true" data-animate></div>
        <p className="section-lead delay-2" data-animate>Comparta su caso o inquietud. Un integrante del despacho responderá con franqueza y atención personalizada en un plazo máximo de 24 horas hábiles.</p>
        <div className="contact-grid">
          <aside className="contact-card delay-2" data-animate>
            <h3>Datos de contacto directo</h3>
            <div className="contact-info">
              <div className="contact-info-item" data-animate>
                <div>
                  <strong>Celulares</strong>
                  <div style={{ display: "grid", gap: "6px" }}>
                    <a href="tel:+524495489025">449.548.9025</a>
                    <a href="tel:+524491293402">449.129.3402</a>
                  </div>
                  <button className="contact-outline-badge" type="button">Emergencias 24/7 Vía Telefónica</button>
                </div>
              </div>
              <div className="contact-info-item delay-1" data-animate><div><strong>Correo</strong><a href="mailto:contacto@chhpenalistas.com">contacto@chhpenalistas.com</a></div></div>
              <div className="contact-info-item delay-2" data-animate><div><strong>Ubicación</strong><p>Hernando Martell #404, Jardines de la Asunción, Aguascalientes, México</p></div></div>
              <div className="contact-info-item delay-3" data-animate><div><strong>Horario de atención</strong><p>Lunes a Viernes: 9:00 - 19:00<br />Sábados: 10:00 - 14:00</p><button className="contact-outline-badge" type="button">previa cita</button></div></div>
              <div className="contact-cta" data-animate><a className="btn" href="#consulta">SOLICITA CITA</a></div>
            </div>
          </aside>
          <div className="map-card delay-3" data-animate>
            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3732.023031502582!2d-102.30100772472994!3d21.87288625925613!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8429ee30f35fff9f%3A0x403e84aa76779b57!2sHernando%20Martell%20404%2C%20Jardines%20de%20la%20Asunci%C3%B3n%2C%2020220%20Aguascalientes%2C%20Ags.%2C%20Mexico!5e0!3m2!1ses!2smx!4v1700000000000!5m2!1ses!2smx" allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Mapa de la ubicación de CHH Penalistas en Aguascalientes"></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}

export const ContactSection = memo(ContactSectionComponent);

