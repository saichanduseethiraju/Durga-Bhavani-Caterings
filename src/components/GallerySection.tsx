import { useState, useRef } from "react";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import gallery5 from "@/assets/gallery-5.jpg";
import gallery6 from "@/assets/gallery-6.jpg";

const images = [
  { src: gallery3, alt: "Banana Leaf Meal", label: "Banana Leaf Meal" },
  { src: gallery2, alt: "Buffet Setup", label: "Buffet Setup" },
  { src: gallery1, alt: "Wedding Hall Setup", label: "Wedding Hall" },
  { src: gallery4, alt: "Sweet Spread", label: "Sweets & Desserts" },
  { src: gallery5, alt: "Function Hall Setup", label: "Function Hall" },
  { src: gallery6, alt: "Outdoor Catering Setup", label: "Outdoor Catering" },
];

const Card3D = ({ img, index }: { img: typeof images[0]; index: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [15, -15]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-15, 15]), { stiffness: 300, damping: 30 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(px);
    y.set(py);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setHovered(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 60, rotateX: 10 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.12, duration: 0.7, ease: "easeOut" }}
      className="perspective-[1200px]"
    >
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative overflow-hidden rounded-xl cursor-pointer will-change-transform"
      >
        <motion.img
          src={img.src}
          alt={img.alt}
          animate={{ scale: hovered ? 1.08 : 1 }}
          transition={{ duration: 0.5 }}
          className="w-full aspect-[4/3] object-cover"
          loading="lazy"
        />

        {/* Shine effect */}
        <motion.div
          animate={{ opacity: hovered ? 0.15 : 0 }}
          className="absolute inset-0 bg-gradient-to-tr from-transparent via-secondary to-transparent pointer-events-none"
        />

        {/* Label */}
        <motion.div
          animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 10 }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0 bg-gradient-to-t from-deep-brown/80 via-deep-brown/20 to-transparent flex items-end pointer-events-none"
          style={{ transform: "translateZ(30px)" }}
        >
          <p className="text-deep-brown-foreground font-display text-xl font-semibold p-5">
            {img.label}
          </p>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

const GallerySection = () => {
  return (
    <section id="gallery" className="section-padding bg-background">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-secondary uppercase tracking-[0.3em] text-sm font-body mb-3">Our Functions</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            Events We Serve
          </h2>
          <div className="gold-divider" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {images.map((img, i) => (
            <Card3D key={img.label} img={img} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
