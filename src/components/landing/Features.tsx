"use client";
import { motion } from "framer-motion";
import { Shield, Lock, Search, FileText } from "lucide-react";

const features = [
  {
    title: "AI Scam Detection",
    description: "Real-time analysis of message semantics and behavior to identify potential fraud markers before they reach you.",
    icon: <Shield className="w-8 h-8 text-accent1" />,
  },
  {
    title: "Phishing Link Scanner",
    description: "Deep inspection of URI infrastructure, domain reputation, and SSL validity to prevent credential theft.",
    icon: <Lock className="w-8 h-8 text-accent2" />,
  },
  {
    title: "Data Breach Monitoring",
    description: "Continuous dark web surveillance to notify you instantly if your credentials appear in compromised databases.",
    icon: <Search className="w-8 h-8 text-blue-400" />,
  },
  {
    title: "FIR Protocol Generator",
    description: "Automated legal documentation drafting to ensure rapid and accurate reporting to cybercrime authorities.",
    icon: <FileText className="w-8 h-8 text-accent3" />,
  },
];

export const Features = () => {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto" id="features">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-black mb-4 tracking-tight">PROTECTIVE INTELLIGENCE</h2>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto">
          Deploying neural defense mechanisms across your digital footprint.
        </p>
      </div>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feature, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
            className="glass-card p-8 rounded-2xl hover:border-accent1/50 transition-all group"
          >
            <div className="mb-6 p-3 bg-white/5 rounded-xl w-fit group-hover:scale-110 transition-transform">
              {feature.icon}
            </div>
            <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
            <p className="text-slate-400 text-sm leading-relaxed">{feature.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
