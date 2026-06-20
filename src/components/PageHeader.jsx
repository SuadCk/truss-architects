import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function PageHeader({ title, subtitle, bgImage }) {
  return (
    <div className="relative w-full h-[35vh] md:h-[45vh] bg-charcoal-deep flex items-center overflow-hidden border-b border-white/5">
      {/* Background Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-20 filter grayscale contrast-125"
        style={{ backgroundImage: bgImage ? `url(${bgImage})` : "none" }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/80 to-transparent" />

      {/* Grid line overlay for architectural draft look */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(197,168,128,0.08),rgba(255,255,255,0))]" />
      
      <div className="relative max-w-7xl mx-auto px-6 md:px-12 w-full pt-16 z-10 flex flex-col justify-end h-full pb-8 md:pb-12">
        <nav className="text-xs uppercase tracking-widest text-concrete mb-3 flex items-center gap-2">
          <Link to="/" className="hover:text-gold transition-colors">Home</Link>
          <span className="text-gold/50">/</span>
          <span className="text-gold">{title}</span>
        </nav>

        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif text-4xl md:text-6xl text-white font-light tracking-wide m-0"
        >
          {title}
        </motion.h1>

        {subtitle && (
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="text-concrete text-sm md:text-base uppercase tracking-widest mt-2 font-light max-w-2xl"
          >
            {subtitle}
          </motion.p>
        )}

        {/* Decorative Gold line */}
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: "60px" }}
          transition={{ duration: 1, delay: 0.3 }}
          className="h-[2px] bg-gold mt-6"
        />
      </div>
    </div>
  );
}
