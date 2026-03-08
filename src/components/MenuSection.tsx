import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ChevronDown, ChevronUp, Leaf, Utensils } from "lucide-react";
import { Input } from "@/components/ui/input";
import { menuData } from "@/data/menuData";

const MenuSection = () => {
  const [activeCategory, setActiveCategory] = useState(menuData[0].id);
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedSubs, setExpandedSubs] = useState<Record<string, boolean>>({});

  const toggleSub = (key: string) => {
    setExpandedSubs((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const currentCategory = menuData.find((c) => c.id === activeCategory);

  const getFilteredCategories = () => {
    if (!searchQuery.trim()) return menuData;
    const q = searchQuery.toLowerCase();
    return menuData
      .map((cat) => ({
        ...cat,
        subcategories: cat.subcategories
          .map((sub) => ({
            ...sub,
            items: sub.items.filter(
              (item) =>
                item.name.toLowerCase().includes(q) ||
                item.desc.toLowerCase().includes(q)
            ),
          }))
          .filter((sub) => sub.items.length > 0),
      }))
      .filter((cat) => cat.subcategories.length > 0);
  };

  const filteredData = getFilteredCategories();
  const totalItems = menuData.reduce(
    (acc, cat) =>
      acc + cat.subcategories.reduce((a, sub) => a + sub.items.length, 0),
    0
  );

  const isSearching = searchQuery.trim().length > 0;

  return (
    <section id="menu" className="section-padding bg-deep-brown">
      <div className="container mx-auto">
        {/* Header with spinning icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, type: "spring", bounce: 0.4 }}
          className="text-center mb-8"
        >
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="inline-block mb-4"
          >
            <Utensils className="w-10 h-10 text-secondary" />
          </motion.div>
          <p className="text-secondary uppercase tracking-[0.3em] text-sm font-body mb-3">
            Our Specialties
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-deep-brown-foreground mb-4">
            The Menu
          </h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="w-20 h-0.5 bg-secondary mx-auto mb-4 origin-center"
          />
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="text-deep-brown-foreground/50 text-sm font-body flex items-center justify-center gap-2"
          >
            <Leaf className="w-4 h-4 text-accent" />
            {totalItems}+ Pure Vegetarian Items
            <Leaf className="w-4 h-4 text-accent" />
          </motion.p>
        </motion.div>

        {/* Search with animation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="max-w-md mx-auto mb-8"
        >
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-deep-brown-foreground/40" />
            <Input
              placeholder="Search menu items..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-deep-brown border-secondary/20 text-deep-brown-foreground placeholder:text-deep-brown-foreground/30 font-body focus:border-secondary transition-all duration-300"
            />
          </div>
        </motion.div>

        {/* Category Pills - wrapped flex, no scrollbar */}
        {!isSearching && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="flex flex-wrap justify-center gap-3 mb-10"
          >
            {menuData.map((cat, i) => {
              const isActive = activeCategory === cat.id;
              return (
                <motion.button
                  key={cat.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06, type: "spring", stiffness: 180, damping: 18 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveCategory(cat.id)}
                  className="relative px-6 py-3 rounded-full text-xs uppercase tracking-widest font-body transition-all duration-300 overflow-hidden"
                  style={{ perspective: 600 }}
                >
                  {/* Background layer */}
                  {isActive ? (
                    <motion.div
                      layoutId="menuActiveGlow"
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-secondary via-[hsl(42,76%,62%)] to-secondary shadow-lg shadow-secondary/40"
                      transition={{ type: "spring", stiffness: 300, damping: 28 }}
                    />
                  ) : (
                    <span className="absolute inset-0 rounded-full bg-deep-brown-foreground/5 border border-secondary/15 backdrop-blur-sm transition-all duration-300 group-hover:border-secondary/40" />
                  )}
                  {/* Hover glow overlay */}
                  <motion.span
                    className="absolute inset-0 rounded-full opacity-0 bg-secondary/10 transition-opacity duration-300"
                    whileHover={{ opacity: 1 }}
                  />
                  {/* Label */}
                  <span
                    className={`relative z-10 ${
                      isActive
                        ? "text-secondary-foreground font-bold"
                        : "text-deep-brown-foreground/60 hover:text-deep-brown-foreground/90"
                    }`}
                  >
                    {cat.label}
                  </span>
                </motion.button>
              );
            })}
          </motion.div>
        )}

        {/* Menu Content */}
        <div className="max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            {isSearching ? (
              <motion.div
                key="search-results"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3 }}
              >
                {filteredData.length === 0 ? (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center text-deep-brown-foreground/40 font-body py-10"
                  >
                    No items found for "{searchQuery}"
                  </motion.p>
                ) : (
                  filteredData.map((cat) => (
                    <div key={cat.id} className="mb-8">
                      <h3 className="font-display text-2xl text-secondary mb-4">
                        {cat.label}
                      </h3>
                      {cat.subcategories.map((sub) => (
                        <div key={sub.name} className="mb-4">
                          <p className="text-deep-brown-foreground/60 text-sm font-body uppercase tracking-wider mb-2">
                            {sub.name}
                          </p>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2">
                            {sub.items.map((item) => (
                              <motion.div
                                key={item.name}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="border-b border-secondary/10 pb-2"
                              >
                                <h4 className="font-display text-lg text-deep-brown-foreground">
                                  {item.name}
                                </h4>
                                <p className="text-deep-brown-foreground/40 text-sm font-body">
                                  {item.desc}
                                </p>
                              </motion.div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  ))
                )}
              </motion.div>
            ) : (
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, y: 30, rotateX: -5 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                exit={{ opacity: 0, y: -20, rotateX: 5 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                style={{ perspective: 1000 }}
              >
                {currentCategory?.subcategories.map((sub, si) => {
                  const key = `${activeCategory}-${si}`;
                  const isExpanded = expandedSubs[key] !== false;
                  return (
                    <motion.div
                      key={key}
                      initial={{ opacity: 0, x: -30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: si * 0.1, type: "spring", stiffness: 200 }}
                      className="mb-6"
                    >
                      <motion.button
                        onClick={() => toggleSub(key)}
                        whileHover={{ x: 6 }}
                        className="flex items-center justify-between w-full py-3 border-b border-secondary/30 group"
                      >
                        <h3 className="font-display text-xl text-secondary group-hover:text-secondary/80 transition-colors">
                          {sub.name}
                          <span className="text-deep-brown-foreground/30 text-sm font-body ml-2">
                            ({sub.items.length} items)
                          </span>
                        </h3>
                        <motion.div
                          animate={{ rotate: isExpanded ? 180 : 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <ChevronDown className="w-5 h-5 text-secondary" />
                        </motion.div>
                      </motion.button>

                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.4, ease: "easeInOut" }}
                            className="overflow-hidden"
                          >
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3 pt-4">
                              {sub.items.map((item, i) => (
                                <motion.div
                                  key={item.name}
                                  initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20, scale: 0.95 }}
                                  animate={{ opacity: 1, x: 0, scale: 1 }}
                                  transition={{
                                    delay: i * 0.04,
                                    type: "spring",
                                    stiffness: 250,
                                    damping: 20,
                                  }}
                                  whileHover={{
                                    scale: 1.02,
                                    x: 4,
                                    transition: { duration: 0.2 },
                                  }}
                                  className="border-b border-secondary/10 pb-2 cursor-default rounded-md px-2 -mx-2 hover:bg-secondary/5 transition-colors"
                                >
                                  <h4 className="font-display text-lg text-deep-brown-foreground">
                                    {item.name}
                                  </h4>
                                  <p className="text-deep-brown-foreground/40 text-sm font-body">
                                    {item.desc}
                                  </p>
                                </motion.div>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center text-deep-brown-foreground/40 text-sm font-body mt-10"
        >
          * Custom menus available for all events. Contact us to discuss your requirements.
        </motion.p>
      </div>
    </section>
  );
};

export default MenuSection;
