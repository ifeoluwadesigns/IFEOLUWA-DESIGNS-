import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Badge } from "@/components/ui/badge";

export default function Portfolio() {
  const [filter, setFilter] = useState("All");

  const categories = ["All", "Flyers", "Branding", "Social Media"];

  const projects = [
    { id: 1, title: "Modern Corporate Flyer", category: "Flyers", image: "https://picsum.photos/seed/flyer1/600/800" },
    { id: 2, title: "Tech Brand Identity", category: "Branding", image: "https://picsum.photos/seed/brand1/600/600" },
    { id: 3, title: "Instagram Post Pack", category: "Social Media", image: "https://picsum.photos/seed/social1/600/800" },
    { id: 4, title: "Event Poster Design", category: "Flyers", image: "https://picsum.photos/seed/flyer2/600/600" },
    { id: 5, title: "Minimalist Logo Set", category: "Branding", image: "https://picsum.photos/seed/brand2/600/800" },
    { id: 6, title: "Facebook Ad Campaign", category: "Social Media", image: "https://picsum.photos/seed/social2/600/600" },
  ];

  const filteredProjects = filter === "All" ? projects : projects.filter(p => p.category === filter);

  return (
    <section id="portfolio" className="py-24 bg-black text-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-xl">
            <h2 className="text-4xl font-heading font-bold mb-4">Our Portfolio</h2>
            <p className="text-gray-400">
              A showcase of our best work across various industries. Each project is a testament to our commitment to quality and creativity.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                  filter === cat ? "bg-gold text-black" : "bg-white/10 hover:bg-white/20"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative aspect-[4/5] overflow-hidden rounded-2xl cursor-pointer"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                  <Badge className="w-fit mb-3 bg-gold text-black hover:bg-gold">{project.category}</Badge>
                  <h3 className="text-2xl font-heading font-bold">{project.title}</h3>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
