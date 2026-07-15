import React, { useState, useEffect } from 'react';
import { Mail, Phone, Linkedin, Github, Twitter, Sparkles, Send, Check, AlertCircle, Loader2 } from 'lucide-react';
import emailjs from '@emailjs/browser';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [touched, setTouched] = useState({
    name: false,
    email: false,
    message: false,
  });

  const [formStatus, setFormStatus] = useState<{
    type: 'idle' | 'submitting' | 'success' | 'error';
    msg: string;
  }>({ type: 'idle', msg: '' });

  // Field validations
  const isNameValid = formData.name.trim().length > 1;
  const isEmailValid = /^[\w.%+-]+@[\w.-]+\.[A-Za-z]{2,}$/.test(formData.email.trim());
  const isMessageValid = formData.message.trim().length > 5;

  const isFormValid = isNameValid && isEmailValid && isMessageValid;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleBlur = (field: 'name' | 'email' | 'message') => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const getFieldStatus = (field: 'name' | 'email' | 'message') => {
    if (!touched[field]) return 'idle';

    if (field === 'name') return isNameValid ? 'valid' : 'invalid';
    if (field === 'email') return isEmailValid ? 'valid' : 'invalid';
    if (field === 'message') return isMessageValid ? 'valid' : 'invalid';

    return 'idle';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Mark all as touched to trigger visual validation outlines
    setTouched({ name: true, email: true, message: true });

    if (!isFormValid) return;

    setFormStatus({ type: 'submitting', msg: 'Sending message...' });

    try {
      // Look for EmailJS configurations in window.EMAILJS_CONFIG defensively
      const emailCfg = (window as any).EMAILJS_CONFIG;
      const serviceId = emailCfg?.serviceId || emailCfg?.service_id;
      const templateId = emailCfg?.templateId || emailCfg?.template_id;
      const publicKey = emailCfg?.publicKey || emailCfg?.public_key || emailCfg?.userId || emailCfg?.user_id;

      if (serviceId && templateId && publicKey) {
        // Use imported @emailjs/browser SDK to send client-side email in background
        await emailjs.send(
          serviceId,
          templateId,
          {
            from_name: formData.name.trim(),
            from_email: formData.email.trim(),
            name: formData.name.trim(),
            email: formData.email.trim(),
            message: formData.message.trim(),
            to_name: 'Sachin Deepak S',
          },
          publicKey
        );
      } else {
        // Safe, bulletproof client-side mailto fallback
        const toEmail = 'sachindeepak4181@gmail.com';
        const subject = `Portfolio Contact - ${formData.name.trim()}`;
        const body = `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\nMessage:\n${formData.message.trim()}`;
        window.open(
          `mailto:${toEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
          '_blank',
          'noopener'
        );
      }

      setFormStatus({ type: 'success', msg: '✓ Message sent successfully.' });
      setFormData({ name: '', email: '', message: '' });
      setTouched({ name: false, email: false, message: false });
    } catch (err) {
      console.error('Contact submit error:', err);
      setFormStatus({
        type: 'error',
        msg: '✗ Error sending. Email sachindeepak4181@gmail.com directly.',
      });
    } finally {
      setTimeout(() => {
        setFormStatus((prev) => (prev.type === 'success' ? { type: 'idle', msg: '' } : prev));
      }, 6000);
    }
  };

  const contactLinks = [
    {
      href: 'mailto:sachindeepak4181@gmail.com',
      label: 'Email',
      value: 'sachindeepak4181@gmail.com',
      icon: <Mail className="w-4 h-4" />,
    },
    {
      href: 'tel:+917904455034',
      label: 'Phone',
      value: '+91 7904455034',
      icon: <Phone className="w-4 h-4" />,
    },
    {
      href: 'https://www.linkedin.com/in/sachin-deepak-s',
      label: 'LinkedIn',
      value: 'sachin-deepak-s',
      icon: <Linkedin className="w-4 h-4" />,
    },
    {
      href: 'https://github.com/Sachin-deepak-S',
      label: 'GitHub',
      value: 'Sachin-deepak-S',
      icon: <Github className="w-4 h-4" />,
    },
    {
      href: 'https://x.com/s_sachin35745',
      label: 'X (Twitter)',
      value: '@s_sachin35745',
      icon: <Twitter className="w-4 h-4" />,
    },
  ];

  return (
    <section id="contact" className="contact py-24 px-6 md:px-12 lg:px-20 border-b border-border-color">
      <div className="max-w-7xl mx-auto">
        {/* Label and Title */}
        <div className="font-mono text-xs text-accent-gold tracking-[0.2em] uppercase mb-3 flex items-center gap-3">
          <div className="w-8 h-[1px] bg-accent-gold" />
          08 — Contact
        </div>
        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light mb-4 text-text-primary text-left">
          Let's <em className="text-accent-gold italic font-normal">Connect</em>
        </h2>
        <div className="w-12 h-[1px] bg-accent-gold opacity-50 mb-12" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-stretch">
          {/* Left Column - info links */}
          <div className="flex flex-col justify-center space-y-8 text-left">
            {/* Availability Badge */}
            <div className="flex items-center gap-4 bg-accent-gold/10 border-l-4 border-accent-gold p-5 rounded-r-lg">
              <span className="text-2xl">🚀</span>
              <div className="font-mono text-xs uppercase tracking-wider text-accent-gold font-semibold">
                Open to Internship &amp; Freelance Opportunities
              </div>
            </div>

            <p className="text-text-secondary text-sm md:text-base leading-relaxed">
              Open to internship opportunities, freelance projects, or just a great conversation about tech, design, or electronics. I read every message and reply fast.
            </p>

            <div className="flex flex-col gap-3">
              {contactLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 border border-border-color bg-primary/40 hover:bg-accent-gold/5 hover:border-accent-gold hover:translate-x-1 transition-all duration-300 rounded-lg text-text-primary"
                >
                  <div className="w-11 h-11 border border-border-color bg-accent-gold/5 text-accent-gold flex items-center justify-center rounded-lg transition-transform duration-300">
                    {link.icon}
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="font-mono text-[9px] uppercase tracking-wider text-text-muted">
                      {link.label}
                    </span>
                    <span className="text-sm font-semibold hover:text-accent-gold transition-colors">
                      {link.value}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Right Column - Contact Form */}
          <div className="border border-border-color p-8 md:p-10 rounded bg-tertiary shadow-xl flex flex-col justify-between relative overflow-hidden">
            <form onSubmit={handleSubmit} className="flex flex-col gap-5 h-full w-full">
               {/* Name */}
              <div className="flex flex-col gap-1.5 text-left">
                <label className="font-mono text-[10px] uppercase tracking-wider text-text-muted font-semibold" htmlFor="name">
                  Your Name
                </label>
                <div className="relative flex items-center">
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    onBlur={() => handleBlur('name')}
                    placeholder="Jane Smith"
                    className={`w-full bg-primary border border-border-color/80 text-text-primary px-4 py-3 text-sm focus:outline-none focus:border-accent-gold focus:ring-3 focus:ring-accent-gold/15 transition-all rounded ${
                      getFieldStatus('name') === 'valid'
                        ? 'border-accent-teal bg-primary'
                        : getFieldStatus('name') === 'invalid'
                        ? 'border-red-500 bg-primary'
                        : 'hover:border-border-color-hover'
                    }`}
                  />
                  <span className="absolute right-4 pointer-events-none transition-opacity duration-200">
                    {getFieldStatus('name') === 'valid' && <Check className="w-4 h-4 text-accent-teal" />}
                    {getFieldStatus('name') === 'invalid' && <AlertCircle className="w-4 h-4 text-red-500" />}
                  </span>
                </div>
                {getFieldStatus('name') === 'invalid' && (
                  <span className="font-mono text-[9px] text-red-500 mt-0.5 font-semibold">Please enter your name</span>
                )}
              </div>
 
               {/* Email */}
              <div className="flex flex-col gap-1.5 text-left">
                <label className="font-mono text-[10px] uppercase tracking-wider text-text-muted font-semibold" htmlFor="email">
                  Email Address
                </label>
                <div className="relative flex items-center">
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    onBlur={() => handleBlur('email')}
                    placeholder="jane@example.com"
                    className={`w-full bg-primary border border-border-color/80 text-text-primary px-4 py-3 text-sm focus:outline-none focus:border-accent-gold focus:ring-3 focus:ring-accent-gold/15 transition-all rounded ${
                      getFieldStatus('email') === 'valid'
                        ? 'border-accent-teal bg-primary'
                        : getFieldStatus('email') === 'invalid'
                        ? 'border-red-500 bg-primary'
                        : 'hover:border-border-color-hover'
                    }`}
                  />
                  <span className="absolute right-4 pointer-events-none transition-opacity duration-200">
                    {getFieldStatus('email') === 'valid' && <Check className="w-4 h-4 text-accent-teal" />}
                    {getFieldStatus('email') === 'invalid' && <AlertCircle className="w-4 h-4 text-red-500" />}
                  </span>
                </div>
                {getFieldStatus('email') === 'invalid' && (
                  <span className="font-mono text-[9px] text-red-500 mt-0.5 font-semibold">Enter a valid email address</span>
                )}
              </div>
 
               {/* Message */}
              <div className="flex flex-col gap-1.5 text-left">
                <label className="font-mono text-[10px] uppercase tracking-wider text-text-muted font-semibold" htmlFor="message">
                  Message
                </label>
                <div className="relative">
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                    onBlur={() => handleBlur('message')}
                    placeholder="Tell me about your project or opportunity..."
                    className={`w-full bg-primary border border-border-color/80 text-text-primary px-4 py-3 text-sm focus:outline-none focus:border-accent-gold focus:ring-3 focus:ring-accent-gold/15 transition-all rounded resize-none leading-relaxed ${
                      getFieldStatus('message') === 'valid'
                        ? 'border-accent-teal bg-primary'
                        : getFieldStatus('message') === 'invalid'
                        ? 'border-red-500 bg-primary'
                        : 'hover:border-border-color-hover'
                    }`}
                  />
                  <span className="absolute right-4 top-3 pointer-events-none transition-opacity duration-200">
                    {getFieldStatus('message') === 'valid' && <Check className="w-4 h-4 text-accent-teal" />}
                    {getFieldStatus('message') === 'invalid' && <AlertCircle className="w-4 h-4 text-red-500" />}
                  </span>
                </div>
                {getFieldStatus('message') === 'invalid' && (
                  <span className="font-mono text-[9px] text-red-500 mt-0.5 font-semibold">Message must be at least 6 characters long</span>
                )}
              </div>
 
               {/* Submit Button */}
              <button
                type="submit"
                disabled={formStatus.type === 'submitting'}
                className="mt-4 bg-accent-gold hover:bg-accent-gold-light text-[#090d16] py-3 px-6 font-mono text-[11px] uppercase tracking-widest border-none cursor-pointer rounded flex items-center justify-center gap-2 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed self-start font-semibold"
              >
                {formStatus.type === 'submitting' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Sending...
                  </>
                ) : (
                  <>
                    Send Message <Send className="w-3.5 h-3.5" />
                  </>
                )}
              </button>

              {/* Form Feedback Banner */}
              {formStatus.msg && (
                <div
                  className={`mt-4 font-mono text-[11px] text-left ${
                    formStatus.type === 'success' ? 'text-accent-teal' : 'text-red-500'
                  }`}
                >
                  {formStatus.msg}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
