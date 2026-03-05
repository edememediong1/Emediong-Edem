'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion } from 'motion/react';
import { ArrowLeft, Calendar, Clock, Share2, Twitter, Linkedin, Github } from 'lucide-react';
import Link from 'next/link';
import { use } from 'react';
import { blogsData } from '@/lib/blogsData';

export default function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const blog = blogsData.find((b) => b.slug === slug);

  if (!blog) {
    return (
      <main className="min-h-screen bg-[#F9F9F6] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold font-display mb-4">Blog Post Not Found</h1>
          <Link href="/blogs" className="text-blue-600 hover:underline">Return to all blogs</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white selection:bg-blue-500/30 selection:text-blue-900">
      <Navbar />
      
      <article className="pt-32 pb-20">
        {/* Header Section */}
        <header className="px-4 max-w-4xl mx-auto mb-16 text-center">
          <Link href="/blogs" className="inline-flex items-center gap-2 text-zinc-500 hover:text-zinc-900 transition-colors mb-12 font-medium">
            <ArrowLeft size={18} /> Back to Blog
          </Link>
          
          <div className="mb-6 flex justify-center items-center gap-4 text-sm text-zinc-500 font-medium">
            <span className="text-blue-600 font-bold uppercase tracking-wider">{blog.category}</span>
            <span>•</span>
            <span className="flex items-center gap-1"><Calendar size={14} /> {blog.date}</span>
            <span>•</span>
            <span className="flex items-center gap-1"><Clock size={14} /> {blog.readTime}</span>
          </div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight font-display mb-8 text-zinc-900 leading-tight"
          >
            {blog.title}
          </motion.h1>

          {/* Author info & Share buttons inside header */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex items-center justify-between border-t border-b border-zinc-100 py-6 mt-8"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-sm">
                <img src="/profile.jpg" alt="Author" className="w-full h-full object-cover" />
              </div>
              <div className="text-left">
                <p className="font-bold text-zinc-900">Emediong Edem</p>
                <p className="text-xs text-zinc-500">Software Engineer</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-zinc-400 mr-2 flex items-center gap-2"><Share2 size={16} /> Share</span>
              <button className="w-8 h-8 rounded-full border border-zinc-200 flex items-center justify-center text-zinc-600 hover:bg-zinc-50 hover:text-blue-500 transition-colors">
                <Twitter size={14} />
              </button>
              <button className="w-8 h-8 rounded-full border border-zinc-200 flex items-center justify-center text-zinc-600 hover:bg-zinc-50 hover:text-blue-700 transition-colors">
                <Linkedin size={14} />
              </button>
            </div>
          </motion.div>
        </header>

        {/* Featured Image */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="px-4 max-w-5xl mx-auto mb-16"
        >
          <div className="aspect-[21/9] w-full rounded-3xl overflow-hidden shadow-sm">
            <img src={blog.image} alt={blog.title} className="w-full h-full object-cover" />
          </div>
        </motion.div>

        {/* Content Section - formatted like medium/hashnode */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="px-4 max-w-3xl mx-auto"
        >
          <div 
            className="prose prose-lg prose-zinc max-w-none hover:prose-a:text-blue-600 prose-a:transition-colors prose-blockquote:border-l-blue-600 prose-blockquote:bg-blue-50 prose-blockquote:py-2 prose-blockquote:px-6 prose-blockquote:not-italic prose-blockquote:rounded-r-lg prose-img:rounded-2xl prose-pre:bg-zinc-900 prose-pre:text-zinc-50 prose-pre:p-6 prose-pre:rounded-xl prose-pre:shadow-lg prose-code:font-mono prose-code:text-sm prose-code:text-blue-600 prose-code:bg-blue-50 prose-code:px-1.5 prose-code:py-0.5 prose-code:before:content-none prose-code:after:content-none prose-pre:prose-code:bg-transparent prose-pre:prose-code:text-zinc-50 prose-pre:prose-code:p-0"
            dangerouslySetInnerHTML={{ __html: blog.content }}
          />

          {/* Footer tags/actions */}
          <div className="mt-16 pt-8 border-t border-zinc-100 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex gap-2">
              <span className="bg-zinc-100 text-zinc-600 px-3 py-1 rounded-full text-sm font-medium">{blog.category}</span>
              <span className="bg-zinc-100 text-zinc-600 px-3 py-1 rounded-full text-sm font-medium">Software Engineering</span>
            </div>
            <Link href="/blogs" className="text-blue-600 font-medium hover:underline flex items-center gap-2">
              Read more articles <ArrowLeft size={16} className="rotate-180" />
            </Link>
          </div>
        </motion.div>
      </article>

      <Footer />
    </main>
  );
}
