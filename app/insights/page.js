'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

function AnimateIn({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const categoryColors = {
  AI: 'text-[#7C3AED] bg-[#7C3AED]/10',
  Cloud: 'text-[#00E5FF] bg-[#00E5FF]/10',
  DevOps: 'text-green-400 bg-green-400/10',
  Travel: 'text-orange-400 bg-orange-400/10',
  Data: 'text-blue-400 bg-blue-400/10',
  Education: 'text-pink-400 bg-pink-400/10',
};

export default function InsightsPage() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    fetch('/api/blogs')
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setBlogs(data.data);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const categories = ['All', ...new Set(blogs.map((b) => b.category))];
  const filtered = filter === 'All' ? blogs : blogs.filter((b) => b.category === filter);

  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="pt-32 pb-16 relative">
        <div className="absolute inset-0 hero-grid" />
        <div className="absolute top-0 left-0 w-[600px] h-[300px] bg-[#00E5FF]/[0.04] rounded-full blur-[120px]" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <AnimateIn>
            <p className="text-sm font-semibold text-[#00E5FF] uppercase tracking-widest mb-4">Insights</p>
            <h1 className="text-5xl lg:text-7xl font-bold max-w-3xl">
              Latest <span className="gradient-text">Thinking</span>
            </h1>
            <p className="mt-6 text-lg text-[#A1A1AA] max-w-xl">
              Perspectives on technology, AI, and digital transformation from our team of experts.
            </p>
          </AnimateIn>
        </div>
      </section>

      {/* Filter + Blog Grid */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6">
          {/* Filter */}
          <AnimateIn>
            <div className="flex flex-wrap gap-2 mb-12">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`text-sm px-4 py-2 rounded-full transition-colors ${
                    filter === cat
                      ? 'bg-[#00E5FF] text-black font-semibold'
                      : 'bg-[#111111] text-[#A1A1AA] hover:text-white border border-[#222222]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </AnimateIn>

          {/* Blog Cards */}
          {loading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="glow-card rounded-xl p-8 animate-pulse">
                  <div className="h-4 bg-[#222222] rounded w-16 mb-4" />
                  <div className="h-6 bg-[#222222] rounded w-full mb-2" />
                  <div className="h-6 bg-[#222222] rounded w-3/4 mb-4" />
                  <div className="h-4 bg-[#222222] rounded w-full mb-2" />
                  <div className="h-4 bg-[#222222] rounded w-2/3" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((blog, i) => (
                <AnimateIn key={blog.id} delay={i * 0.08}>
                  <motion.div
                    whileHover={{ y: -4 }}
                    className="glow-card rounded-xl p-8 h-full flex flex-col"
                  >
                    <span className={`text-xs font-semibold uppercase tracking-wider px-2 py-1 rounded-full w-fit ${categoryColors[blog.category] || 'text-[#A1A1AA] bg-[#222222]'}`}>
                      {blog.category}
                    </span>
                    <h3 className="text-xl font-bold mt-4 mb-3 flex-1">{blog.title}</h3>
                    <p className="text-sm text-[#A1A1AA] leading-relaxed mb-4">{blog.excerpt}</p>
                    <div className="flex items-center justify-between text-sm text-[#A1A1AA]">
                      <span>{blog.readTime}</span>
                      <span>{blog.author}</span>
                    </div>
                  </motion.div>
                </AnimateIn>
              ))}
            </div>
          )}

          {!loading && filtered.length === 0 && (
            <div className="text-center py-16">
              <p className="text-[#A1A1AA]">No articles found for this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-24 border-t border-[#222222]">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <AnimateIn>
            <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
            <p className="text-[#A1A1AA] mb-8">Get our latest insights delivered to your inbox.</p>
            <Link href="/contact">
              <Button size="lg" className="bg-[#00E5FF] text-black hover:bg-[#00E5FF]/90 font-semibold px-8 h-12">
                Subscribe <ArrowRight className="ml-2" size={18} />
              </Button>
            </Link>
          </AnimateIn>
        </div>
      </section>
    </div>
  );
}
