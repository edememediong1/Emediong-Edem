'use client';

import { motion } from 'motion/react';
import { GraduationCap, Award } from 'lucide-react';

export default function Education() {
  return (
    <section className="py-24 px-4 max-w-6xl mx-auto">
      <div className="mb-12">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold tracking-tight font-display"
        >
          Education & Certifications
        </motion.h2>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-3xl p-8 shadow-sm border border-zinc-100 flex gap-6 items-start"
        >
          <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
            <GraduationCap size={32} />
          </div>
          <div>
            <h3 className="text-xl font-bold mb-2 font-display">Bachelor of Science, Food Science and Technology</h3>
            <p className="text-zinc-600 mb-4">University of Uyo, Nigeria</p>
            <div className="inline-block px-4 py-1 bg-zinc-100 rounded-full text-sm font-semibold text-zinc-800">
              First Class Honours (2015 - 2021)
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-3xl p-8 shadow-sm border border-zinc-100 flex gap-6 items-start"
        >
          <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
            <Award size={32} />
          </div>
          <div>
            <h3 className="text-xl font-bold mb-2 font-display">Diploma in Backend Engineering</h3>
            <p className="text-zinc-600 mb-4">AltSchool Africa</p>
            <div className="inline-block px-4 py-1 bg-zinc-100 rounded-full text-sm font-semibold text-zinc-800">
              May 2024 - May 2025
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
