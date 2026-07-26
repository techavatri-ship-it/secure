import { useState } from 'react';
import { Phone, Mail, MapPin, Send, Clock, CheckCircle, ArrowRight } from 'lucide-react';

const services = ['Security Services', 'CCTV Services', 'Fire Safety Services', 'Cash Logistics', 'Man Power Services', 'Multiple Services'];

const WHATSAPP_NUMBER = '919876543210'; // replace with actual number

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', company: '', service: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
    setForm({ name: '', phone: '', email: '', company: '', service: '', message: '' });
  };

  const whatsappMsg = encodeURIComponent('Hello! I would like to get a free security consultation from RedShieldSecure.');

  return (
    <section id="contact" className="py-20 bg-white relative overflow-hidden">

      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-red-50 rounded-full blur-3xl opacity-50 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-red-50 rounded-full blur-3xl opacity-40 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-14">
          <span className="text-red-600 text-sm font-semibold uppercase tracking-widest">Get In Touch</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mt-3 mb-4">
            Contact <span className="text-red-600">Us Today</span>
          </h2>
          <p className="text-gray-500 text-base max-w-2xl mx-auto">
            Get a free security consultation and customized quote. Our experts will contact you within 24 hours.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">

          {/* Left — contact info */}
          <div className="lg:col-span-2 flex flex-col gap-5">

            {/* Contact cards */}
            {[
              { icon: Phone, label: 'Call Us', line1: '+91 12345 67890', line2: '+91 98765 43210', href: 'tel:+911234567890', bg: 'bg-red-600', iconColor: 'text-white' },
              { icon: Mail,  label: 'Email Us', line1: 'info@redshieldsecure.com', line2: 'support@redshieldsecure.com', href: 'mailto:info@redshieldsecure.com', bg: 'bg-blue-600', iconColor: 'text-white' },
              { icon: MapPin, label: 'Head Office', line1: 'RedShieldSecure HQ', line2: 'New Delhi, India - 110001', href: null, bg: 'bg-orange-500', iconColor: 'text-white' },
              { icon: Clock, label: 'Working Hours', line1: '24 × 7 × 365', line2: 'Always Available', href: null, bg: 'bg-green-600', iconColor: 'text-white' },
            ].map(({ icon: Icon, label, line1, line2, href, bg, iconColor }) => {
              const Wrap = href ? 'a' : 'div';
              return (
                <Wrap key={label} href={href}
                  className="flex items-center gap-4 bg-white border border-gray-100 rounded-2xl p-4 shadow-sm hover:shadow-md hover:border-red-200 transition-all group">
                  <div className={`w-12 h-12 ${bg} rounded-xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform`}>
                    <Icon className={`w-5 h-5 ${iconColor}`} />
                  </div>
                  <div>
                    <p className="text-gray-400 text-xs font-medium mb-0.5">{label}</p>
                    <p className="text-gray-900 font-semibold text-sm group-hover:text-red-600 transition-colors">{line1}</p>
                    <p className="text-gray-500 text-xs">{line2}</p>
                  </div>
                  {href && <ArrowRight className="w-4 h-4 text-gray-300 ml-auto group-hover:text-red-500 group-hover:translate-x-1 transition-all" />}
                </Wrap>
              );
            })}

            {/* WhatsApp CTA */}
            <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMsg}`}
              target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-4 bg-green-500 hover:bg-green-600 rounded-2xl p-4 shadow-md hover:shadow-lg transition-all group">
              {/* WhatsApp SVG */}
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center shrink-0">
                <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
              </div>
              <div>
                <p className="text-white font-bold text-sm">Chat on WhatsApp</p>
                <p className="text-green-100 text-xs">Quick response guaranteed</p>
              </div>
              <ArrowRight className="w-4 h-4 text-white ml-auto group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          {/* Right — form */}
          <div className="lg:col-span-3">
            <div className="bg-white border border-gray-200 rounded-3xl p-8 shadow-sm">

              {/* form header */}
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-red-600 rounded-xl flex items-center justify-center">
                  <Send className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-gray-900 font-bold text-xl">Request Free Consultation</h3>
                  <p className="text-gray-400 text-xs">We'll respond within 24 hours</p>
                </div>
              </div>

              {submitted ? (
                <div className="flex flex-col items-center justify-center py-16 gap-4">
                  <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-10 h-10 text-green-500" />
                  </div>
                  <h4 className="text-gray-900 font-bold text-xl">Thank You!</h4>
                  <p className="text-gray-500 text-center text-sm">Your request has been received. Our team will contact you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-gray-700 text-xs mb-1.5 block font-semibold uppercase tracking-wide">Full Name *</label>
                      <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your full name"
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-red-500 focus:bg-white focus:ring-2 focus:ring-red-100 transition-all text-sm" />
                    </div>
                    <div>
                      <label className="text-gray-700 text-xs mb-1.5 block font-semibold uppercase tracking-wide">Phone Number *</label>
                      <input type="tel" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 XXXXX XXXXX"
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-red-500 focus:bg-white focus:ring-2 focus:ring-red-100 transition-all text-sm" />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-gray-700 text-xs mb-1.5 block font-semibold uppercase tracking-wide">Email Address</label>
                      <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="your@email.com"
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-red-500 focus:bg-white focus:ring-2 focus:ring-red-100 transition-all text-sm" />
                    </div>
                    <div>
                      <label className="text-gray-700 text-xs mb-1.5 block font-semibold uppercase tracking-wide">Company / Organization</label>
                      <input type="text" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })}
                        placeholder="Company name"
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-red-500 focus:bg-white focus:ring-2 focus:ring-red-100 transition-all text-sm" />
                    </div>
                  </div>
                  <div>
                    <label className="text-gray-700 text-xs mb-1.5 block font-semibold uppercase tracking-wide">Service Required *</label>
                    <select required value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:border-red-500 focus:bg-white focus:ring-2 focus:ring-red-100 transition-all text-sm appearance-none cursor-pointer">
                      <option value="">Select a service...</option>
                      {services.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="text-gray-700 text-xs mb-1.5 block font-semibold uppercase tracking-wide">Message / Requirements</label>
                    <textarea rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Describe your security requirements in detail..."
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-red-500 focus:bg-white focus:ring-2 focus:ring-red-100 transition-all text-sm resize-none" />
                  </div>

                  {/* Submit + WhatsApp buttons */}
                  <div className="grid sm:grid-cols-2 gap-3 pt-1">
                    <button type="submit"
                      className="flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white py-3.5 rounded-xl font-semibold text-sm transition-all hover:shadow-lg hover:shadow-red-200">
                      <Send className="w-4 h-4" /> Send Request
                    </button>
                    <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMsg}`}
                      target="_blank" rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white py-3.5 rounded-xl font-semibold text-sm transition-all hover:shadow-lg hover:shadow-green-200">
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                      </svg>
                      WhatsApp Us
                    </a>
                  </div>

                  <p className="text-gray-400 text-xs text-center pt-1">🔒 Your data is safe with us. No spam, ever.</p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
