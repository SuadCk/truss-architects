import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import PageHeader from "../components/PageHeader";
import Lightbox from "../components/Lightbox";
import { projectsData } from "../data/projectsData";
import { Search, ArrowRight, Eye, Grid } from "lucide-react";

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  
  // Lightbox state
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const categories = ["All", "Residential Projects", "Commercial Projects", "Interior Projects", "Villa Designs"];

  // Filter projects by category and search query
  const filteredProjects = useMemo(() => {
    return projectsData.filter((project) => {
      const matchesCategory = selectedCategory === "All" || project.category === selectedCategory;
      const matchesSearch = 
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.specs.location.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  // Open Lightbox for a specific project index
  const openLightbox = (projectImg) => {
    // Collect all project primary images for the lightbox list
    const imagesList = filteredProjects.map((p) => p.image);
    const index = imagesList.indexOf(projectImg);
    if (index !== -1) {
      setLightboxIndex(index);
      setLightboxOpen(true);
    }
  };

  const allImagesList = useMemo(() => filteredProjects.map((p) => p.image), [filteredProjects]);

  return (
    <div className="w-full">
      <PageHeader 
        title="Commissions" 
        subtitle="Explore our portfolio of premium villas, commercial landmarks, and custom interior environments"
        bgImage="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80"
      />

      <section className="py-16 bg-charcoal">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          {/* Controls Bar: Filters and Search */}
          <div className="flex flex-col lg:flex-row gap-6 justify-between items-stretch lg:items-center border-b border-white/5 pb-8 mb-12">
            {/* Category tabs */}
            <div className="flex gap-2 overflow-x-auto pb-4 lg:pb-0 hide-scrollbar scroll-smooth">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 text-xs uppercase tracking-widest transition-luxury rounded-none cursor-pointer whitespace-nowrap focus:outline-none ${
                    selectedCategory === cat 
                      ? "bg-gold text-charcoal font-medium" 
                      : "bg-charcoal-light text-concrete border border-white/5 hover:border-gold/30 hover:text-white"
                  }`}
                >
                  {cat === "All" ? "All Works" : cat.replace(" Projects", "").replace(" Designs", "")}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative flex items-center bg-charcoal-light border border-white/5 focus-within:border-gold/50 transition-colors w-full lg:w-80">
              <Search className="absolute left-3 text-concrete/50" size={16} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search location, project..."
                className="w-full bg-transparent pl-10 pr-4 py-3 text-xs text-white placeholder-concrete/40 focus:outline-none rounded-none"
              />
            </div>
          </div>

          {/* Portfolio Grid Layout */}
          <motion.div 
            layout 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 min-h-[300px]"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="group bg-charcoal-light border border-white/5 hover:border-gold/30 transition-luxury flex flex-col justify-between"
                >
                  {/* Photo Container */}
                  <div className="relative h-[300px] overflow-hidden bg-charcoal-deep">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal-deep/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                    {/* Floating Zoom Action */}
                    <button
                      onClick={() => openLightbox(project.image)}
                      className="absolute top-4 right-4 p-3 bg-charcoal-deep/80 hover:bg-gold text-white hover:text-charcoal border border-white/10 hover:border-gold rounded-none opacity-0 group-hover:opacity-100 transition-luxury cursor-pointer"
                      aria-label="Zoom image details"
                    >
                      <Eye size={16} />
                    </button>
                    
                    <span className="absolute bottom-4 left-4 bg-charcoal-deep/85 border border-white/10 px-3 py-1 text-[10px] text-gold uppercase tracking-widest font-light">
                      {project.tag}
                    </span>
                  </div>

                  {/* Info details */}
                  <div className="p-6 text-left flex flex-col flex-grow">
                    <h3 className="font-serif text-2xl text-white font-light tracking-wide mb-2">
                      {project.title}
                    </h3>
                    <p className="text-concrete text-xs leading-relaxed font-light mb-6 flex-grow">
                      {project.description}
                    </p>
                    <div className="flex justify-between items-center pt-4 border-t border-white/5 mt-auto">
                      <span className="text-[10px] text-concrete/70 uppercase tracking-widest font-light">
                        {project.specs.location}
                      </span>
                      <Link 
                        to={`/projects/${project.id}`} 
                        className="text-gold group-hover:text-white text-xs uppercase tracking-widest font-medium flex items-center gap-1 transition-colors"
                      >
                        Blueprint Specifications
                        <ArrowRight size={14} className="transform group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Empty State */}
          {filteredProjects.length === 0 && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20 border border-white/5 border-dashed"
            >
              <Grid className="mx-auto text-concrete/30 mb-4" size={40} />
              <h3 className="text-lg text-white font-serif font-light uppercase tracking-widest">No commissions found</h3>
              <p className="text-concrete text-xs font-light mt-2">Try adjusting your filters or search keywords.</p>
            </motion.div>
          )}

        </div>
      </section>

      {/* Lightbox Component */}
      <Lightbox
        images={allImagesList}
        currentIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        setCurrentIndex={setLightboxIndex}
      />
    </div>
  );
}
