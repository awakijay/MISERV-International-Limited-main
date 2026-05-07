import { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { useForm } from 'react-hook-form';
import { PageHero } from '../components/PageHero';

interface FormData {
  name: string;
  email: string;
  phone: string;
  company: string;
  subject: string;
  message: string;
}

// Simple honeypot and rate limiting for spam prevention
const RATE_LIMIT_KEY = 'miserv_contact_submit';
const RATE_LIMIT_WINDOW = 60000; // 1 minute
const CONTACT_EMAIL = 'info@miservintltd.com';
const contactHeroImage = 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&q=80&w=1800';
const contactPanelImage = 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&q=80&w=1200';

export function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error' | 'rate-limited'>('idle');
  const [countdown, setCountdown] = useState(0);
  
  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>();

  // Check rate limit on mount
  useEffect(() => {
    const lastSubmit = localStorage.getItem(RATE_LIMIT_KEY);
    if (lastSubmit) {
      const timeSinceLastSubmit = Date.now() - parseInt(lastSubmit);
      if (timeSinceLastSubmit < RATE_LIMIT_WINDOW) {
        const remaining = Math.ceil((RATE_LIMIT_WINDOW - timeSinceLastSubmit) / 1000);
        setCountdown(remaining);
        setSubmitStatus('rate-limited');
      }
    }
  }, []);

  // Countdown timer
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown(countdown - 1);
        if (countdown === 1) {
          setSubmitStatus('idle');
        }
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  const onSubmit = async (data: FormData) => {
    // Check rate limit
    const lastSubmit = localStorage.getItem(RATE_LIMIT_KEY);
    if (lastSubmit) {
      const timeSinceLastSubmit = Date.now() - parseInt(lastSubmit);
      if (timeSinceLastSubmit < RATE_LIMIT_WINDOW) {
        const remaining = Math.ceil((RATE_LIMIT_WINDOW - timeSinceLastSubmit) / 1000);
        setCountdown(remaining);
        setSubmitStatus('rate-limited');
        return;
      }
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const emailSubject = encodeURIComponent(`Website inquiry: ${data.subject}`);
      const emailBody = encodeURIComponent(
        [
          `Name: ${data.name}`,
          `Email: ${data.email}`,
          `Phone: ${data.phone}`,
          `Company: ${data.company || 'Not provided'}`,
          '',
          'Message:',
          data.message
        ].join('\n')
      );

      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${emailSubject}&body=${emailBody}`;

      localStorage.setItem(RATE_LIMIT_KEY, Date.now().toString());
      setSubmitStatus('success');
      reset();

      setTimeout(() => {
        setSubmitStatus('idle');
      }, 5000);
    } catch (error) {
      console.error('Form submission error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background pt-20 pb-20">
      <PageHero
        kicker="Contact"
        title="Let us talk through the smartest path for your next project."
        copy="Share your requirements with MISERV and we will help you clarify scope, technical needs, procurement priorities, and the next practical step."
        image={contactHeroImage}
        imageAlt="Modern office workspace for client consultations"
      />
      <div className="brand-container">
        <div className="mx-auto max-w-6xl">
          <div className="text-center my-16">
            <span className="section-kicker">Get In Touch</span>
            <h1 className="section-title">
              Get in Touch
            </h1>
            <p className="section-copy mx-auto max-w-3xl">
              Ready to transform your business? Contact us today to discuss your project requirements.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 mb-12">
            <Card className="brand-card brand-card-hover p-6">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <Mail className="text-blue-800" size={24} />
              </div>
              <h3 className="text-lg font-bold text-slate-950 mb-2">Email Us</h3>
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-blue-800 hover:text-sky-700 transition-colors break-all">
                {CONTACT_EMAIL}
              </a>
            </Card>

            <Card className="brand-card brand-card-hover p-6">
              <div className="w-12 h-12 bg-sky-100 rounded-lg flex items-center justify-center mb-4">
                <Phone className="text-sky-700" size={24} />
              </div>
              <h3 className="text-lg font-bold text-slate-950 mb-2">Call Us</h3>
              <a href="tel:+2349019319394" className="text-sky-700 hover:text-blue-900 transition-colors">
                +234 901 931 9394
              </a>
            </Card>

            <Card className="brand-card brand-card-hover p-6">
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                <MapPin className="text-indigo-800" size={24} />
              </div>
              <h3 className="text-lg font-bold text-slate-950 mb-2">Visit Us</h3>
              <p className="text-slate-600">
                Lagos, Abuja & Port Harcourt, Nigeria
              </p>
            </Card>
          </div>

          <Card className="brand-panel overflow-hidden p-0">
            <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
              <div className="relative min-h-80 bg-slate-950">
                <img
                  src={contactPanelImage}
                  alt="Project consultation and client discussion"
                  className="absolute inset-0 h-full w-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white sm:p-8">
                  <p className="text-sm font-semibold uppercase tracking-[0.16em] text-cyan-200">
                    Project Enquiries
                  </p>
                  <h2 className="mt-3 text-2xl font-bold leading-tight">
                    Consulting, engineering, procurement, and energy efficiency support.
                  </h2>
                  <p className="mt-3 text-sm leading-7 text-slate-200">
                    Send the details you have now. The team can help shape the rest.
                  </p>
                </div>
              </div>

              <div className="p-5 sm:p-8 md:p-12">
                <h2 className="text-2xl font-bold text-slate-950 mb-6">Send us a Message</h2>
            
            {/* Status Messages */}
            {submitStatus === 'success' && (
              <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-start gap-3">
                <CheckCircle className="text-green-600 flex-shrink-0 mt-0.5" size={20} />
                <div>
                  <p className="text-green-800 font-semibold">Email draft opened successfully.</p>
                  <p className="text-green-700 text-sm">Review the message in your email app and send it to complete your inquiry.</p>
                </div>
              </div>
            )}

            {submitStatus === 'error' && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
                <AlertCircle className="text-red-600 flex-shrink-0 mt-0.5" size={20} />
                <div>
                  <p className="text-red-800 font-semibold">Something went wrong</p>
                  <p className="text-red-700 text-sm">Please try again or contact us directly via email.</p>
                </div>
              </div>
            )}

            {submitStatus === 'rate-limited' && (
              <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg flex items-start gap-3">
                <AlertCircle className="text-yellow-600 flex-shrink-0 mt-0.5" size={20} />
                <div>
                  <p className="text-yellow-800 font-semibold">Please wait before submitting again</p>
                  <p className="text-yellow-700 text-sm">You can submit another message in {countdown} seconds.</p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-slate-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    {...register('name', { 
                      required: 'Name is required',
                      minLength: { value: 2, message: 'Name must be at least 2 characters' }
                    })}
                    type="text"
                    id="name"
                    className="w-full rounded-md border border-slate-300 px-4 py-3 transition-all focus:border-transparent focus:ring-2 focus:ring-sky-500"
                    placeholder="John Doe"
                  />
                  {errors.name && (
                    <p className="text-red-600 text-sm mt-1">{errors.name.message}</p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-slate-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    {...register('email', { 
                      required: 'Email is required',
                      pattern: { 
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: 'Invalid email address'
                      }
                    })}
                    type="email"
                    id="email"
                    className="w-full rounded-md border border-slate-300 px-4 py-3 transition-all focus:border-transparent focus:ring-2 focus:ring-sky-500"
                    placeholder="john@example.com"
                  />
                  {errors.email && (
                    <p className="text-red-600 text-sm mt-1">{errors.email.message}</p>
                  )}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-slate-700 mb-2">
                    Phone Number *
                  </label>
                  <input
                    {...register('phone', { 
                      required: 'Phone number is required',
                      pattern: {
                        value: /^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,9}$/,
                        message: 'Invalid phone number'
                      }
                    })}
                    type="tel"
                    id="phone"
                    className="w-full rounded-md border border-slate-300 px-4 py-3 transition-all focus:border-transparent focus:ring-2 focus:ring-sky-500"
                    placeholder="+234 800 000 0000"
                  />
                  {errors.phone && (
                    <p className="text-red-600 text-sm mt-1">{errors.phone.message}</p>
                  )}
                </div>

                {/* Company */}
                <div>
                  <label htmlFor="company" className="block text-sm font-semibold text-slate-700 mb-2">
                    Company Name
                  </label>
                  <input
                    {...register('company')}
                    type="text"
                    id="company"
                    className="w-full rounded-md border border-slate-300 px-4 py-3 transition-all focus:border-transparent focus:ring-2 focus:ring-sky-500"
                    placeholder="Your Company"
                  />
                </div>
              </div>

              {/* Subject */}
              <div>
                <label htmlFor="subject" className="block text-sm font-semibold text-slate-700 mb-2">
                  Subject *
                </label>
                <input
                  {...register('subject', { 
                    required: 'Subject is required',
                    minLength: { value: 5, message: 'Subject must be at least 5 characters' }
                  })}
                  type="text"
                  id="subject"
                  className="w-full rounded-md border border-slate-300 px-4 py-3 transition-all focus:border-transparent focus:ring-2 focus:ring-sky-500"
                  placeholder="What can we help you with?"
                />
                {errors.subject && (
                  <p className="text-red-600 text-sm mt-1">{errors.subject.message}</p>
                )}
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-slate-700 mb-2">
                  Message *
                </label>
                <textarea
                  {...register('message', { 
                    required: 'Message is required',
                    minLength: { value: 20, message: 'Message must be at least 20 characters' }
                  })}
                  id="message"
                  rows={6}
                  className="w-full resize-none rounded-md border border-slate-300 px-4 py-3 transition-all focus:border-transparent focus:ring-2 focus:ring-sky-500"
                  placeholder="Tell us about your project..."
                />
                {errors.message && (
                  <p className="text-red-600 text-sm mt-1">{errors.message.message}</p>
                )}
              </div>

              {/* Honeypot field (hidden from users, catches bots) */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                className="absolute opacity-0 pointer-events-none"
              />

              {/* Submit Button */}
              <div>
                <Button
                  type="submit"
                  size="lg"
                  disabled={isSubmitting || submitStatus === 'rate-limited'}
                  className="brand-button w-full disabled:cursor-not-allowed disabled:opacity-50 text-lg py-6"
                >
                  {isSubmitting ? (
                    'Sending...'
                  ) : submitStatus === 'rate-limited' ? (
                    `Wait ${countdown}s`
                  ) : (
                    <>
                      Send Message <Send className="ml-2" size={20} />
                    </>
                  )}
                </Button>
                <p className="text-sm text-slate-500 mt-3 text-center">
                  Your information is secure and will never be shared with third parties.
                </p>
              </div>
            </form>
              </div>
            </div>
          </Card>

          {/* Additional Info */}
          <div className="mt-12 text-center">
            <p className="text-slate-600 mb-4">
              Need immediate assistance? Call us directly or send an email.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex items-center justify-center rounded-md border-2 border-blue-900 px-6 py-3 font-semibold text-blue-900 transition-colors hover:bg-blue-900 hover:text-white"
              >
                <Mail className="mr-2" size={20} />
                Email Us
              </a>
              <a 
                href="tel:+2349019319394"
                className="inline-flex items-center justify-center rounded-md border-2 border-sky-700 px-6 py-3 font-semibold text-sky-700 transition-colors hover:bg-sky-700 hover:text-white"
              >
                <Phone className="mr-2" size={20} />
                Call Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
