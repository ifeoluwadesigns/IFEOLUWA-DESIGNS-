import { motion } from "motion/react";
import { Palette, Share2, Briefcase, PenTool, Printer } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Services() {
  const services = [
    {
      title: "Flyer Design",
      description: "Eye-catching flyers that grab attention and drive results for your events and business.",
      icon: <Palette className="w-10 h-10 text-gold" />,
    },
    {
      title: "Social Media Design",
      description: "Engaging social media graphics tailored for Instagram, Facebook, and LinkedIn.",
      icon: <Share2 className="w-10 h-10 text-gold" />,
    },
    {
      title: "Branding & Identity",
      description: "Comprehensive branding solutions that define your unique market presence.",
      icon: <Briefcase className="w-10 h-10 text-gold" />,
    },
    {
      title: "Logo Design",
      description: "Memorable and timeless logos that become the face of your brand.",
      icon: <PenTool className="w-10 h-10 text-gold" />,
    },
    {
      title: "Print Design",
      description: "High-quality print materials from business cards to large-scale banners.",
      icon: <Printer className="w-10 h-10 text-gold" />,
    },
  ];

  return (
    <section id="services" className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-4xl font-heading font-bold mb-4">Our Services</h2>
          <p className="text-muted-foreground">
            We offer a wide range of graphic design services to help your business stand out in a crowded marketplace.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full hover:shadow-xl transition-shadow border-none bg-secondary/20">
                <CardHeader>
                  <div className="mb-4">{service.icon}</div>
                  <CardTitle className="text-2xl font-heading">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{service.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
