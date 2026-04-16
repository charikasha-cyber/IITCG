'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

function FadeIn({ children, delay = 0, className = '' }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-50px' }} transition={{ duration: 0.5, delay }} className={className}>{children}</motion.div>
  );
}

const categoryColors = { AI: 'text-[#0066FF] bg-[#0066FF]/10', Cloud: 'text-sky-600 bg-sky-100', DevOps: 'text-green-600 bg-green-100', Travel: 'text-orange-600 bg-orange-100', Data: 'text-purple-600 bg-purple-100', Education: 'text-pink-600 bg-pink-100' };

export default function InsightsPage() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    fetch('/api/blogs').then(r => r.json()).then(data => { if (data.success) setBlogs(data.data); }).catch(console.error).finally(() => setLoading(false));
  }, []);

  const categories = ['All', ...new Set(blogs.map(b => b.category))];
  const filtered = filter === 'All' ? blogs : blogs.filter(b => b.category === filter);

  return (
    <div>
      <section className="pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn>
            <p className="text-sm font-semibold text-[#0066FF] uppercase tracking-widest mb-4">Insights</p>
            <h1 className="text-5xl lg:text-6xl font-bold text-[#0A2540]">Latest Thinking</h1>
            <p className="mt-4 text-lg text-[#6B7280] max-w-xl">Perspectives on technology, AI, and digital transformation.</p>
          </FadeIn>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn>
            <div className="flex flex-wrap gap-2 mb-10">
              {categories.map(cat => (
                <button key={cat} onClick={() => setFilter(cat)} className={`text-sm px-4 py-2 rounded-full transition-colors font-medium ${
                  filter === cat ? 'bg-[#0066FF] text-white' : 'bg-[#F7F9FC] text-[#6B7280] hover:text-[#0A2540] border border-[#E5E7EB]'
                }`}>{cat}</button>
              ))}
            </div>
          </FadeIn>
          {loading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1,2,3].map(i => (<div key={i} className="bg-[#F7F9FC] rounded-xl p-8 animate-pulse"><div className="h-4 bg-[#E5E7EB] rounded w-16 mb-4"/><div className="h-6 bg-[#E5E7EB] rounded w-full mb-2"/><div className="h-4 bg-[#E5E7EB] rounded w-2/3"/></div>))}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((blog, i) => (
                <FadeIn key={blog.id} delay={i * 0.05}>
                  <div className="bg-white rounded-xl border border-[#E5E7EB] p-8 shadow-sm hover:shadow-md transition-shadow h-full flex flex-col">
                    <span className={`text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full w-fit ${categoryColors[blog.category] || 'text-[#6B7280] bg-[#F7F9FC]'}`}>{blog.category}</span>
                    <h3 className="text-lg font-bold text-[#0A2540] mt-4 mb-3 flex-1">{blog.title}</h3>
                    <p className="text-sm text-[#6B7280] leading-relaxed mb-4">{blog.excerpt}</p>
                    <div className="flex items-center justify-between text-sm text-[#6B7280]">
                      <span>{blog.readTime}</span><span>{blog.author}</span>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-20 border-t border-[#E5E7EB]">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <FadeIn>
            <h2 className="text-3xl font-bold text-[#0A2540] mb-4">Stay Updated</h2>
            <p className="text-[#6B7280] mb-8">Get our latest insights delivered to your inbox.</p>
            <Link href="/contact"><Button size="lg" className="bg-[#0066FF] text-white hover:bg-[#0055DD] font-semibold px-8 h-12">Subscribe <ArrowRight className="ml-2" size={18} /></Button></Link>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
