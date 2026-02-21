"use client";
import { motion } from "framer-motion";

const steps = [
  {
    step: "01",
    title: "Intelligence Feed",
    description: "Input suspected messages, links, or emails into our neural engine for deep semantic decoding.",
  },
  {
    step: "02",
    title: "Neural Analysis",
    description: "Behavioral pattern matching identifies fraud signatures across global threat databases instantly.",
  },
  {
    step: "03",
    title: "Defensive Action",
    description: "Receive a high-impact risk score and structured recovery directives to neutralize the threat.",
  },
];

export const HowItWorks = () => {
  return (
    <section className="py-24 px-6 border-t border-white/5 bg-darkBg/50" id="how-it-works">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-xl">
            <h2 className="text-3xl md:text-5xl font-black mb-4 tracking-tight">RESPONSE PROTOCOL</h2>
            <p className="text-slate-400 text-lg">
              A 3-step sovereign process to ensure your digital territory remains untampered.
            </p>
          </div>
          <div className="flex gap-2">
             <div className="w-12 h-1 bg-accent1 rounded-full" />
             <div className="w-4 h-1 bg-accent1/20 rounded-full" />
             <div className="w-4 h-1 bg-accent1/20 rounded-full" />
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-12 relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden md:block absolute top-12 left-0 w-full h-px bg-gradient-to-r from-accent1/20 via-accent2/20 to-transparent z-0" />
          
          {steps.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              className="relative z-10"
            >
              <div className="w-16 h-16 rounded-2xl bg-darkCard border border-white/10 flex items-center justify-center text-2xl font-black text-accent1 mb-8 shadow-2xl">
                {item.step}
              </div>
              <h3 className="text-xl font-bold mb-4">{item.title}</h3>
              <p className="text-slate-400 leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
