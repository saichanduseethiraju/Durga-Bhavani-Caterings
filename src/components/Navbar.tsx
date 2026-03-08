import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-deep-brown/95 backdrop-blur-sm">
      <div className="container mx-auto flex items-center justify-between py-4 px-6">
        <a href="#home" className="font-display text-2xl font-bold text-secondary">
          Durga Bhavani
        </a>

        {/* Desktop */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-deep-brown-foreground/80 hover:text-secondary transition-colors text-sm uppercase tracking-widest font-body"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="tel:+917013015934"
          className="hidden md:flex items-center gap-2 text-secondary text-sm font-body"
        >
          <Phone className="w-4 h-4" />
          +91 7013015934
        </a>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-deep-brown-foreground"
          aria-label="Toggle menu"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-deep-brown overflow-hidden"
          >
            <ul className="flex flex-col items-center gap-6 py-8">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="text-deep-brown-foreground/80 hover:text-secondary transition-colors text-sm uppercase tracking-widest font-body"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="tel:+917013015934" className="text-secondary text-sm font-body flex items-center gap-2">
                  <Phone className="w-4 h-4" /> +91 7013015934
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
