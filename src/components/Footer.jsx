import { Link } from "react-router-dom";
import { ArrowRight, Mail, Phone, MapPin, Instagram, Linkedin, Twitter } from "lucide-react";
import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    setError("");
    if (!email) {
      setError("Email address is required.");
      return;
    }
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regex.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="bg-charcoal-deep border-t border-white/5 pt-16 pb-8 text-concrete-light relative overflow-hidden">
      {/* Abstract vector overlay */}
      <div className="absolute right-0 bottom-0 w-[300px] h-[300px] bg-gold/5 rounded-full filter blur-3xl opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        {/* Branding */}
        <div className="flex flex-col gap-4">
          <Link to="/" className="flex items-center gap-3">
            <div className="relative w-8 h-8 flex items-center justify-center border border-gold/40">
              <div className="absolute w-full h-[1px] bg-gold rotate-45" />
              <div className="absolute w-full h-[1px] bg-gold -rotate-45" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-lg tracking-[0.25em] text-white font-medium uppercase leading-none">
                Truss
              </span>
              <span className="text-[9px] tracking-[0.4em] text-gold uppercase mt-1 leading-none font-light">
                Architects
              </span>
            </div>
          </Link>
          <p className="text-xs uppercase tracking-widest text-concrete mt-2 leading-relaxed">
            "Designing Spaces. Creating Experiences."
          </p>
          <div className="flex gap-4 mt-4">
            <a href="#" className="p-2 bg-charcoal-light border border-white/5 hover:border-gold hover:text-gold transition-luxury rounded-none" aria-label="LinkedIn">
              <Linkedin size={16} />
            </a>
            <a href="#" className="p-2 bg-charcoal-light border border-white/5 hover:border-gold hover:text-gold transition-luxury rounded-none" aria-label="Instagram">
              <Instagram size={16} />
            </a>
            <a href="#" className="p-2 bg-charcoal-light border border-white/5 hover:border-gold hover:text-gold transition-luxury rounded-none" aria-label="Twitter">
              <Twitter size={16} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xs uppercase tracking-[0.2em] text-white mb-6 font-medium">Navigation</h3>
          <ul className="flex flex-col gap-3 text-xs uppercase tracking-widest font-light text-concrete">
            <li><Link to="/" className="hover:text-gold transition-colors">Home</Link></li>
            <li><Link to="/about" className="hover:text-gold transition-colors">About Us</Link></li>
            <li><Link to="/projects" className="hover:text-gold transition-colors">Projects Portfolio</Link></li>
            <li><Link to="/services" className="hover:text-gold transition-colors">Our Services</Link></li>
            <li><Link to="/contact" className="hover:text-gold transition-colors">Contact</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-xs uppercase tracking-[0.2em] text-white mb-6 font-medium">Office</h3>
          <ul className="flex flex-col gap-4 text-xs font-light text-concrete">
            <li className="flex items-start gap-3">
              <MapPin size={16} className="text-gold shrink-0 mt-0.5" />
              <span className="tracking-wide leading-relaxed">
                404 Concrete Avenue, Suite 100<br />
                Manhattan, NY 10001
              </span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={16} className="text-gold shrink-0" />
              <span className="tracking-wider">+1 (555) 0199</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={16} className="text-gold shrink-0" />
              <span className="tracking-wider">info@trussarchitects.com</span>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-xs uppercase tracking-[0.2em] text-white mb-6 font-medium">Newsletter</h3>
          <p className="text-xs font-light text-concrete mb-4 leading-relaxed">
            Subscribe to receive exclusive insights into modern architectural design trends and current build releases.
          </p>
          {subscribed ? (
            <div className="p-3 bg-gold/10 border border-gold text-gold text-xs uppercase tracking-widest text-center">
              Thank you for subscribing.
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
              <div className="relative flex items-center border border-white/10 focus-within:border-gold transition-colors">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your Email"
                  className="w-full bg-transparent px-3 py-2 text-xs text-white placeholder-concrete/50 focus:outline-none rounded-none"
                />
                <button
                  type="submit"
                  className="p-2 text-gold hover:text-white transition-colors cursor-pointer"
                  aria-label="Subscribe"
                >
                  <ArrowRight size={16} />
                </button>
              </div>
              {error && <span className="text-xxs text-red-400 uppercase tracking-widest">{error}</span>}
            </form>
          )}
        </div>
      </div>

      {/* Footer base */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-widest text-concrete font-light">
        <span>© {new Date().getFullYear()} TRUSS ARCHITECTS. All rights reserved.</span>
        <span>Designed with structural precision.</span>
      </div>
    </footer>
  );
}
