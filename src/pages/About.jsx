import { motion } from "framer-motion";
import PageHeader from "../components/PageHeader";
import { teamData } from "../data/teamData";
import { Award, Compass, Eye, ShieldCheck, Mail, Linkedin, Instagram } from "lucide-react";

export default function About() {
  const coreValues = [
    {
      icon: <Award className="text-gold" size={24} />,
      title: "Exquisite Precision",
      description: "From the initial grid blueprints to the custom sandstone finishes, our tolerances are measured in millimeters."
    },
    {
      icon: <Compass className="text-gold" size={24} />,
      title: "Eco-Conscious Integration",
      description: "We utilize local stone quarries, geothermal cooling loops, and high-efficiency glazing systems to minimize environmental impact."
    },
    {
      icon: <Eye className="text-gold" size={24} />,
      title: "Visually Immersive",
      description: "We provide high-fidelity 3D modeling and immersive VR walk-throughs to align perfectly with client expectations."
    },
    {
      icon: <ShieldCheck className="text-gold" size={24} />,
      title: "Oversight Integrity",
      description: "Our licensed construction managers vet suppliers and conduct weekly site inspections, ensuring blueprints are matched precisely."
    }
  ];

  const philosophySteps = [
    {
      number: "01",
      title: "Contextual Investigation",
      text: "We study local wind lines, solar path coordinates, regional materials, and the site's natural topography before drawing a single line."
    },
    {
      number: "02",
      title: "Geometric Definition",
      text: "We draft minimalist facades and open structural schemes using raw steel structures, brutalist concrete columns, and large glass layouts."
    },
    {
      number: "03",
      title: "Material Selection & Curation",
      text: "We source custom stone blocks, premium timbers, and metals. Every material is vetted for touch, acoustic damping, and longevity."
    },
    {
      number: "04",
      title: "Constructive Execution",
      text: "We collaborate with specialized concrete pours and master stonemasons to build spaces that stand as multi-generational monuments."
    }
  ];

  return (
    <div className="w-full">
      <PageHeader 
        title="Our Studio" 
        subtitle="The Philosophy, Story, and Creative Minds behind Truss Architects"
        bgImage="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80"
      />

      {/* Story Section */}
      <section className="py-24 bg-charcoal">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="text-left flex flex-col gap-6">
            <span className="text-gold text-xs uppercase tracking-[0.25em] font-light">The Narrative</span>
            <h2 className="font-serif text-3xl md:text-5xl text-white font-light tracking-wide m-0">
              Fourteen Years of Architectural Sculpture
            </h2>
            <p className="text-concrete text-sm md:text-base font-light leading-relaxed">
              Established in 2012 in New York City, **TRUSS ARCHITECTS** was formed with a singular mission: to strip away architectural excess and return to structural honesty. Inspired by mid-century modern grids and Brutalist concrete formwork, our portfolio has grown to include cliff-edge coastal estates, high-rise corporate facades, and award-winning cultural pavilions.
            </p>
            <p className="text-concrete/80 text-sm font-light leading-relaxed">
              We operate as a fully integrated practice. Our team of senior architects, interior curators, and construction engineers collaborate under one roof. This guarantees that our geometric visions are never compromised during the physical construction phase.
            </p>
          </div>
          
          <div className="relative h-[350px] md:h-[450px] overflow-hidden">
            <div className="absolute inset-4 border border-gold/10 -translate-x-4 translate-y-4 pointer-events-none z-10" />
            <img 
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80" 
              alt="Architect sketching blueprint lines"
              className="w-full h-full object-cover filter grayscale contrast-115 shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Vision & Mission cards */}
      <section className="py-20 bg-charcoal-light border-y border-white/5 relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-12 text-left">
          <div className="p-8 bg-charcoal border border-white/5 border-t-2 border-t-gold flex flex-col gap-4">
            <span className="text-gold text-[10px] uppercase tracking-widest font-light">Core Mission</span>
            <h3 className="font-serif text-2xl md:text-3xl text-white font-light m-0"> Bending Light & Matter</h3>
            <p className="text-concrete text-xs leading-relaxed font-light">
              Our mission is to craft structures that elevate human wellness and context. We design not merely to provide shelter, but to shape the path of sunlight, organize human circulation, and provide spaces that inspire creative reflection and deep rest.
            </p>
          </div>
          <div className="p-8 bg-charcoal border border-white/5 border-t-2 border-t-gold flex flex-col gap-4">
            <span className="text-gold text-[10px] uppercase tracking-widest font-light">Creative Vision</span>
            <h3 className="font-serif text-2xl md:text-3xl text-white font-light m-0">Multi-Generational Landmarks</h3>
            <p className="text-concrete text-xs leading-relaxed font-light">
              We envision a future where modern luxury resides in material honesty. We reject disposable aesthetics, choosing instead to create high-density concrete facades, raw steel frames, and natural timbers that age gracefully and become landmarks for future generations.
            </p>
          </div>
        </div>
      </section>

      {/* Philosophy timeline section */}
      <section className="py-24 bg-charcoal">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-gold text-xs uppercase tracking-[0.25em] font-light block mb-3">Our Process</span>
            <h2 className="font-serif text-3xl md:text-5xl text-white font-light tracking-wide m-0">The Design Philosophy</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {philosophySteps.map((step, idx) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="flex flex-col text-left p-6 bg-charcoal-light border border-white/5 hover:border-gold/30 transition-luxury relative group"
              >
                <span className="text-stroke-gold text-5xl font-serif font-light leading-none mb-4 block group-hover:text-gold transition-colors">
                  {step.number}
                </span>
                <h4 className="font-serif text-lg text-white font-medium mb-3">
                  {step.title}
                </h4>
                <p className="text-concrete text-xs font-light leading-relaxed">
                  {step.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team grid section */}
      <section className="py-24 bg-charcoal-light border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-left mb-16">
            <span className="text-gold text-xs uppercase tracking-[0.25em] font-light block mb-3">Creative Leadership</span>
            <h2 className="font-serif text-3xl md:text-5xl text-white font-light tracking-wide m-0">The Architects & Curators</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamData.map((member, idx) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="group flex flex-col bg-charcoal border border-white/5 hover:border-gold/30 transition-luxury overflow-hidden"
              >
                {/* Photo container */}
                <div className="relative h-[300px] overflow-hidden bg-charcoal-deep">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  {/* Hover social buttons overlay */}
                  <div className="absolute inset-0 bg-charcoal-deep/80 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <a href="#" className="p-3 bg-charcoal border border-white/10 hover:border-gold hover:text-gold text-white transition-colors" aria-label="Email">
                      <Mail size={16} />
                    </a>
                    {member.socials.linkedin && (
                      <a href={member.socials.linkedin} className="p-3 bg-charcoal border border-white/10 hover:border-gold hover:text-gold text-white transition-colors" aria-label="LinkedIn">
                        <Linkedin size={16} />
                      </a>
                    )}
                    {member.socials.instagram && (
                      <a href={member.socials.instagram} className="p-3 bg-charcoal border border-white/10 hover:border-gold hover:text-gold text-white transition-colors" aria-label="Instagram">
                        <Instagram size={16} />
                      </a>
                    )}
                  </div>
                </div>

                {/* Profile info */}
                <div className="p-6 text-left flex flex-col flex-grow">
                  <h4 className="font-serif text-lg text-white font-light tracking-wide leading-tight mb-1">
                    {member.name}
                  </h4>
                  <span className="text-[10px] text-gold uppercase tracking-widest font-light mb-4 block">
                    {member.role}
                  </span>
                  <p className="text-concrete text-xxs font-light leading-relaxed flex-grow">
                    {member.bio}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values grid */}
      <section className="py-24 bg-charcoal border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-gold text-xs uppercase tracking-[0.25em] font-light block mb-3">Our Core Values</span>
            <h2 className="font-serif text-3xl md:text-5xl text-white font-light tracking-wide m-0 font-light">Why Clients Appoint Us</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
            {coreValues.map((value) => (
              <div key={value.title} className="p-8 bg-charcoal-light border border-white/5 flex gap-6 items-start">
                <div className="p-3 border border-gold/20 bg-charcoal text-gold shrink-0">
                  {value.icon}
                </div>
                <div>
                  <h4 className="font-serif text-xl text-white font-medium mb-2">{value.title}</h4>
                  <p className="text-concrete text-xs leading-relaxed font-light">{value.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
