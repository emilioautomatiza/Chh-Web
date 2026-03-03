import { memo } from "react";

function WhatsAppFloatComponent() {
  return (
    <a className="whatsapp-float" href="https://wa.me/524495489025" target="_blank" rel="noopener" aria-label="Contactar por WhatsApp">
      <img src="https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/whatsapp.svg" alt="WhatsApp" width={40} height={40} loading="lazy" decoding="async" />
    </a>
  );
}

export const WhatsAppFloat = memo(WhatsAppFloatComponent);

