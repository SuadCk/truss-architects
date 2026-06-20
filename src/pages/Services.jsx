import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PageHeader from "../components/PageHeader";
import { servicesData } from "../data/servicesData";
import { 
  Layout, 
  Feather, 
  HardHat, 
  Eye, 
  Landmark, 
  Settings, 
  RefreshCw, 
  Plus, 
  Minus,
  CheckCircle,
  ArrowRight
} from "lucide-react";
import { Link } from "react-router-dom";

// Mapping names to components
const iconMap = {
  Layout: Layout,
  Feather: Feather,
  HardHat: HardHat,
  Eye: Eye,
  Landmark: Landmark,
  Settings: Settings,
  RefreshCw: RefreshCw
};

export default function Services() {
  const [activeTab, setActiveTab] = useState(servicesData[0].id);
  const [expandedAccordion, setExpandedAccordion] = useState(servicesData[0].id);

  const activeService = servicesData.find((s) => s.id === activeTab);

  const toggleAccordion = (id) => {
    setExpandedAccordion(expandedAccordion === id ? null : id);
  };

  return (
    <div className="w-full">
      <PageHeader 
        title="Our Services" 
        subtitle="Full-phase architectural planning, tactile interior curation, and construction management"
        bgImage="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80"
      />

      {/* Services Section */}
      <section className="py-24 bg-charcoal">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          {/* Desktop Version: Premium Split Tab System */}
          <div className="hidden lg:grid grid-cols-12 gap-12 items-start">
            
            {/* Left Column: Vertical Tabs */}
            <div className="col-span-4 flex flex-col gap-3">
              <span className="text-gold text-xs uppercase tracking-[0.25em] font-light text-left mb-2 block">
                Menu of Capabilities
              </span>
              {servicesData.map((service) => {
                const IconComponent = iconMap[service.iconName];
                const isActive = service.id === activeTab;
                return (
                  <button
                    key={service.id}
                    onClick={() => setActiveTab(service.id)}
                    className={`flex items-center gap-4 px-6 py-5 text-left border cursor-pointer focus:outline-none transition-luxury ${
                      isActive 
                        ? "bg-gold text-charcoal border-gold font-medium" 
                        : "bg-charcoal-light text-concrete border-white/5 hover:border-gold/30 hover:text-white"
                    }`}
                  >
                    {IconComponent && <IconComponent size={20} className={isActive ? "text-charcoal" : "text-gold"} />}
                    <span className="text-xs uppercase tracking-widest leading-none">{service.title}</span>
                  </button>
                );
              })}
            </div>

            {/* Right Column: Dynamic Detail Panel */}
            <div className="col-span-8 bg-charcoal-light border border-white/5 p-12 min-h-[500px] text-left relative flex flex-col justify-between">
              
              {/* Decorative grid marker */}
              <div className="absolute top-0 right-0 w-24 h-24 border-r border-t border-gold/10 pointer-events-none" />

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4 }}
                  className="flex flex-col gap-6"
                >
                  <div className="flex items-center gap-4 border-b border-white/5 pb-6">
                    <div className="p-4 bg-charcoal border border-gold/20 text-gold">
                      {(() => {
                        const Icon = iconMap[activeService.iconName];
                        return Icon ? <Icon size={28} /> : null;
                      })()}
                    </div>
                    <div>
                      <span className="text-gold text-[10px] uppercase tracking-widest font-light">Service details</span>
                      <h3 className="font-serif text-3xl text-white font-light m-0 mt-1">{activeService.title}</h3>
                    </div>
                  </div>

                  <p className="text-concrete text-sm md:text-base font-light leading-relaxed">
                    {activeService.description}
                  </p>

                  <div>
                    <h4 className="text-xs uppercase tracking-widest text-gold font-light mb-4">Core Deliverables</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {activeService.details.map((detail, idx) => (
                        <div key={idx} className="flex items-center gap-3 py-1">
                          <CheckCircle className="text-gold shrink-0" size={14} />
                          <span className="text-concrete-light text-xs font-light">{detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="mt-12 pt-8 border-t border-white/5 flex justify-between items-center">
                <span className="text-concrete text-xxs uppercase tracking-widest font-light">
                  TRUSS ARCHITECTS • Certified Standards
                </span>
                <Link to="/contact" className="group text-gold hover:text-white text-xs uppercase tracking-widest font-medium flex items-center gap-2 transition-colors">
                  Appoint Us <ArrowRight size={16} className="transform group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

            </div>

          </div>

          {/* Mobile Version: Expanding Accordions */}
          <div className="lg:hidden flex flex-col gap-4">
            <span className="text-gold text-xs uppercase tracking-[0.25em] font-light text-left mb-2 block">
              Menu of Capabilities
            </span>
            {servicesData.map((service) => {
              const IconComponent = iconMap[service.iconName];
              const isExpanded = service.id === expandedAccordion;
              return (
                <div 
                  key={service.id} 
                  className="bg-charcoal-light border border-white/5 text-left flex flex-col transition-luxury overflow-hidden"
                >
                  {/* Header Button */}
                  <button
                    onClick={() => toggleAccordion(service.id)}
                    className="w-full flex items-center justify-between p-6 cursor-pointer focus:outline-none"
                  >
                    <div className="flex items-center gap-4">
                      {IconComponent && <IconComponent size={20} className="text-gold" />}
                      <span className="text-xs uppercase tracking-widest text-white font-medium">{service.title}</span>
                    </div>
                    {isExpanded ? <Minus size={16} className="text-gold" /> : <Plus size={16} className="text-gold" />}
                  </button>

                  {/* Body Content */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="px-6 pb-6 pt-2 border-t border-white/5 flex flex-col gap-6">
                          <p className="text-concrete text-xs leading-relaxed font-light mt-2">
                            {service.description}
                          </p>
                          <div>
                            <span className="text-gold text-[10px] uppercase tracking-widest font-light block mb-3">Core Deliverables</span>
                            <div className="flex flex-col gap-2">
                              {service.details.map((detail, idx) => (
                                <div key={idx} className="flex items-start gap-2.5">
                                  <CheckCircle className="text-gold shrink-0 mt-0.5" size={12} />
                                  <span className="text-concrete-light text-xs font-light">{detail}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                          <Link 
                            to="/contact" 
                            className="mt-2 w-full text-center py-3 bg-gold hover:bg-gold-dark text-charcoal font-medium uppercase tracking-widest text-xxs transition-luxury rounded-none"
                          >
                            Inquire about this capability
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Decorative full-width visual quote */}
      <section className="py-24 bg-charcoal-deep border-t border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_120%,rgba(197,168,128,0.06),rgba(0,0,0,0))]" />
        <div className="relative max-w-4xl mx-auto px-6 text-center z-10">
          <blockquote className="font-serif text-2xl md:text-4xl text-concrete-light font-light italic leading-relaxed">
            "Space, light, and order. Those are the things that men need just as much as they need bread or a place to sleep."
          </blockquote>
          <cite className="block not-italic text-xs text-gold uppercase tracking-[0.25em] font-light mt-6">
            — Le Corbusier
          </cite>
        </div>
      </section>
    </div>
  );
}
