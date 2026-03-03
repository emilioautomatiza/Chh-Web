import { memo, useCallback, useState } from "react";
import type { FormEvent } from "react";
import type { FormFeedback } from "../../types/ui";

const INITIAL_FEEDBACK: FormFeedback = { message: "", color: "#ffffff" };

function ConsultationSectionComponent() {
  const [feedback, setFeedback] = useState<FormFeedback>(INITIAL_FEEDBACK);

  const handleSubmit = useCallback((event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;

    if (!form.checkValidity()) {
      setFeedback({ message: "Por favor complete los campos obligatorios.", color: "#dc173e" });
      form.reportValidity();
      return;
    }

    setFeedback({ message: "¡Gracias! Hemos recibido su mensaje y nos comunicaremos pronto.", color: "#ffffff" });
    form.reset();
  }, []);

  return (
    <section id="consulta" className="consultation" data-animate>
      <div className="container" data-animate>
        <div className="consultation-card delay-1" data-animate>
          <header>
            <h2 id="consultation-title">Agenda una consulta especializada</h2>
            <p>Comparta su situación para activar una célula especializada. Respondemos con franqueza y confidencialidad en menos de 24 horas hábiles.</p>
          </header>
          <form id="contactForm" autoComplete="on" noValidate aria-labelledby="consultation-title" onSubmit={handleSubmit}>
            <div className="form-row">
              <div><label htmlFor="name">Nombre completo</label><input id="name" name="name" type="text" placeholder="Nombre y apellidos" required /></div>
              <div><label htmlFor="email">Correo electrónico</label><input id="email" name="email" type="email" placeholder="nombre@empresa.com" required /></div>
            </div>
            <div className="form-row">
              <div><label htmlFor="phone">Teléfono</label><input id="phone" name="phone" type="tel" placeholder="Ej. +52 449 000 0000" /></div>
              <div>
                <label htmlFor="service">Tipo de consulta</label>
                <select id="service" name="service" defaultValue="" required>
                  <option value="" disabled>Seleccione una opción</option>
                  <option value="defensa">Defensa penal corporativa</option><option value="compliance">Prevención y compliance</option><option value="litigio">Litigio estratégico</option><option value="investigacion">Investigaciones internas</option><option value="victimas">Atención a víctimas</option><option value="asesoria">Asesoría continua</option>
                </select>
              </div>
            </div>
            <div><label htmlFor="message">Mensaje</label><textarea id="message" name="message" placeholder="Comparta los detalles del caso o la consulta" required></textarea></div>
            <div className="form-actions"><button className="btn" type="submit">Enviar mensaje</button></div>
            <p id="formFeedback" role="status" aria-live="polite" style={{ color: feedback.color }}>{feedback.message}</p>
          </form>
        </div>
      </div>
    </section>
  );
}

export const ConsultationSection = memo(ConsultationSectionComponent);
