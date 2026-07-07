import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Send, CheckCircle, MapPin, Phone, Mail, Clock } from 'lucide-react';
import { ContactMessage } from '../types';

export default function ContactForm() {
  const [formData, setFormData] = useState<ContactMessage>({
    name: '',
    email: '',
    phone: '',
    subject: 'Wholesale Inquiry',
    message: ''
  });
  
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    // Simulate API Submission
    setSubmitted(true);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: 'Wholesale Inquiry',
      message: ''
    });
    setSubmitted(false);
  };

  return (
    <div className="pt-20 min-h-screen pb-24">
      {/* Page Header */}
      <section className="bg-surface-container-low border-b border-outline-variant py-16 px-6 md:px-16 text-center relative overflow-hidden">
        <div className="texture-overlay absolute inset-0"></div>
        <div className="max-w-3xl mx-auto relative z-10 space-y-4">
          <span className="text-xs font-bold tracking-widest text-secondary uppercase bg-secondary-container px-3 py-1 rounded-full text-on-secondary-container">Get In Touch</span>
          <h1 className="font-serif text-3xl md:text-5xl font-semibold text-primary">Contact Our Gefersa Facility</h1>
          <p className="font-sans text-base text-on-surface-variant max-w-xl mx-auto leading-relaxed">
            Have wholesale inquiries, custom roasting requests, or wish to arrange a guided tour in Oromia? Reach out and our team will get back to you promptly.
          </p>
        </div>
      </section>

      {/* Contact Content Grid */}
      <section className="max-w-7xl mx-auto px-6 md:px-16 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Form Side */}
          <div className="lg:col-span-7 bg-surface-container-low rounded-3xl p-8 md:p-12 border border-outline-variant shadow-sm relative">
            <div className="texture-overlay absolute inset-0 rounded-3xl"></div>
            
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                <h3 className="font-serif text-2xl text-primary font-semibold">Send Us A Message</h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-on-surface-variant block uppercase tracking-wider">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Abebe Kebede"
                      className="w-full bg-surface border border-outline-variant rounded-xl p-3.5 text-sm text-primary placeholder-outline focus:ring-1 focus:ring-secondary focus:border-secondary outline-none transition"
                    />
                  </div>
                  
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-on-surface-variant block uppercase tracking-wider">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. abebe@gmail.com"
                      className="w-full bg-surface border border-outline-variant rounded-xl p-3.5 text-sm text-primary placeholder-outline focus:ring-1 focus:ring-secondary focus:border-secondary outline-none transition"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-on-surface-variant block uppercase tracking-wider">Phone Number</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="e.g. +251 911 251 346"
                      className="w-full bg-surface border border-outline-variant rounded-xl p-3.5 text-sm text-primary placeholder-outline focus:ring-1 focus:ring-secondary focus:border-secondary outline-none transition"
                    />
                  </div>
                  
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-on-surface-variant block uppercase tracking-wider">Subject</label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full bg-surface border border-outline-variant rounded-xl p-3.5 text-sm text-primary font-medium focus:ring-1 focus:ring-secondary focus:border-secondary outline-none transition"
                    >
                      <option value="Wholesale Inquiry">Wholesale Inquiry</option>
                      <option value="Facility Tour Booking">Facility Tour Booking</option>
                      <option value="Feedback & Suggestions">Feedback &amp; Suggestions</option>
                      <option value="General Question">General Question</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-on-surface-variant block uppercase tracking-wider">Your Message *</label>
                  <textarea
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Describe how we can support you..."
                    className="w-full bg-surface border border-outline-variant rounded-xl p-3.5 text-sm text-primary placeholder-outline focus:ring-1 focus:ring-secondary focus:border-secondary outline-none transition"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-secondary hover:bg-tertiary text-white rounded-xl font-sans font-semibold text-sm transition-all duration-200 flex items-center justify-center gap-2 shadow"
                >
                  <Send className="w-4 h-4" /> Send Inquiry
                </button>
              </form>
            ) : (
              <motion.div 
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12 px-6 space-y-6 relative z-10"
              >
                <div className="w-16 h-16 bg-secondary-container text-on-secondary-container rounded-full flex items-center justify-center mx-auto shadow-md">
                  <CheckCircle className="w-10 h-10 text-secondary" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-serif text-2xl text-primary font-bold">Inquiry Transmitted</h3>
                  <p className="font-sans text-sm text-on-surface-variant leading-relaxed max-w-md mx-auto">
                    Thank you, <strong className="text-primary">{formData.name}</strong>. Your message regarding <strong>{formData.subject}</strong> has been logged directly into Eden’s Gefersa communication channel. Our Oromia liaison will call or email you within 24 business hours.
                  </p>
                </div>
                <button
                  onClick={handleReset}
                  className="px-6 py-2.5 border border-outline hover:bg-surface-container text-primary rounded-lg font-semibold text-xs uppercase tracking-wider transition"
                >
                  Submit Another Inquiry
                </button>
              </motion.div>
            )}
          </div>

          {/* Details & Map Side */}
          <div className="lg:col-span-5 space-y-8 flex flex-col justify-between">
            {/* Direct Contacts Info */}
            <div className="bg-surface-container p-8 rounded-3xl border border-outline-variant space-y-6">
              <h3 className="font-serif text-xl text-primary font-bold border-b border-outline-variant pb-4">Our Contacts</h3>
              
              <div className="space-y-4">
                <div className="flex gap-4">
                  <MapPin className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-primary tracking-wide uppercase">Location</h4>
                    <p className="text-sm text-on-surface-variant">Gefersa Hills, Oromia, Ethiopia</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Phone className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-primary tracking-wide uppercase">Telephones</h4>
                    <p className="text-sm text-on-surface-variant">0911251346 / 0930105515</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Mail className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-primary tracking-wide uppercase">Email Address</h4>
                    <p className="text-sm text-on-surface-variant">info@edencoffeepeanut.com</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Clock className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-primary tracking-wide uppercase">Business Hours</h4>
                    <p className="text-sm text-on-surface-variant">Mon - Sat: 8:00 AM - 6:00 PM (EAT)</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Stylized Gefersa Map */}
            <div className="rounded-3xl overflow-hidden border border-outline-variant shadow-md h-64 grayscale hover:grayscale-0 transition-all duration-700 relative group">
              <img 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                alt="Gefersa, Oromia map with Eden facility marked" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAHw1XEXG5RLRQQk-YD8ADkQ6G-YZhzrhc2SQ9QesT1PnEDsc1sbVD74GcpInXfkUc3sltcSLJS5PoDuQ4UDpIdbJ1KYZZQQwpxsZ3yfJzqs4LaPQzWI_YS73jLcqzgU-gYfpBV2hM-laT55kzGGkx2DLTlZj42HvtxrWNxxxBcbeORPKS08UEr0f8jZNOxH50IvcpiwriPeKHIUjy-JBW5c5I9VTJP6fV5U6yabtD5ZdkOD_wa3Fwk"
              />
              <div className="absolute inset-0 bg-black/15 group-hover:bg-transparent transition-colors"></div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
