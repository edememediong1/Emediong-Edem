'use client';

import { motion } from 'motion/react';
import Image from 'next/image';

export default function About() {
  return (
    <section className="px-4 max-w-6xl mx-auto mb-20">
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="bg-[#1A1A1A] rounded-[2rem] p-8 md:p-12 text-white overflow-hidden relative"
      >
        <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none flex items-center justify-center">
          <span className="text-[20vw] font-black leading-none font-display">VISION</span>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 relative z-10">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-zinc-700">
                <Image src="/profile.jpg" alt="Vision" width={48} height={48} className="w-full h-full object-cover" />
              </div>
              <h3 className="text-2xl font-bold font-display">My Vision <span className="text-blue-400">✦</span></h3>
            </div>
            <p className="text-zinc-400 leading-relaxed">
              To build scalable, high-performance applications that deliver exceptional user experiences. I strive to bridge the gap between complex backend architectures and intuitive frontend interfaces, ensuring every product I ship is robust, accessible, and user-centric.
            </p>
          </div>
          
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-zinc-700">
                <Image src="/profile.jpg" alt="Goal" width={48} height={48} className="w-full h-full object-cover" />
              </div>
              <h3 className="text-2xl font-bold font-display">My Goal <span className="text-blue-400">✦</span></h3>
            </div>
            <p className="text-zinc-400 leading-relaxed">
              Continuously evolve as a full-stack engineer by mastering modern web technologies, optimizing performance, and collaborating effectively across design and engineering teams to solve real-world problems through elegant code.
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
