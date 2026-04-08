import { motion } from "motion/react";
import { Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "CEO, TechStart",
      content: "Ifeoluwa Designs completely transformed our brand identity. Their attention to detail and creative vision are unmatched.",
      avatar: "https://i.pravatar.cc/150?u=sarah",
    },
    {
      name: "David Chen",
      role: "Marketing Director",
      content: "The social media designs we received were exactly what we needed to boost our engagement. Highly professional and fast!",
      avatar: "https://i.pravatar.cc/150?u=david",
    },
    {
      name: "Amara Okoro",
      role: "Founder, Bloom Events",
      content: "Working with Ifeoluwa was a breeze. They understood our requirements perfectly and delivered stunning event posters.",
      avatar: "https://i.pravatar.cc/150?u=amara",
    },
  ];

  return (
    <section className="py-24 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-heading font-bold mb-4">What Our Clients Say</h2>
          <p className="text-muted-foreground">Don't just take our word for it. Hear from those we've worked with.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full border-none shadow-lg bg-white relative">
                <CardContent className="pt-12 pb-8 px-8">
                  <Quote className="absolute top-6 left-6 w-8 h-8 text-gold/20" />
                  <p className="text-lg italic mb-8 relative z-10">"{t.content}"</p>
                  <div className="flex items-center space-x-4">
                    <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full" referrerPolicy="no-referrer" />
                    <div>
                      <p className="font-bold">{t.name}</p>
                      <p className="text-sm text-muted-foreground">{t.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
