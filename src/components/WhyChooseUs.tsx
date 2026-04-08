import { motion } from "motion/react";
import { Zap, Clock, DollarSign, Heart } from "lucide-react";

export default function WhyChooseUs() {
  const reasons = [
    {
      title: "High-Quality Designs",
      description: "We never compromise on quality. Every pixel is placed with purpose.",
      icon: <Zap className="w-8 h-8" />,
    },
    {
      title: "Fast Turnaround",
      description: "We respect your deadlines and deliver high-quality work on time.",
      icon: <Clock className="w-8 h-8" />,
    },
    {
      title: "Affordable Pricing",
      description: "Premium design services that fit your budget without hidden costs.",
      icon: <DollarSign className="w-8 h-8" />,
    },
    {
      title: "Customer Satisfaction",
      description: "Your satisfaction is our priority. We work until you love the result.",
      icon: <Heart className="w-8 h-8" />,
    },
  ];

  return (
    <section className="py-24 bg-secondary/10">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-heading font-bold mb-4">Why Choose Us?</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We combine creativity with strategy to deliver designs that don't just look good, but also perform.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-8 rounded-2xl bg-white shadow-sm hover:shadow-md transition-shadow text-center"
            >
              <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-6 text-gold">
                {reason.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{reason.title}</h3>
              <p className="text-muted-foreground text-sm">{reason.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
