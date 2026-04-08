import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-linear-to-bl from-gold/10 to-transparent" />
      <div className="absolute bottom-0 left-0 -z-10 w-1/3 h-1/2 bg-linear-to-tr from-accent-purple/5 to-transparent blur-3xl" />

      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl font-heading font-bold leading-tight mb-6">
            We Create <span className="text-gradient">Designs</span> That Speak for Your Brand
          </h1>
          <p className="text-lg text-muted-foreground mb-8 max-w-lg">
            Professional graphic design services that elevate your brand identity and attract your ideal audience. From logos to complete brand storytelling.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button size="lg" className="bg-black text-white hover:bg-gold rounded-full px-8 group">
              View Portfolio
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="outline" className="rounded-full px-8 border-2">
              Hire Me
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative"
        >
          <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500">
            <img
              src="https://picsum.photos/seed/design-mockup/800/1000"
              alt="Design Mockup"
              className="w-full h-auto"
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Decorative elements */}
          <div className="absolute -top-6 -right-6 w-24 h-24 bg-gold rounded-full -z-10 blur-2xl opacity-50" />
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-accent-purple rounded-full -z-10 blur-3xl opacity-30" />
        </motion.div>
      </div>
    </section>
  );
}
