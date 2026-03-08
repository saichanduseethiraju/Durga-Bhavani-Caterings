import { motion } from "framer-motion";
import { Phone, MapPin, Clock } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contact" className="section-padding bg-card">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-secondary uppercase tracking-[0.3em] text-sm font-body mb-3">Get In Touch</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            Contact Us
          </h2>
          <div className="gold-divider" />
        </motion.div>

        <div className="max-w-2xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex flex-col items-center gap-3 p-6 rounded-lg bg-background border border-border"
            >
              <Phone className="w-8 h-8 text-secondary" />
              <h3 className="font-display text-lg text-foreground">Call Us</h3>
              <div className="space-y-1">
                <a href="tel:+917013015934" className="text-muted-foreground font-body hover:text-secondary transition-colors block text-lg">
                  +91 7013015934
                </a>
                <a href="tel:+916301566433" className="text-muted-foreground font-body hover:text-secondary transition-colors block text-lg">
                  +91 6301566433
                </a>
                <a href="tel:+918500565944" className="text-muted-foreground font-body hover:text-secondary transition-colors block text-lg">
                  +91 8500565944
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="flex flex-col items-center gap-3 p-6 rounded-lg bg-background border border-border"
            >
              <MapPin className="w-8 h-8 text-secondary" />
              <h3 className="font-display text-lg text-foreground">Location</h3>
              <p className="text-muted-foreground font-body">Nagole, Hyderabad, Telangana, India</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex flex-col items-center gap-3 p-6 rounded-lg bg-background border border-border"
            >
              <Clock className="w-8 h-8 text-secondary" />
              <h3 className="font-display text-lg text-foreground">Availability</h3>
              <p className="text-muted-foreground font-body">Available 24/7 for bookings</p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
