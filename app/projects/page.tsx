'use client';

import { motion } from 'motion/react';
import { ArrowUpRight, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const projects = [
  {
    title: "Hantarp - MSP Website",
    description: "Developed a business website for an MSP using Next.js, TypeScript, Tailwind, and Sanity CMS, achieving a 98/100 performance score and a 30% increase in client leads.",
    image: "/hantarp.png",
    tags: ["Next.js", "TypeScript", "Sanity CMS", "Tailwind"],
    color: "bg-zinc-100",
    link: "https://www.hantarp.com"
  },
  {
    title: "Luxury by Flora",
    description: "Built a modern fashion e-commerce site with Next.js, TypeScript, Framer Motion, and Sanity, reducing bounce rate by 40% and capturing 150+ leads in the first 3 weeks.",
    image: "/flora.png",
    tags: ["Next.js", "Framer Motion", "E-commerce"],
    color: "bg-zinc-900 text-white",
    link: "https://www.luxurybyflora.com"
  },
  {
    title: "Jompa",
    description: "Developed an AI-driven job freelancer platform for African Artisans using NextJS, Typescript, Tailwind, and MongoDB.",
    image: "/jompa.png",
    tags: ["AI", "Next.js", "MongoDB"],
    color: "bg-gradient-to-br from-blue-600 to-cyan-500 text-white",
    link: "https://jompa-app.vercel.app/"
  },
  {
    title: "Nicon Luxury Hotel Booking Site",
    description: "Building a resume-generation tool using React, Tailwind, and OpenAI API to help users create optimised resumes in under a minute.",
    image: "/nicon.png",
    tags: ["Next.js", "Laravel", "Tailwind"],
    color: "bg-zinc-100",
    link: "https://niconluxury.com"
  }
];

export default function ProjectsPage() {
  return (
    <main className="min-h-screen selection:bg-blue-500/30 selection:text-blue-900 bg-[#F9F9F6]">
      <Navbar />
      <div className="pt-32 pb-20">
        <section className="px-4 max-w-6xl mx-auto">
          <div className="mb-12">
            <Link href="/#projects" className="inline-flex items-center gap-2 text-zinc-500 hover:text-zinc-900 transition-colors mb-8 font-medium">
              <ArrowLeft size={20} /> Back to Home
            </Link>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-7xl font-bold tracking-tight font-display mb-6"
            >
              All Projects
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-zinc-600 max-w-2xl"
            >
              Here is a showcase of my complete portfolio of works, from production web apps to side projects.
            </motion.p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project, index) => (
              <motion.a 
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                key={index}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`rounded-[2rem] p-8 md:p-10 flex flex-col justify-between group relative overflow-hidden block ${project.color}`}
              >
                <div className="relative z-10">
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag, i) => (
                      <span key={i} className={`text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full ${project.color.includes('bg-zinc-900') ? 'bg-white/10' : 'bg-black/5'}`}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold mb-4 font-display">{project.title}</h3>
                  <p className={`mb-8 max-w-md ${project.color.includes('bg-zinc-900') ? 'text-zinc-400' : 'text-zinc-700'}`}>
                    {project.description}
                  </p>
                </div>
                
                <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden shadow-2xl transform group-hover:scale-[1.02] transition-transform duration-500">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
                </div>

                <div className="absolute top-8 right-8 w-12 h-12 bg-white rounded-full flex items-center justify-center text-black opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 shadow-xl z-20">
                  <ArrowUpRight size={24} />
                </div>
              </motion.a>
            ))}
          </div>
        </section>
      </div>
      <Footer />
    </main>
  );
}
