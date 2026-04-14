'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, MapPin, Phone, CheckCircle2, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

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

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', company: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) {
        setSuccess(true);
        setForm({ name: '', email: '', company: '', message: '' });
      } else {
        setError(data.error || 'Something went wrong');
      }
    } catch (err) {
      setError('Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="pt-32 pb-16 relative">
        <div className="absolute inset-0 hero-grid" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#00E5FF]/[0.04] rounded-full blur-[120px]" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <AnimateIn>
            <p className="text-sm font-semibold text-[#00E5FF] uppercase tracking-widest mb-4">Contact</p>
            <h1 className="text-5xl lg:text-7xl font-bold">Let&apos;s Talk</h1>
            <p className="mt-6 text-lg text-[#A1A1AA] max-w-xl">
              Ready to start your next project? Get in touch and let&apos;s discuss how we can help.
            </p>
          </AnimateIn>
        </div>
      </section>

      {/* Contact Form + Info */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-5 gap-16">
            {/* Form */}
            <AnimateIn className="lg:col-span-3">
              {success ? (
                <div className="glow-card rounded-xl p-12 text-center">
                  <CheckCircle2 size={48} className="text-[#00E5FF] mx-auto mb-6" />
                  <h3 className="text-2xl font-bold mb-3">Message Sent!</h3>
                  <p className="text-[#A1A1AA]">We&apos;ll get back to you within 24 hours.</p>
                  <Button
                    className="mt-6 bg-[#00E5FF] text-black hover:bg-[#00E5FF]/90"
                    onClick={() => setSuccess(false)}
                  >
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="glow-card rounded-xl p-8 lg:p-10">
                  <h2 className="text-2xl font-bold mb-8">Send us a message</h2>
                  <div className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="name" className="text-sm text-[#A1A1AA] mb-2 block">Name *</Label>
                        <Input
                          id="name"
                          required
                          placeholder="John Doe"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          className="bg-[#0A0A0A] border-[#222222] text-white placeholder:text-[#555] focus:border-[#00E5FF] h-12"
                        />
                      </div>
                      <div>
                        <Label htmlFor="email" className="text-sm text-[#A1A1AA] mb-2 block">Email *</Label>
                        <Input
                          id="email"
                          type="email"
                          required
                          placeholder="john@company.com"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          className="bg-[#0A0A0A] border-[#222222] text-white placeholder:text-[#555] focus:border-[#00E5FF] h-12"
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="company" className="text-sm text-[#A1A1AA] mb-2 block">Company</Label>
                      <Input
                        id="company"
                        placeholder="Company name"
                        value={form.company}
                        onChange={(e) => setForm({ ...form, company: e.target.value })}
                        className="bg-[#0A0A0A] border-[#222222] text-white placeholder:text-[#555] focus:border-[#00E5FF] h-12"
                      />
                    </div>
                    <div>
                      <Label htmlFor="message" className="text-sm text-[#A1A1AA] mb-2 block">Message *</Label>
                      <Textarea
                        id="message"
                        required
                        rows={5}
                        placeholder="Tell us about your project..."
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        className="bg-[#0A0A0A] border-[#222222] text-white placeholder:text-[#555] focus:border-[#00E5FF] resize-none"
                      />
                    </div>
                    {error && <p className="text-red-400 text-sm">{error}</p>}
                    <Button
                      type="submit"
                      disabled={loading}
                      size="lg"
                      className="w-full bg-[#00E5FF] text-black hover:bg-[#00E5FF]/90 font-semibold h-12"
                    >
                      {loading ? 'Sending...' : 'Send Message'}
                      <Send className="ml-2" size={18} />
                    </Button>
                  </div>
                </form>
              )}
            </AnimateIn>

            {/* Contact Info */}
            <AnimateIn delay={0.2} className="lg:col-span-2">
              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-bold mb-6">Get in touch</h3>
                  <div className="space-y-6">
                    <div className="flex gap-4">
                      <div className="w-10 h-10 rounded-lg bg-[#00E5FF]/10 flex items-center justify-center shrink-0">
                        <Mail size={18} className="text-[#00E5FF]" />
                      </div>
                      <div>
                        <p className="text-sm text-[#A1A1AA]">Email</p>
                        <p className="font-medium">info@iitcg.com</p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="w-10 h-10 rounded-lg bg-[#00E5FF]/10 flex items-center justify-center shrink-0">
                        <Phone size={18} className="text-[#00E5FF]" />
                      </div>
                      <div>
                        <p className="text-sm text-[#A1A1AA]">Phone</p>
                        <p className="font-medium">+1 (555) 123-4567</p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="w-10 h-10 rounded-lg bg-[#00E5FF]/10 flex items-center justify-center shrink-0">
                        <MapPin size={18} className="text-[#00E5FF]" />
                      </div>
                      <div>
                        <p className="text-sm text-[#A1A1AA]">Office</p>
                        <p className="font-medium">Global Offices</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="glow-card rounded-xl p-8">
                  <h4 className="font-semibold mb-3">Book a Strategy Call</h4>
                  <p className="text-sm text-[#A1A1AA] mb-6">
                    Schedule a free 30-minute consultation to discuss your technology needs.
                  </p>
                  <Button className="w-full bg-[#7C3AED] hover:bg-[#7C3AED]/90 text-white font-semibold">
                    Schedule Call
                    <ArrowRight className="ml-2" size={16} />
                  </Button>
                </div>
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>
    </div>
  );
}
