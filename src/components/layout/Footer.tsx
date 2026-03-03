import { memo } from "react";

function FooterComponent() {
  return (
    <footer className="footer" aria-label="Información de pie de página">
      <div className="container">
        <div className="footer-top">
          <div className="footer-column footer-column--brand">
            <a className="logo-placeholder logo-placeholder--footer" href="index.html" aria-label="Inicio">
              <img src="/1logo chh web copy copy copy.svg" alt="CHH Penalistas" width={176} height={60} loading="lazy" decoding="async" style={{ height: "60px", width: "auto" }} />
            </a>
            <h3>CHH Penalistas</h3>
            <p>Excelencia, integridad e innovación en defensa penal. Protegemos sus derechos con responsabilidad, franqueza y confianza absoluta.</p>
          </div>
          <div className="footer-column"><h4>Contacto</h4><ul className="footer-list"><li className="footer-list-item"><span className="footer-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.88 19.88 0 0 1-8.63-3.07A19.5 19.5 0 0 1 3.15 8.81 19.88 19.88 0 0 1 .08 0 2 2 0 0 1 2.07 0h3a2 2 0 0 1 2 1.72 12.68 12.68 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L6 7.91a16 16 0 0 0 6.09 6.09l1.27-1.27a2 2 0 0 1 2.11-.45 12.68 12.68 0 0 0 2.81.7 2 2 0 0 1 1.72 2z" /></svg></span><div><strong>Celulares</strong><div style={{ display: "grid", gap: "4px" }}><a href="tel:+524495489025">449.548.9025</a><a href="tel:+524491293402">449.129.3402</a></div></div></li><li className="footer-list-item"><span className="footer-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" /><polyline points="22 6 12 13 2 6" /></svg></span><div><strong>Correo</strong><a href="mailto:contacto@chhpenalistas.com">contacto@chhpenalistas.com</a></div></li><li className="footer-list-item"><span className="footer-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M21 10c0 6-9 12-9 12s-9-6-9-12a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg></span><div><strong>Dirección</strong><span>Hernando Martell #404, Jardines de la Asunción, Aguascalientes, México</span></div></li></ul></div>
          <div className="footer-column"><h4>Recursos</h4><ul className="footer-list"><li className="footer-list-item"><span className="footer-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6" /></svg></span><a href="#servicios">Portafolio de servicios</a></li><li className="footer-list-item"><span className="footer-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6" /></svg></span><a href="#consulta">Agendar consulta</a></li><li className="footer-list-item"><span className="footer-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6" /></svg></span><a className="footer-link-uniform" href="#respaldo">Historias de éxito</a></li></ul></div>
        </div>
        <div className="footer-bottom"><p>© 2025 CHH Penalistas. Todos los derechos reservados. ⎮ Creado por Albertoautomatiza</p></div>
      </div>
    </footer>
  );
}

export const Footer = memo(FooterComponent);

