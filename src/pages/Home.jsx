import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Star, Award, Compass, Eye, ShieldCheck } from "lucide-react";
import { projectsData } from "../data/projectsData";

// Counter component using intersection observer for a premium UX
function CounterItem({ end, duration = 1500, suffix = "" }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasStarted) return;
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setCount(end);
      }
    };
    window.requestAnimationFrame(step);
  }, [hasStarted, end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function Home() {
  const featuredProjects = projectsData.slice(0, 3);
  
  // Testimonials state
  const testimonials = [
    {
      quote: "Truss Architects completely transformed our vision into an architectural reality. The concrete details, light play, and custom features exceeded all luxury expectations.",
      author: "Vance Montgomery",
      role: "CEO, Vance Media Group",
      stars: 5
    },
    {
      quote: "Arthur and his design team are structural perfectionists. The parametric curtain wall of our Seattle corporate tower is now a local architectural landmark.",
      author: "Dr. Marcus Vance",
      role: "Director, Vertex Corp",
      stars: 5
    },
    {
      quote: "The beach villa is a masterclass in modern brutalism. Every sunset, the light cuts through the sandstone columns in a spectacular geometric display.",
      author: "Nasser Al-Khelaifi",
      role: "Founder, Nasser Holdings",
      stars: 5
    }
  ];
  
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
    }, 6000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <div className="w-full">
      {/* 1. HERO SECTION */}
      <section className="relative w-full h-screen bg-charcoal-deep flex items-center justify-center overflow-hidden">
        {/* Visual architecture render background */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-35 filter grayscale scale-105 animate-[pulse_10s_infinite]" 
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80')` }}
        />
        {/* Shadow overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/80 to-charcoal/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-transparent" />
        
        {/* Subtle grid lines for architectural vibe */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-6 md:px-12 w-full z-10 text-left pt-20">
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="text-gold text-xs md:text-sm uppercase tracking-[0.3em] font-light block mb-4">
              Premium Architecture & Construction
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-5xl md:text-8xl text-white font-light tracking-wide leading-tight"
          >
            Designing Spaces.<br />
            <span className="gold-gradient-text font-serif italic">Creating Experiences.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="text-concrete text-sm md:text-lg uppercase tracking-widest max-w-xl mt-6 font-light leading-relaxed"
          >
            We curate high-end structures combining raw concrete integrity, warm timber finishes, and bespoke luxury lighting.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row gap-4 mt-10"
          >
            <Link 
              to="/projects" 
              className="px-8 py-4 bg-gold hover:bg-gold-dark text-charcoal font-medium text-xs uppercase tracking-widest transition-luxury rounded-none text-center shadow-lg hover:shadow-gold/20"
            >
              Explore Portfolio
            </Link>
            <Link 
              to="/contact" 
              className="px-8 py-4 bg-transparent hover:bg-white/5 text-white border border-white/20 hover:border-gold hover:text-gold font-medium text-xs uppercase tracking-widest transition-luxury rounded-none text-center"
            >
              Book Consultation
            </Link>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-concrete/50">
          <span className="text-[10px] uppercase tracking-widest font-light">Scroll</span>
          <div className="w-[1px] h-10 bg-gold/30 relative overflow-hidden">
            <motion.div 
              animate={{ y: ["-100%", "100%"] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              className="absolute w-full h-1/2 bg-gold"
            />
          </div>
        </div>
      </section>

      {/* 2. INTRODUCTION SECTION */}
      <section className="py-24 bg-charcoal relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Text block */}
          <div className="lg:col-span-6 flex flex-col gap-6 text-left">
            <span className="text-gold text-xs uppercase tracking-[0.25em] font-light">
              About Truss Architects
            </span>
            <h3 className="font-serif text-3xl md:text-5xl text-white font-light tracking-wide m-0">
              Shaping the Future of Luxury Living
            </h3>
            <p className="text-concrete text-sm md:text-base font-light leading-relaxed">
              Founded in 2011, **TRUSS ARCHITECTS** stands at the intersection of raw material expression and geometric sophistication. We craft premium residential villas, commercial landmarks, and sensory-rich interior environments.
            </p>
            <p className="text-concrete/80 text-sm font-light leading-relaxed">
              Every detail is structural. From custom concrete curing formulas to parametric shade calculations and custom marble trims, our work is defined by precision, durability, and a dedication to luxury wellness.
            </p>
            <div className="flex mt-4">
              <Link to="/about" className="group text-gold text-xs uppercase tracking-widest font-medium flex items-center gap-2 hover:text-white transition-colors">
                Discover Our Philosophy 
                <ArrowRight size={16} className="transform group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Split Image block */}
          <div className="lg:col-span-6 relative h-[400px] md:h-[500px] flex items-center justify-center">
            {/* Outline box decoration */}
            <div className="absolute inset-4 border border-gold/10 -translate-x-4 translate-y-4 pointer-events-none" />
            <div 
              className="absolute inset-0 bg-cover bg-center shadow-2xl filter grayscale contrast-110" 
              style={{ backgroundImage: `url('https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80')` }}
            />
            {/* Architectural overlay card */}
            <div className="absolute bottom-6 right-6 p-6 bg-charcoal-light/95 border-l-2 border-gold max-w-[240px] text-left backdrop-blur-md shadow-2xl">
              <span className="text-white text-3xl font-serif font-light block leading-none mb-1">15+</span>
              <span className="text-concrete text-[10px] uppercase tracking-widest font-light">Years of structural excellence</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURED PROJECTS SECTION */}
      <section className="py-24 bg-charcoal-light border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16 text-left">
            <div>
              <span className="text-gold text-xs uppercase tracking-[0.25em] font-light block mb-3">
                Selected Works
              </span>
              <h3 className="font-serif text-3xl md:text-5xl text-white font-light tracking-wide m-0">
                Featured Commissions
              </h3>
            </div>
            <Link to="/projects" className="group text-gold text-xs uppercase tracking-widest font-medium flex items-center gap-2 hover:text-white transition-colors">
              View All Commissions
              <ArrowRight size={16} className="transform group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Project Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="group relative flex flex-col bg-charcoal overflow-hidden border border-white/5 hover:border-gold/30 transition-luxury"
              >
                {/* Image Wrap */}
                <div className="relative h-[300px] overflow-hidden">
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 ease-out group-hover:scale-110 filter grayscale group-hover:grayscale-0"
                    style={{ backgroundImage: `url(${project.image})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-transparent opacity-60" />
                  <span className="absolute top-4 left-4 bg-charcoal-deep/80 border border-white/10 px-3 py-1 text-[10px] text-gold uppercase tracking-widest">
                    {project.tag}
                  </span>
                </div>

                {/* Content */}
                <div className="p-6 text-left flex flex-col flex-grow">
                  <h4 className="font-serif text-xl text-white font-light tracking-wide mb-2">
                    {project.title}
                  </h4>
                  <p className="text-concrete text-xs font-light leading-relaxed mb-6 flex-grow">
                    {project.description}
                  </p>
                  <div className="flex justify-between items-center pt-4 border-t border-white/5">
                    <span className="text-[10px] text-concrete/70 uppercase tracking-widest font-light">
                      {project.specs.location}
                    </span>
                    <Link 
                      to={`/projects/${project.id}`} 
                      className="text-gold group-hover:text-white text-xs uppercase tracking-widest font-medium flex items-center gap-1 transition-colors"
                    >
                      Details
                      <ArrowRight size={12} className="transform group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SERVICES PREVIEW SECTION */}
      <section className="py-24 bg-charcoal relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-gold text-xs uppercase tracking-[0.25em] font-light block mb-3">
              Capabilities
            </span>
            <h3 className="font-serif text-3xl md:text-5xl text-white font-light tracking-wide m-0">
              Architectural Services
            </h3>
            <p className="text-concrete text-sm font-light mt-4 leading-relaxed">
              We provide full-phase consulting, development, and engineering review to deliver award-winning designs tailored to premium client aspirations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Service 1 */}
            <div className="p-8 bg-charcoal-light border border-white/5 hover:border-gold/30 transition-luxury text-left flex flex-col gap-4 group">
              <div className="w-12 h-12 flex items-center justify-center border border-gold/20 text-gold bg-charcoal group-hover:bg-gold group-hover:text-charcoal transition-luxury">
                <Compass size={22} />
              </div>
              <h4 className="font-serif text-xl text-white font-light tracking-wide mt-2">
                Architectural Design
              </h4>
              <p className="text-concrete text-xs font-light leading-relaxed">
                Developing custom structure layouts that unite complex geometries, contextual landscapes, and high-end natural materials.
              </p>
              <Link to="/services" className="text-gold hover:text-white text-xs uppercase tracking-widest font-medium flex items-center gap-1 mt-4 transition-colors">
                Learn More <ArrowRight size={12} />
              </Link>
            </div>

            {/* Service 2 */}
            <div className="p-8 bg-charcoal-light border border-white/5 hover:border-gold/30 transition-luxury text-left flex flex-col gap-4 group">
              <div className="w-12 h-12 flex items-center justify-center border border-gold/20 text-gold bg-charcoal group-hover:bg-gold group-hover:text-charcoal transition-luxury">
                <Star size={22} />
              </div>
              <h4 className="font-serif text-xl text-white font-light tracking-wide mt-2">
                Interior Curation
              </h4>
              <p className="text-concrete text-xs font-light leading-relaxed">
                Creating luxurious indoor environments focused on texture, warm wood veneers, custom marble casework, and smart ambient lighting.
              </p>
              <Link to="/services" className="text-gold hover:text-white text-xs uppercase tracking-widest font-medium flex items-center gap-1 mt-4 transition-colors">
                Learn More <ArrowRight size={12} />
              </Link>
            </div>

            {/* Service 3 */}
            <div className="p-8 bg-charcoal-light border border-white/5 hover:border-gold/30 transition-luxury text-left flex flex-col gap-4 group">
              <div className="w-12 h-12 flex items-center justify-center border border-gold/20 text-gold bg-charcoal group-hover:bg-gold group-hover:text-charcoal transition-luxury">
                <Eye size={22} />
              </div>
              <h4 className="font-serif text-xl text-white font-light tracking-wide mt-2">
                3D Rendering & VR
              </h4>
              <p className="text-concrete text-xs font-light leading-relaxed">
                Utilizing state-of-the-art computational visualization to render structures and walkthrough experiences before break-ground.
              </p>
              <Link to="/services" className="text-gold hover:text-white text-xs uppercase tracking-widest font-medium flex items-center gap-1 mt-4 transition-colors">
                Learn More <ArrowRight size={12} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE US */}
      <section className="py-24 bg-charcoal-light relative overflow-hidden border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="text-left flex flex-col gap-6">
            <span className="text-gold text-xs uppercase tracking-[0.25em] font-light">
              Why Choose Truss
            </span>
            <h3 className="font-serif text-3xl md:text-5xl text-white font-light tracking-wide m-0">
              A Guarantee of Structural Precision
            </h3>
            <p className="text-concrete text-sm font-light leading-relaxed">
              We do not believe in mass layouts. We treat architecture as high-end bespoke art. Our team delivers standard-setting construction oversight to guard your investment.
            </p>

            <div className="flex flex-col gap-4 mt-4">
              <div className="flex items-start gap-4">
                <CheckCircle2 className="text-gold shrink-0 mt-1" size={18} />
                <div>
                  <h5 className="text-white text-sm uppercase tracking-wider font-medium">Bespoke Design Customization</h5>
                  <p className="text-concrete text-xs font-light mt-1">Every element is developed specifically for your site's solar orientation and topography.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <CheckCircle2 className="text-gold shrink-0 mt-1" size={18} />
                <div>
                  <h5 className="text-white text-sm uppercase tracking-wider font-medium">LEED & Sustainable Materials</h5>
                  <p className="text-concrete text-xs font-light mt-1">We utilize geothermal cooling, local sandstones, and carbon-absorbing concrete formulas.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <CheckCircle2 className="text-gold shrink-0 mt-1" size={18} />
                <div>
                  <h5 className="text-white text-sm uppercase tracking-wider font-medium">Full Construction Oversight</h5>
                  <p className="text-concrete text-xs font-light mt-1">Our project managers coordinate weekly logs and strict material stress checks.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Visual card grid representing our principles */}
          <div className="grid grid-cols-2 gap-4 relative">
            <div className="absolute inset-0 bg-gold/5 filter blur-3xl opacity-30 pointer-events-none" />
            <div className="p-8 bg-charcoal border border-white/5 flex flex-col gap-3 text-left">
              <Award className="text-gold" size={24} />
              <h6 className="text-white text-sm uppercase tracking-wider font-medium mt-2">Award-Winning</h6>
              <p className="text-concrete text-xxs font-light leading-relaxed">Recognized by the National Architecture Guild.</p>
            </div>
            <div className="p-8 bg-charcoal border border-white/5 flex flex-col gap-3 text-left translate-y-6">
              <Compass className="text-gold" size={24} />
              <h6 className="text-white text-sm uppercase tracking-wider font-medium mt-2">Structural Integrity</h6>
              <p className="text-concrete text-xxs font-light leading-relaxed">Engineered to withstand coastal forces and seismic zones.</p>
            </div>
            <div className="p-8 bg-charcoal border border-white/5 flex flex-col gap-3 text-left -translate-y-6">
              <ShieldCheck className="text-gold" size={24} />
              <h6 className="text-white text-sm uppercase tracking-wider font-medium mt-2">Certified Precision</h6>
              <p className="text-concrete text-xxs font-light leading-relaxed">Rigorous checks from soil testing to finish trim fitting.</p>
            </div>
            <div className="p-8 bg-charcoal border border-white/5 flex flex-col gap-3 text-left">
              <Eye className="text-gold" size={24} />
              <h6 className="text-white text-sm uppercase tracking-wider font-medium mt-2">Visual Clarity</h6>
              <p className="text-concrete text-xxs font-light leading-relaxed">Immersive renders keep you aligned before construction.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. STATISTICS COUNTER SECTION */}
      <section className="py-16 bg-charcoal-deep relative border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="flex flex-col items-center text-center">
              <span className="font-serif text-4xl md:text-6xl text-gold font-light tracking-wide">
                <CounterItem end={15} suffix="+" />
              </span>
              <span className="text-[10px] uppercase tracking-widest text-concrete font-light mt-3">Years of Experience</span>
            </div>
            <div className="flex flex-col items-center text-center">
              <span className="font-serif text-4xl md:text-6xl text-gold font-light tracking-wide">
                <CounterItem end={120} suffix="+" />
              </span>
              <span className="text-[10px] uppercase tracking-widest text-concrete font-light mt-3">Completed Commissions</span>
            </div>
            <div className="flex flex-col items-center text-center">
              <span className="font-serif text-4xl md:text-6xl text-gold font-light tracking-wide">
                <CounterItem end={18} suffix="" />
              </span>
              <span className="text-[10px] uppercase tracking-widest text-concrete font-light mt-3">Design Awards</span>
            </div>
            <div className="flex flex-col items-center text-center">
              <span className="font-serif text-4xl md:text-6xl text-gold font-light tracking-wide">
                <CounterItem end={14} suffix="" />
              </span>
              <span className="text-[10px] uppercase tracking-widest text-concrete font-light mt-3">Expert Designers</span>
            </div>
          </div>
        </div>
      </section>

      {/* 7. CLIENT TESTIMONIALS */}
      <section className="py-24 bg-charcoal relative">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <span className="text-gold text-xs uppercase tracking-[0.25em] font-light block mb-4">
            Testimonials
          </span>
          <h3 className="font-serif text-3xl md:text-5xl text-white font-light tracking-wide m-0 mb-12">
            Trusted by Leaders
          </h3>

          <div className="min-h-[220px] relative flex flex-col items-center justify-center">
            {testimonials.map((t, idx) => (
              <motion.div
                key={t.author}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ 
                  opacity: activeTestimonial === idx ? 1 : 0,
                  scale: activeTestimonial === idx ? 1 : 0.95,
                  zIndex: activeTestimonial === idx ? 10 : 0
                }}
                transition={{ duration: 0.8 }}
                className={`absolute w-full px-4 md:px-12 flex flex-col items-center gap-6 ${
                  activeTestimonial === idx ? "relative pointer-events-auto" : "pointer-events-none"
                }`}
              >
                <div className="flex gap-1 justify-center">
                  {[...Array(t.stars)].map((_, i) => (
                    <Star key={i} size={16} className="fill-gold text-gold" />
                  ))}
                </div>
                <blockquote className="font-serif text-lg md:text-2xl text-concrete-light italic font-light leading-relaxed max-w-3xl">
                  "{t.quote}"
                </blockquote>
                <div className="flex flex-col items-center">
                  <cite className="not-italic text-sm text-white font-medium tracking-wider uppercase">
                    {t.author}
                  </cite>
                  <span className="text-xs text-gold uppercase tracking-widest mt-1 font-light">
                    {t.role}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-3 mt-12">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveTestimonial(idx)}
                className={`w-2 h-2 rounded-full transition-luxury cursor-pointer focus:outline-none ${
                  activeTestimonial === idx ? "bg-gold scale-125" : "bg-concrete/40"
                }`}
                aria-label={`Go to testimonial ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 8. CONTACT CTA */}
      <section className="py-24 bg-charcoal-deep border-t border-white/5 relative overflow-hidden">
        {/* Abstract structural draft lines in background */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(197,168,128,0.06),rgba(0,0,0,0))]" />
        
        <div className="relative max-w-4xl mx-auto px-6 text-center z-10 flex flex-col items-center gap-6">
          <span className="text-gold text-xs uppercase tracking-[0.25em] font-light">
            Start Your Commission
          </span>
          <h3 className="font-serif text-3xl md:text-6xl text-white font-light tracking-wide m-0 leading-tight">
            Ready to design your luxury space?
          </h3>
          <p className="text-concrete text-sm max-w-xl font-light leading-relaxed">
            Connect with our lead architects to discuss blueprints, material curation, and site planning for your next building commission.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-4">
            <Link 
              to="/contact" 
              className="px-8 py-4 bg-gold hover:bg-gold-dark text-charcoal font-medium text-xs uppercase tracking-widest transition-luxury rounded-none text-center shadow-lg hover:shadow-gold/20"
            >
              Book an Appointment
            </Link>
            <a 
              href="mailto:info@trussarchitects.com" 
              className="px-8 py-4 bg-transparent hover:bg-white/5 text-white border border-white/20 hover:border-gold hover:text-gold font-medium text-xs uppercase tracking-widest transition-luxury rounded-none text-center"
            >
              Email Blueprint Inquiries
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
