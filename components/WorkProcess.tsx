'use client';

import { motion } from 'motion/react';
import { Lightbulb, PenTool, Code } from 'lucide-react';

const processes = [
  {
    icon: <Lightbulb size={32} className="text-blue-500" />,
    title: "Requirement Gathering",
    description: "Start by understanding client needs and project goals, ensuring a clear vision for the project. This includes meetings, research, and establishing objectives to align on a successful outcome."
  },
  {
    icon: <PenTool size={32} className="text-blue-500" />,
    title: "Planning & Architecture",
    description: "Designing the system architecture, selecting the right tech stack, and creating wireframes. Ensuring scalability, performance, and a solid foundation before writing any code."
  },
  {
    icon: <Code size={32} className="text-emerald-500" />,
    title: "Development & Implementation",
    description: "Writing clean, modular, and maintainable code. Integrating APIs, building responsive UIs, and rigorously testing to deliver a robust, production-ready application."
  }
];

export default function WorkProcess() {
  return (
    <section className="py-24 px-4 max-w-6xl mx-auto">
      <div className="mb-16">
        <span className="text-sm font-bold uppercase tracking-widest text-zinc-500 mb-2 block">Work Process</span>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl font-bold tracking-tight max-w-2xl leading-tight font-display"
        >
          FROM CONCEPT TO DEPLOYMENT
        </motion.h2>
      </div>

      <div className="grid md:grid-cols-3 gap-8 relative">
        {/* Connecting line */}
        <div className="hidden md:block absolute top-12 left-10 right-10 h-[1px] bg-zinc-200 -z-10"></div>

        {processes.map((process, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            className="bg-white rounded-3xl p-8 shadow-sm border border-zinc-100 relative"
          >
            <div className="w-24 h-24 rounded-full bg-zinc-50 flex items-center justify-center mb-8 mx-auto shadow-inner">
              {process.icon}
            </div>
            <h3 className="text-xl font-bold mb-4 text-center font-display">{process.title}</h3>
            <p className="text-zinc-600 text-center text-sm leading-relaxed">
              {process.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
