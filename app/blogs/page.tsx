'use client';

import { motion } from 'motion/react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ArrowUpRight, Calendar, Clock } from 'lucide-react';
import Link from 'next/link';
import { blogsData } from '@/lib/blogsData';

export default function BlogsPage() {
  return (
    <main className="min-h-screen selection:bg-blue-500/30 selection:text-blue-900 bg-[#F9F9F6]">
      <Navbar />
      
      <section className="pt-40 pb-20 px-4 max-w-6xl mx-auto">
        <div className="mb-16 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-bold tracking-tight font-display mb-6"
          >
            Insights & <span className="text-zinc-400">Trends</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-zinc-600 max-w-2xl mx-auto"
          >
            Thoughts, tutorials, and insights on frontend development, software architecture, and building scalable web applications.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogsData.map((blog, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 + 0.2 }}
            >
              <Link href={`/blogs/${blog.slug}`} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-zinc-100 group flex flex-col h-full hover:shadow-md transition-shadow">
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={blog.image} 
                    alt={blog.title} 
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-zinc-900 uppercase tracking-wider">
                    {blog.category}
                  </div>
                </div>
                
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-center gap-4 text-xs text-zinc-500 font-medium mb-4">
                    <span className="flex items-center gap-1"><Calendar size={14} /> {blog.date}</span>
                    <span className="flex items-center gap-1"><Clock size={14} /> {blog.readTime}</span>
                  </div>
                  
                  <h3 className="text-xl font-bold font-display mb-3 group-hover:text-blue-600 transition-colors line-clamp-2">
                    {blog.title}
                  </h3>
                  
                  <p className="text-zinc-600 text-sm mb-6 line-clamp-3 flex-grow">
                    {blog.excerpt}
                  </p>
                  
                  <div className="inline-flex items-center gap-2 text-sm font-bold text-zinc-900 group-hover:text-blue-600 transition-colors mt-auto">
                    Read Article <ArrowUpRight size={16} />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
