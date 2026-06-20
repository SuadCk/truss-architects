import { useState, useMemo } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { projectsData } from "../data/projectsData";
import Lightbox from "../components/Lightbox";
import { ArrowLeft, ArrowRight, Calendar, Compass, Layers, MapPin, UserCheck, Focus } from "lucide-react";

export default function ProjectDetail() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  
  // Lightbox state
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  // Retrieve project detail
  const project = useMemo(() => {
    return projectsData.find((p) => p.id === projectId);
  }, [projectId]);

  // Next Project logic for seamless looping
  const nextProject = useMemo(() => {
    if (!project) return null;
    const currentIndex = projectsData.findIndex((p) => p.id === project.id);
    const nextIndex = currentIndex === projectsData.length - 1 ? 0 : currentIndex + 1;
    return projectsData[nextIndex];
  }, [project]);

  if (!project) {
    return (
      <div className="w-full h-screen bg-charcoal flex flex-col items-center justify-center text-center p-6">
        <h2 className="font-serif text-3xl text-white uppercase tracking-widest">Project Not Found</h2>
        <p className="text-concrete text-sm mt-2 max-w-md">The project blueprint you are looking for does not exist in our systems.</p>
        <Link to="/projects" className="mt-8 px-6 py-3 bg-gold text-charcoal uppercase tracking-widest text-xs font-medium hover:bg-gold-dark transition-luxury rounded-none">
          Back to Commissions
        </Link>
      </div>
    );
  }

  const openLightbox = (idx) => {
    setLightboxIndex(idx);
    setLightboxOpen(true);
  };

  return (
    <div className="w-full bg-charcoal">
      {/* Dynamic Project Hero Header */}
      <section className="relative w-full h-[60vh] md:h-[75vh] bg-charcoal-deep flex items-end overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center filter grayscale contrast-110 brightness-75 scale-105"
          style={{ backgroundImage: `url(${project.image})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/50 to-transparent" />
        
        {/* Outline layout */}
        <div className="relative max-w-7xl mx-auto px-6 md:px-12 w-full pb-12 z-10 text-left">
          <Link 
            to="/projects" 
            className="inline-flex items-center gap-2 text-gold hover:text-white text-xs uppercase tracking-widest font-light mb-6 transition-colors group"
          >
            <ArrowLeft size={16} className="transform group-hover:-translate-x-1 transition-transform" />
            Back to Commissions
          </Link>
          <span className="text-gold text-xs uppercase tracking-[0.25em] font-light block mb-2">{project.tag}</span>
          <h1 className="font-serif text-4xl md:text-7xl text-white font-light tracking-wide m-0 leading-tight">
            {project.title}
          </h1>
        </div>
      </section>

      {/* Specification Sheet and Details */}
      <section className="py-20 bg-charcoal">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16 text-left">
          
          {/* Main text column */}
          <div className="lg:col-span-8 flex flex-col gap-8">
            <div>
              <h2 className="text-xs uppercase tracking-[0.2em] text-gold mb-4 font-light">Architectural Concept</h2>
              <p className="text-white text-lg font-light leading-relaxed font-serif italic">
                "{project.description}"
              </p>
            </div>
            
            <div className="h-[1px] bg-white/5" />

            <div className="flex flex-col gap-6">
              <h3 className="font-serif text-2xl text-white font-light">Design Brief & Materials</h3>
              <p className="text-concrete text-sm md:text-base font-light leading-relaxed">
                {project.longDescription}
              </p>
            </div>

            {/* Highlights Grid */}
            <div className="mt-4">
              <h4 className="text-xs uppercase tracking-[0.25em] text-gold mb-6 font-light">Key Innovations</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {project.highlights.map((highlight, idx) => (
                  <div key={idx} className="p-4 bg-charcoal-light border border-white/5 flex items-center gap-3">
                    <Focus className="text-gold shrink-0" size={16} />
                    <span className="text-concrete-light text-xs uppercase tracking-widest font-light">{highlight}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Side Specifications Panel */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 h-fit bg-charcoal-light border border-white/5 p-8 shadow-2xl">
            <h3 className="font-serif text-xl text-white font-light border-b border-white/5 pb-4 mb-6">Specification Sheet</h3>
            
            <ul className="flex flex-col gap-6 text-xs uppercase tracking-widest font-light text-concrete">
              <li className="flex items-center gap-4 justify-between border-b border-white/5 pb-3">
                <span className="flex items-center gap-2"><MapPin size={16} className="text-gold" /> Location</span>
                <span className="text-white text-right font-medium">{project.specs.location}</span>
              </li>
              <li className="flex items-center gap-4 justify-between border-b border-white/5 pb-3">
                <span className="flex items-center gap-2"><Layers size={16} className="text-gold" /> Area</span>
                <span className="text-white text-right font-medium">{project.specs.area}</span>
              </li>
              <li className="flex items-center gap-4 justify-between border-b border-white/5 pb-3">
                <span className="flex items-center gap-2"><Calendar size={16} className="text-gold" /> Completed</span>
                <span className="text-white text-right font-medium">{project.specs.year}</span>
              </li>
              <li className="flex items-center gap-4 justify-between pb-1">
                <span className="flex items-center gap-2"><UserCheck size={16} className="text-gold" /> Client</span>
                <span className="text-white text-right font-medium">{project.specs.client}</span>
              </li>
            </ul>

            <Link 
              to="/contact" 
              className="mt-8 w-full block text-center px-6 py-4 bg-gold hover:bg-gold-dark text-charcoal font-medium uppercase tracking-widest transition-luxury rounded-none"
            >
              Inquire About Space
            </Link>
          </div>

        </div>
      </section>

      {/* Grid gallery with Lightbox trigger */}
      <section className="py-20 bg-charcoal-light border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-left mb-12">
            <span className="text-gold text-xs uppercase tracking-[0.25em] font-light block mb-3">Blueprints</span>
            <h3 className="font-serif text-2xl md:text-4xl text-white font-light tracking-wide m-0">Project Gallery</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {project.gallery.map((imgUrl, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.4 }}
                onClick={() => openLightbox(idx)}
                className="relative h-[250px] md:h-[300px] overflow-hidden bg-charcoal cursor-zoom-in border border-white/5 hover:border-gold/30 transition-colors"
              >
                <img 
                  src={imgUrl} 
                  alt={`${project.title} detail view ${idx + 1}`}
                  className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-charcoal-deep/30 opacity-100 hover:opacity-0 transition-opacity" />
                <div className="absolute bottom-4 right-4 p-2 bg-charcoal-deep/80 text-white rounded-none border border-white/10 opacity-0 hover:opacity-100 transition-opacity">
                  <Focus size={14} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Seamless looping footer navigation: Next Commission */}
      {nextProject && (
        <section 
          onClick={() => navigate(`/projects/${nextProject.id}`)}
          className="relative w-full py-28 bg-charcoal-deep border-b border-white/5 flex items-center justify-center overflow-hidden cursor-pointer group"
        >
          {/* Faded image of next project in background */}
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-10 filter grayscale group-hover:scale-105 group-hover:opacity-20 transition-all duration-[1.5s] ease-out" 
            style={{ backgroundImage: `url(${nextProject.image})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-transparent" />
          
          <div className="relative z-10 flex flex-col items-center gap-4 text-center max-w-2xl px-6">
            <span className="text-gold text-xs uppercase tracking-[0.3em] font-light flex items-center gap-2">
              Next Commission <ArrowRight size={14} className="transform group-hover:translate-x-1 transition-transform" />
            </span>
            <h2 className="font-serif text-3xl md:text-5xl text-white font-light tracking-wide m-0 group-hover:text-gold transition-colors">
              {nextProject.title}
            </h2>
            <span className="text-concrete text-[10px] uppercase tracking-widest mt-2 block font-light">
              {nextProject.specs.location} • {nextProject.specs.area}
            </span>
          </div>
        </section>
      )}

      {/* Lightbox slider */}
      <Lightbox
        images={project.gallery}
        currentIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        setCurrentIndex={setLightboxIndex}
      />
    </div>
  );
}
