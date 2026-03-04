'use client';

import { motion } from 'motion/react';

const skills = [
  "React JS", "Next.js", "TypeScript", "Node.js", "Express.js", 
  "Tailwind CSS", "GraphQL", "MongoDB", "Redux", "Zustand", 
  "Python", "Sanity.io", "Git", "Figma"
];

export default function TechStack() {
  return (
    <section id="skills" className="py-10 border-y border-zinc-200 overflow-hidden bg-white">
      <div className="flex whitespace-nowrap">
        <motion.div 
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, ease: "linear", duration: 20 }}
          className="flex items-center gap-8 px-4"
        >
          {[...skills, ...skills].map((skill, i) => (
            <div key={i} className="flex items-center gap-8">
              <span className="text-xl md:text-2xl font-bold text-zinc-800 font-display">{skill}</span>
              <span className="text-blue-500 text-2xl">✦</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
