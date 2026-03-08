import { motion } from "framer-motion";
import { Leaf, Users, Award, Clock } from "lucide-react";

const stats = [
  { icon: Users, value: "500+", label: "Events Served" },
  { icon: Award, value: "15+", label: "Years Experience" },
  { icon: Leaf, value: "100%", label: "Pure Vegetarian" },
  { icon: Clock, value: "24/7", label: "Available" },
];

const AboutSection = () => {
  return (
    <section id="about" className="section-padding bg-background">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <p className="text-secondary uppercase tracking-[0.3em] text-sm font-body mb-3">About Us</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            A Legacy of <span className="text-primary">Flavour</span>
          </h2>
          <div className="gold-divider mb-8" />
          <p className="text-muted-foreground text-lg font-body leading-relaxed">
            At Durga Bhavani Catering, we bring the rich traditions of South Indian vegetarian cuisine to your
            special occasions. From grand weddings to intimate gatherings, our expert chefs craft every dish
            with fresh ingredients, authentic spices, and generations of culinary wisdom passed down through our family.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="text-center p-6 rounded-lg bg-card border border-border"
            >
              <stat.icon className="w-8 h-8 text-secondary mx-auto mb-3" />
              <p className="font-display text-3xl font-bold text-primary">{stat.value}</p>
              <p className="text-muted-foreground text-sm font-body mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
