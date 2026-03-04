'use client';

import { motion } from 'motion/react';

const experiences = [
  {
    company: "Leaptra Software Agency",
    location: "Texas, USA (Remote)",
    role: "Fullstack Engineer (Contract)",
    period: "March 2025 - December 2025",
    description: "Led the frontend development of a robust web application for an MSP using Next.js, TypeScript, Tailwind CSS, and Sanity CMS. Improved client site performance to a 98/100 Lighthouse score."
  },
  {
    company: "Neocloud Technologies",
    location: "Abuja, Nigeria",
    role: "Fullstack Engineer (Hybrid)",
    period: "January 2024 - October 2025",
    description: "Designed and developed a fully responsive fashion website generating a 30% increase in inbound client leads. Led a hands-on frontend mentorship program for 100+ interns."
  },
  {
    company: "HNG Internships",
    location: "Remote",
    role: "FrontEnd Engineer (Intern)",
    period: "Sept 2023 - Oct 2023",
    description: "Collaborated with a cross-functional team of 100+ developers to build and launch a Chrome extension for screen recording using React.js, Tailwind CSS, GraphQL."
  },
  {
    company: "MEDIPROX",
    location: "Remote",
    role: "FrontEnd Engineer (Intern)",
    period: "March 2023 - August 2023",
    description: "Contributed to a responsive healthcare web application using React.js, Tailwind CSS, and REST APIs, improving patient interaction efficiency by 40%."
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-4 max-w-6xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-[#1A1A1A] rounded-[3rem] p-8 md:p-16 text-white"
      >
        <div className="text-center mb-16">
          <span className="text-sm font-bold uppercase tracking-widest text-zinc-400 mb-2 block">Professional Journey</span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight font-display">
            WORK EXPERIENCE
          </h2>
        </div>

        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col md:flex-row gap-4 md:gap-8 border-b border-zinc-800 pb-12 last:border-0 last:pb-0"
            >
              <div className="md:w-1/3 flex flex-col">
                <h3 className="text-xl font-bold text-white font-display">{exp.company}</h3>
                <span className="text-blue-400 font-medium mt-1">{exp.role}</span>
                <span className="text-zinc-500 text-sm mt-2">{exp.period}</span>
                <span className="text-zinc-500 text-sm">{exp.location}</span>
              </div>
              <div className="md:w-2/3">
                <p className="text-zinc-400 leading-relaxed text-lg">
                  {exp.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
