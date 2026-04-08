import { motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";

export default function About() {
  const highlights = [
    "Creativity at its core",
    "Attention to every detail",
    "Fast and reliable delivery",
    "Tailored brand solutions",
  ];

  return (
    <section id="about" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="rounded-2xl overflow-hidden shadow-xl">
            <img
              src="https://picsum.photos/seed/workspace/800/600"
              alt="Our Workspace"
              className="w-full h-auto"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-8 -right-8 glass p-6 rounded-xl shadow-lg hidden md:block">
            <p className="text-3xl font-bold text-gold">5+</p>
            <p className="text-sm font-medium">Years of Excellence</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl font-heading font-bold mb-6">
            Elevating Brands Through <span className="text-gold">Creative</span> Excellence
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Ifeoluwa Designs is a creative graphic design brand focused on delivering high-quality visual solutions. We believe that every brand has a story, and our mission is to tell that story through compelling visuals that resonate with your audience.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {highlights.map((item, index) => (
              <div key={index} className="flex items-center space-x-3">
                <CheckCircle2 className="text-gold w-5 h-5" />
                <span className="font-medium">{item}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
