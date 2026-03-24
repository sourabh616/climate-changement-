import React from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, Twitter, Instagram, Github } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

const contactSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Invalid email address'),
  subject: z.string().min(5, 'Subject is required'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type ContactForm = z.infer<typeof contactSchema>;

export default function Contact() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ContactForm>({
    resolver: zodResolver(contactSchema)
  });

  const onSubmit = async (data: ContactForm) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    console.log('Form submitted:', data);
    alert('Thank you for reaching out! We will get back to you soon.');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-24"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <h1 className="text-5xl font-bold text-slate-900 mb-8">Get in <span className="text-eco-green-600">Touch</span></h1>
            <p className="text-xl text-slate-600 mb-12 leading-relaxed">
              Have questions about our campaigns or want to partner with us? We'd love to hear from you. Our team is here to help you make an impact.
            </p>

            <div className="space-y-8 mb-12">
              <div className="flex gap-6">
                <div className="bg-eco-green-100 p-4 rounded-2xl text-eco-green-600 h-fit">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Email Us</h4>
                  <p className="text-slate-500">hello@ecoaction.org</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="bg-eco-blue-100 p-4 rounded-2xl text-eco-blue-500 h-fit">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Call Us</h4>
                  <p className="text-slate-500">+1 (555) 123-4567</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="bg-orange-100 p-4 rounded-2xl text-orange-600 h-fit">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Visit Us</h4>
                  <p className="text-slate-500">123 Green Way, Eco City, EC 12345</p>
                </div>
              </div>
            </div>

            <div className="pt-12 border-t border-slate-100">
              <h4 className="font-bold text-slate-900 mb-6">Follow Our Journey</h4>
              <div className="flex gap-4">
                {[Twitter, Instagram, Github].map((Icon, i) => (
                  <a key={i} href="#" className="bg-slate-100 p-4 rounded-2xl text-slate-600 hover:bg-eco-green-600 hover:text-white transition-all">
                    <Icon size={24} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white p-10 rounded-[2.5rem] shadow-2xl border border-slate-100">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
                <input
                  {...register('name')}
                  className={`w-full bg-slate-50 border ${errors.name ? 'border-red-500' : 'border-slate-200'} rounded-xl p-4 focus:outline-none focus:border-eco-green-500 transition-all`}
                  placeholder="John Doe"
                />
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
                <input
                  {...register('email')}
                  className={`w-full bg-slate-50 border ${errors.email ? 'border-red-500' : 'border-slate-200'} rounded-xl p-4 focus:outline-none focus:border-eco-green-500 transition-all`}
                  placeholder="john@example.com"
                />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Subject</label>
                <input
                  {...register('subject')}
                  className={`w-full bg-slate-50 border ${errors.subject ? 'border-red-500' : 'border-slate-200'} rounded-xl p-4 focus:outline-none focus:border-eco-green-500 transition-all`}
                  placeholder="How can I help?"
                />
                {errors.subject && <p className="text-red-500 text-xs mt-1">{errors.subject.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Message</label>
                <textarea
                  {...register('message')}
                  rows={5}
                  className={`w-full bg-slate-50 border ${errors.message ? 'border-red-500' : 'border-slate-200'} rounded-xl p-4 focus:outline-none focus:border-eco-green-500 transition-all`}
                  placeholder="Tell us more..."
                />
                {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>}
              </div>
              
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-eco-green-600 text-white py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 hover:bg-eco-green-700 transition-all disabled:opacity-50"
              >
                {isSubmitting ? 'Sending...' : (
                  <>
                    Send Message
                    <Send size={20} />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
