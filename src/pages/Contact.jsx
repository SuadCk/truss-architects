import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PageHeader from "../components/PageHeader";
import { Mail, Phone, MapPin, Send, CheckCircle2, MessageCircle, AlertCircle } from "lucide-react";

export default function Contact() {
  // Form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "Villa Designs",
    budget: "$250,000 - $500,000",
    message: ""
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const projectTypes = [
    "Villa Designs",
    "Residential Projects",
    "Commercial Projects",
    "Interior Projects",
    "Renovation & Remodeling",
    "Other Consultancy"
  ];

  const budgetRanges = [
    "Under $250,000",
    "$250,000 - $500,000",
    "$500,000 - $1,000,000",
    "$1,000,000 - $5,000,000",
    "$5,000,000+"
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required.";
    
    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        newErrors.email = "Please enter a valid email address.";
      }
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required.";
    } else if (formData.message.trim().length < 15) {
      newErrors.message = "Message must be at least 15 characters.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simulate luxury API response time
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        projectType: "Villa Designs",
        budget: "$250,000 - $500,000",
        message: ""
      });
    }, 2000);
  };

  return (
    <div className="w-full">
      <PageHeader 
        title="Contact Us" 
        subtitle="Appoint us to design and engineer your architectural vision"
        bgImage="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
      />

      {/* Main Form and Info Columns */}
      <section className="py-24 bg-charcoal">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Office Details */}
          <div className="lg:col-span-5 text-left flex flex-col gap-8">
            <div>
              <span className="text-gold text-xs uppercase tracking-[0.25em] font-light block mb-3">Get in Touch</span>
              <h2 className="font-serif text-3xl md:text-5xl text-white font-light tracking-wide m-0">
                Blueprint & Design Inquiries
              </h2>
              <p className="text-concrete text-sm font-light mt-4 leading-relaxed">
                Connect with our Manhattan headquarters. We are available for local walkthrough site studies, material consultations, and international blueprints.
              </p>
            </div>

            <div className="flex flex-col gap-6 mt-4">
              {/* Address */}
              <div className="flex items-start gap-4 p-5 bg-charcoal-light border border-white/5">
                <MapPin size={22} className="text-gold shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-white text-xs uppercase tracking-widest font-medium mb-1">Office Headquarters</h4>
                  <p className="text-concrete text-xs leading-relaxed font-light">
                    404 Concrete Avenue, Suite 100<br />
                    Manhattan, NY 10001
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4 p-5 bg-charcoal-light border border-white/5">
                <Phone size={22} className="text-gold shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-white text-xs uppercase tracking-widest font-medium mb-1">Phone inquiries</h4>
                  <p className="text-concrete text-xs font-light tracking-widest">+1 (555) 0199</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4 p-5 bg-charcoal-light border border-white/5">
                <Mail size={22} className="text-gold shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-white text-xs uppercase tracking-widest font-medium mb-1">Email communications</h4>
                  <p className="text-concrete text-xs font-light tracking-wider">inquiry@trussarchitects.com</p>
                </div>
              </div>
            </div>

            {/* Quick WhatsApp Redirect */}
            <div className="p-6 border border-gold/20 bg-gold/5 text-left flex flex-col gap-3">
              <span className="text-gold text-[10px] uppercase tracking-widest font-light flex items-center gap-2">
                <MessageCircle size={14} /> Instant Messenger
              </span>
              <p className="text-concrete text-xxs font-light leading-relaxed">
                Need a rapid response regarding architectural pricing? Start a chat directly with a design architect.
              </p>
              <a 
                href="https://wa.me/15550199" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-fit text-xs text-white hover:text-gold uppercase tracking-widest font-medium transition-colors flex items-center gap-1.5 mt-1"
              >
                Launch Chat <Send size={12} />
              </a>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7 bg-charcoal-light border border-white/5 p-8 md:p-12 shadow-2xl relative">
            <h3 className="font-serif text-2xl text-white font-light text-left mb-8 border-b border-white/5 pb-4">
              Project Registration Sheet
            </h3>

            {submitSuccess ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-12 flex flex-col items-center justify-center text-center gap-4"
              >
                <div className="p-4 bg-gold/10 border border-gold text-gold rounded-full mb-2">
                  <CheckCircle2 size={40} />
                </div>
                <h4 className="font-serif text-2xl text-white font-light">Submission Logged</h4>
                <p className="text-concrete text-xs max-w-sm font-light leading-relaxed">
                  Thank you for appointing TRUSS ARCHITECTS. A senior client manager will review your budget and project requirements, responding within 24 hours.
                </p>
                <button 
                  onClick={() => setSubmitSuccess(false)}
                  className="mt-6 px-6 py-2 border border-white/10 hover:border-gold text-concrete hover:text-gold text-xxs uppercase tracking-widest font-medium transition-luxury rounded-none"
                >
                  Register Another Project
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6 text-left">
                {/* Grid Inputs Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="text-[10px] uppercase tracking-widest text-concrete font-light">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g., Alexander Vance"
                      className={`w-full bg-charcoal border px-4 py-3 text-xs text-white placeholder-concrete/30 focus:outline-none transition-colors rounded-none ${
                        errors.name ? "border-red-400" : "border-white/5 focus:border-gold"
                      }`}
                    />
                    {errors.name && (
                      <span className="text-[10px] text-red-400 font-light flex items-center gap-1">
                        <AlertCircle size={10} /> {errors.name}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="email" className="text-[10px] uppercase tracking-widest text-concrete font-light">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g., alex@domain.com"
                      className={`w-full bg-charcoal border px-4 py-3 text-xs text-white placeholder-concrete/30 focus:outline-none transition-colors rounded-none ${
                        errors.email ? "border-red-400" : "border-white/5 focus:border-gold"
                      }`}
                    />
                    {errors.email && (
                      <span className="text-[10px] text-red-400 font-light flex items-center gap-1">
                        <AlertCircle size={10} /> {errors.email}
                      </span>
                    )}
                  </div>
                </div>

                {/* Grid Inputs Phone & Project Type */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="phone" className="text-[10px] uppercase tracking-widest text-concrete font-light">
                      Phone Number (Optional)
                    </label>
                    <input
                      type="text"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g., +1 (555) 1234"
                      className="w-full bg-charcoal border border-white/5 focus:border-gold px-4 py-3 text-xs text-white placeholder-concrete/30 focus:outline-none transition-colors rounded-none"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="projectType" className="text-[10px] uppercase tracking-widest text-concrete font-light">
                      Commission Scope
                    </label>
                    <select
                      id="projectType"
                      name="projectType"
                      value={formData.projectType}
                      onChange={handleChange}
                      className="w-full bg-charcoal border border-white/5 focus:border-gold px-4 py-3 text-xs text-white focus:outline-none transition-colors rounded-none cursor-pointer"
                    >
                      {projectTypes.map((type) => (
                        <option key={type} value={type} className="bg-charcoal text-white">
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Budget Range Selection */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="budget" className="text-[10px] uppercase tracking-widest text-concrete font-light">
                    Target Budget Range
                  </label>
                  <select
                    id="budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="w-full bg-charcoal border border-white/5 focus:border-gold px-4 py-3 text-xs text-white focus:outline-none transition-colors rounded-none cursor-pointer"
                  >
                    {budgetRanges.map((range) => (
                      <option key={range} value={range} className="bg-charcoal text-white">
                        {range}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Message Textarea */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="text-[10px] uppercase tracking-widest text-concrete font-light">
                    Project Brief & Topography Details *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Briefly describe the topography, your aesthetic requirements, and desired completion date..."
                    className={`w-full bg-charcoal border px-4 py-3 text-xs text-white placeholder-concrete/30 focus:outline-none transition-colors rounded-none resize-none ${
                      errors.message ? "border-red-400" : "border-white/5 focus:border-gold"
                    }`}
                  />
                  {errors.message && (
                    <span className="text-[10px] text-red-400 font-light flex items-center gap-1">
                      <AlertCircle size={10} /> {errors.message}
                    </span>
                  )}
                </div>

                {/* Submit Action */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="mt-4 px-8 py-4 bg-gold hover:bg-gold-dark text-charcoal font-medium text-xs uppercase tracking-widest transition-luxury rounded-none cursor-pointer flex items-center justify-center gap-2 shadow-lg disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-charcoal border-t-transparent rounded-full animate-spin" />
                      Logging Blueprint...
                    </>
                  ) : (
                    <>
                      Submit Commission Request <Send size={14} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

        </div>
      </section>

      {/* Modern dark maps embed */}
      <section className="w-full h-[400px] border-t border-white/5 relative bg-charcoal-deep">
        {/* Absolute dark filter mask to make standard Google Map blend beautifully with charcoal black theme */}
        <div className="absolute inset-0 bg-charcoal/30 pointer-events-none mix-blend-color z-10" />
        <iframe 
          title="Truss Architects Office Location Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.4282833076166!2d-73.98542868459381!3d40.75388277932789!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a163!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1655653457199!5m2!1sen!2sus" 
          width="100%" 
          height="100%" 
          style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) grayscale(100%) contrast(120%)" }} 
          allowFullScreen="" 
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </div>
  );
}
