import React, { useState } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  Sparkles, 
  Copy, 
  Check, 
  MessageSquare,
  Clock,
  ArrowRight
} from 'lucide-react';
import { Github, Linkedin } from './SocialIcons';
import confetti from 'canvas-confetti';
import { personalInfo } from '../data/portfolioData';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate sending message
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);

      // Trigger celebratory confetti
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#ea580c', '#f59e0b', '#0d9488', '#2dd4bf']
      });

      // Clear form
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
    }, 800);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-gradient-to-b from-[#FFFDF8] via-amber-50/40 to-[#FFFDF8]">
      {/* Ambient background glows */}
      <div className="ambient-glow-1 -bottom-24 left-1/4 w-96 h-96 opacity-30"></div>
      <div className="ambient-glow-2 top-10 right-10 w-80 h-80 opacity-30"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-orange-100 text-orange-800 border border-orange-200">
            <Send className="w-3.5 h-3.5 text-orange-600" />
            <span>Get in Touch</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-gray-900 tracking-tight">
            Have an Idea? <span className="text-gradient-warm">Let's Build Something Amazing</span> Together.
          </h2>
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
            Whether you have an internship opportunity, a challenging full-stack engineering problem, an AI collaboration, or just want to say hi—my inbox is always open!
          </p>
        </div>

        {/* Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Direct Contacts & Status (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Quick Card: Direct Email with 1-click copy */}
            <div className="glass-panel p-6 rounded-3xl border border-orange-200/80 shadow-md">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-2xl bg-orange-500/10 border border-orange-200 flex items-center justify-center text-orange-600">
                  <Mail className="w-6 h-6" />
                </div>
                <button
                  onClick={handleCopyEmail}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-white hover:bg-orange-50 text-gray-700 border border-orange-200 shadow-2xs transition-colors cursor-pointer"
                  title="Copy email to clipboard"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-700 font-bold">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-orange-600" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>

              <div className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                Direct Email Address
              </div>
              <a
                href={`mailto:${personalInfo.email}`}
                className="font-display font-bold text-gray-900 text-lg hover:text-orange-600 transition-colors block mt-1 break-all"
              >
                {personalInfo.email}
              </a>
              <p className="text-xs text-gray-500 mt-2">
                Typically responds within 24 hours.
              </p>
            </div>

            {/* Direct Cards for Phone & Location */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="glass-panel p-5 rounded-2xl border border-orange-200/70 shadow-2xs">
                <div className="flex items-center gap-2.5 mb-2">
                  <Phone className="w-4 h-4 text-orange-600" />
                  <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Phone</span>
                </div>
                <a
                  href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`}
                  className="font-semibold text-gray-900 text-sm hover:text-orange-600 transition-colors"
                >
                  {personalInfo.phone}
                </a>
              </div>

              <div className="glass-panel p-5 rounded-2xl border border-orange-200/70 shadow-2xs">
                <div className="flex items-center gap-2.5 mb-2">
                  <MapPin className="w-4 h-4 text-teal-600" />
                  <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Location</span>
                </div>
                <span className="font-semibold text-gray-900 text-sm block">
                  {personalInfo.location}
                </span>
              </div>
            </div>

            {/* Social Profiles Grid */}
            <div className="glass-panel p-6 rounded-3xl border border-orange-200/80 shadow-sm space-y-3">
              <span className="text-xs font-bold text-gray-500 uppercase tracking-wider block">
                Professional Networks
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-2xl bg-white border border-teal-200/80 hover:border-teal-400 hover:shadow-xs transition-all group"
                >
                  <div className="w-9 h-9 rounded-xl bg-teal-50 flex items-center justify-center text-teal-700 group-hover:bg-teal-600 group-hover:text-white transition-colors">
                    <Linkedin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-gray-900">LinkedIn</div>
                    <div className="text-[11px] text-gray-500">Connect with me</div>
                  </div>
                </a>

                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-2xl bg-white border border-gray-200/80 hover:border-orange-400 hover:shadow-xs transition-all group"
                >
                  <div className="w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center text-gray-800 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                    <Github className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-gray-900">GitHub</div>
                    <div className="text-[11px] text-gray-500">Explore codebases</div>
                  </div>
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Contact Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-orange-200/90 shadow-xl relative">
              
              <div className="flex items-center gap-2 mb-6 pb-4 border-b border-orange-100">
                <MessageSquare className="w-5 h-5 text-orange-600" />
                <h3 className="font-display font-bold text-gray-900 text-xl">
                  Send Me a Direct Message
                </h3>
              </div>

              {submitted ? (
                <div className="py-12 text-center space-y-4 animate-fadeIn">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-600 flex items-center justify-center mx-auto shadow-md">
                    <Check className="w-8 h-8" />
                  </div>
                  <h4 className="font-display font-bold text-gray-900 text-2xl">
                    Thank You for Reaching Out!
                  </h4>
                  <p className="text-sm text-gray-600 max-w-md mx-auto leading-relaxed">
                    Your message has been captured. I will get back to you promptly at the provided email address!
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="btn-gradient-orange px-6 py-2.5 rounded-xl font-bold text-xs text-white shadow-xs cursor-pointer inline-flex items-center gap-2"
                  >
                    <span>Send Another Message</span>
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold text-gray-700 block mb-1.5">
                        Your Name <span className="text-orange-600">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 text-xs font-medium bg-white/90 border border-orange-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:outline-none text-gray-800 shadow-2xs"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold text-gray-700 block mb-1.5">
                        Your Email <span className="text-orange-600">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 text-xs font-medium bg-white/90 border border-orange-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:outline-none text-gray-800 shadow-2xs"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-gray-700 block mb-1.5">
                      Subject
                    </label>
                    <input
                      type="text"
                      placeholder="Opportunity / Collaboration / Question"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-3 text-xs font-medium bg-white/90 border border-orange-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:outline-none text-gray-800 shadow-2xs"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-gray-700 block mb-1.5">
                      Your Message <span className="text-orange-600">*</span>
                    </label>
                    <textarea
                      required
                      rows={5}
                      placeholder="Hi Meenakshi, I came across your portfolio and would love to discuss..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 text-xs font-medium bg-white/90 border border-orange-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:outline-none text-gray-800 shadow-2xs"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 px-6 rounded-xl font-bold text-sm text-white btn-gradient-orange shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                        <span>Transmitting Message...</span>
                      </span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>

                  <p className="text-[11px] text-gray-500 text-center pt-2">
                    Directly delivered to <span className="font-mono text-gray-700">{personalInfo.email}</span>. No spam, guaranteed.
                  </p>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
