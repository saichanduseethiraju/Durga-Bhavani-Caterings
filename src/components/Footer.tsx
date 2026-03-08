import { Leaf } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-deep-brown py-12 px-6">
      <div className="container mx-auto text-center">
        <Leaf className="w-8 h-8 text-secondary mx-auto mb-4" />
        <h3 className="font-display text-2xl text-deep-brown-foreground font-bold mb-2">
          Durga Bhavani Catering
        </h3>
        <p className="text-deep-brown-foreground/50 font-body text-sm mb-6">
          Pure Vegetarian • Nagole, Hyderabad • Since 2010
        </p>
        <div className="flex justify-center gap-6 text-deep-brown-foreground/40 text-sm font-body">
          <a href="#home" className="hover:text-secondary transition-colors">Home</a>
          <a href="#about" className="hover:text-secondary transition-colors">About</a>
          <a href="#menu" className="hover:text-secondary transition-colors">Menu</a>
          <a href="#contact" className="hover:text-secondary transition-colors">Contact</a>
        </div>
        <p className="text-deep-brown-foreground/30 font-body text-xs mt-8">
          © 2026 Durga Bhavani Catering. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
