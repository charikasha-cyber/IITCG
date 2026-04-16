'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, MapPin, Phone, CheckCircle2, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

function FadeIn({ children, delay = 0, className = '' }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-50px' }} transition={{ duration: 0.5, delay }} className={className}>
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
    setLoading(true); setError('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) { setSuccess(true); setForm({ name: '', email: '', company: '', message: '' }); }
      else setError(data.error || 'Something went wrong');
    } catch (err) { setError('Failed to send. Please try again.'); }
    finally { setLoading(false); }
  };

  return (
    <div>
      <section className="pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn>
            <p className="text-sm font-semibold text-[#0066FF] uppercase tracking-widest mb-4">Contact</p>
            <h1 className="text-5xl lg:text-6xl font-bold text-[#0A2540]">Let&apos;s Talk</h1>
            <p className="mt-4 text-lg text-[#6B7280] max-w-xl">Ready to start your next project? Get in touch and we&apos;ll respond within 24 hours.</p>
          </FadeIn>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-5 gap-16">
            <FadeIn className="lg:col-span-3">
              {success ? (
                <div className="bg-white rounded-xl border border-[#E5E7EB] p-12 text-center shadow-sm">
                  <CheckCircle2 size={48} className="text-[#0066FF] mx-auto mb-6" />
                  <h3 className="text-2xl font-bold text-[#0A2540] mb-3">Message Sent!</h3>
                  <p className="text-[#6B7280]">We&apos;ll get back to you within 24 hours.</p>
                  <Button className="mt-6 bg-[#0066FF] text-white hover:bg-[#0055DD]" onClick={() => setSuccess(false)}>Send Another</Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-[#E5E7EB] p-8 shadow-sm space-y-6">
                  <h2 className="text-2xl font-bold text-[#0A2540] mb-2">Send us a message</h2>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div><Label className="text-sm text-[#6B7280] mb-1.5 block">Name *</Label><Input required placeholder="John Doe" value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="border-[#E5E7EB] h-11" /></div>
                    <div><Label className="text-sm text-[#6B7280] mb-1.5 block">Email *</Label><Input required type="email" placeholder="john@company.com" value={form.email} onChange={e => setForm({...form, email: e.target.value})} className="border-[#E5E7EB] h-11" /></div>
                  </div>
                  <div><Label className="text-sm text-[#6B7280] mb-1.5 block">Company</Label><Input placeholder="Company name" value={form.company} onChange={e => setForm({...form, company: e.target.value})} className="border-[#E5E7EB] h-11" /></div>
                  <div><Label className="text-sm text-[#6B7280] mb-1.5 block">Message *</Label><Textarea required rows={5} placeholder="Tell us about your project..." value={form.message} onChange={e => setForm({...form, message: e.target.value})} className="border-[#E5E7EB] resize-none" /></div>
                  {error && <p className="text-red-500 text-sm">{error}</p>}
                  <Button type="submit" disabled={loading} className="w-full bg-[#0066FF] text-white hover:bg-[#0055DD] font-semibold h-12">
                    {loading ? 'Sending...' : 'Send Message'} <Send className="ml-2" size={16} />
                  </Button>
                </form>
              )}
            </FadeIn>
            <FadeIn delay={0.2} className="lg:col-span-2">
              <div className="space-y-8">
                <div><h3 className="text-xl font-bold text-[#0A2540] mb-6">Get in touch</h3>
                  <div className="space-y-5">
                    {[{ icon: Mail, label: 'Email', value: 'info@iitcg.com' }, { icon: Phone, label: 'Phone', value: '+1 (555) 123-4567' }, { icon: MapPin, label: 'Office', value: 'Global Offices' }].map(item => (
                      <div key={item.label} className="flex gap-4"><div className="w-10 h-10 rounded-lg bg-[#0066FF]/10 flex items-center justify-center shrink-0"><item.icon size={18} className="text-[#0066FF]" /></div><div><p className="text-sm text-[#6B7280]">{item.label}</p><p className="font-medium text-[#0A2540]">{item.value}</p></div></div>
                    ))}
                  </div>
                </div>
                <div className="bg-[#F7F9FC] rounded-xl border border-[#E5E7EB] p-8">
                  <h4 className="font-bold text-[#0A2540] mb-3">Book a Strategy Call</h4>
                  <p className="text-sm text-[#6B7280] mb-5">Schedule a free 30-minute consultation.</p>
                  <Button className="w-full bg-[#0A2540] text-white hover:bg-[#0A2540]/90 font-semibold">Schedule Call <ArrowRight className="ml-2" size={16} /></Button>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </div>
  );
}
