import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function WhatsAppButton() {
  const phoneNumber = "15550199"; // Example international format number
  const message = encodeURIComponent("Hello Truss Architects, I would like to inquire about your modern residential architectural designs.");
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        className="relative flex items-center justify-center w-14 h-14 bg-charcoal-light hover:bg-[#128C7E]/20 text-gold border border-gold/40 hover:border-[#25D366] rounded-full shadow-2xl transition-luxury group"
        aria-label="Contact us on WhatsApp"
      >
        {/* Soft pulse rings */}
        <span className="absolute inline-flex h-full w-full rounded-full bg-gold/10 animate-ping opacity-75"></span>
        <span className="absolute inline-flex h-full w-full rounded-full bg-gold/5 animate-pulse opacity-40"></span>
        
        <MessageCircle size={26} className="relative z-10 transition-colors group-hover:text-[#25D366]" />
        
        {/* Hover label */}
        <div className="absolute right-16 px-3 py-1 bg-charcoal border border-gold/20 text-gold text-xs uppercase tracking-widest whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 translate-x-2 transition-luxury">
          Chat with an Architect
        </div>
      </motion.a>
    </div>
  );
}
