import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => (
  <a
    href="https://wa.me/919648069161?text=Hello%2C%20I%20want%20to%20know%20more%20about%20Elite%20Pips%20Academy."
    target="_blank"
    rel="noopener noreferrer"
    className="floating-whatsapp"
    aria-label="Chat on WhatsApp"
  >
    <MessageCircle size={26} className="text-white" />
  </a>
);

export default WhatsAppButton;
