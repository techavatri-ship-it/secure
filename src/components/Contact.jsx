import { useState } from 'react';
import { Phone, Mail, MapPin, Send, Clock, CheckCircle } from 'lucide-react';

const services = ['Security Services', 'CCTV Services', 'Fire Safety Services', 'Cash Logistics', 'Man Power Services', 'Multiple Services'];

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', company: '', service: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
    setForm({ name: '', phone: '', email: '', company: '', service: '', message: '' });
  };

  return (
    <section id="contact" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-red-600 text-sm font-semibold uppercase tracking-widest">Get In Touch</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mt-3 mb-5">
            Contact <span className="text-red-600">Us Today</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Get a free security consultation and customized quote. Our experts will contact you within 24 hours.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
              <h3 className="text-gray-900 font-bold text-xl mb-6">Get In Touch</h3>
              <div className="space-y-5">
                {[
                  { icon: Phone, label: 'Call Us', line1: '+91 12345 67890', line2: '+91 98765 43210', href: 'tel:+911234567890', iconBg: 'bg-red-50', iconColor: 'text-red-600' },
                  { icon: Mail, label: 'Email Us', line1: 'info@redshieldsecure.com', line2: 'support@redshieldsecure.com', href: 'mailto:info@redshieldsecure.com', iconBg: 'bg-red-50', iconColor: 'text-red-600' },
                  { icon: MapPin, label: 'Head Office', line1: 'RedShieldSecure HQ', line2: 'New Delhi, India - 110001', href: null, iconBg: 'bg-red-50', iconColor: 'text-red-600' },
                  { icon: Clock, label: 'Working Hours', line1: '24 × 7 × 365', line2: 'Always Available for Emergencies', href: null, iconBg: 'bg-green-50', iconColor: 'text-green-600' },
                ].map(({ icon: Icon, label, line1, line2, href, iconBg, iconColor }) => {
                  const Wrap = href ? 'a' : 'div';
                  return (
                    <Wrap key={label} href={href} className="flex items-start gap-4 group">
                      <div className={`w-11 h-11 ${iconBg} rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                        <Icon className={`w-5 h-5 ${iconColor}`} />
                      </div>
                      <div>
                        <p className="text-gray-500 text-xs mb-1 font-medium">{label}</p>
                        <p className="text-gray-900 font-semibold group-hover:text-red-600 transition-colors">{line1}</p>
                        <p className="text-gray-500 text-sm">{line2}</p>
                      </div>
                    </Wrap>
                  );
                })}
              </div>
            </div>


          </div>

          <div className="lg:col-span-3">
            <div className="bg-white border border-gray-200 rounded-3xl p-8 shadow-sm">
              <h3 className="text-gray-900 font-bold text-xl mb-6">Request Free Consultation</h3>

              {submitted ? (
                <div className="flex flex-col items-center justify-center py-16 gap-4">
                  <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-10 h-10 text-green-600" />
                  </div>
                  <h4 className="text-gray-900 font-bold text-xl">Thank You!</h4>
                  <p className="text-gray-600 text-center">Your request has been received. Our team will contact you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="text-gray-700 text-sm mb-2 block font-medium">Full Name *</label>
                      <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your full name"
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-red-500 focus:bg-white transition-colors text-sm" />
                    </div>
                    <div>
                      <label className="text-gray-700 text-sm mb-2 block font-medium">Phone Number *</label>
                      <input type="tel" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 XXXXX XXXXX"
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-red-500 focus:bg-white transition-colors text-sm" />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="text-gray-700 text-sm mb-2 block font-medium">Email Address</label>
                      <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="your@email.com"
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-red-500 focus:bg-white transition-colors text-sm" />
                    </div>
                    <div>
                      <label className="text-gray-700 text-sm mb-2 block font-medium">Company / Organization</label>
                      <input type="text" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })}
                        placeholder="Company name"
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-red-500 focus:bg-white transition-colors text-sm" />
                    </div>
                  </div>
                  <div>
                    <label className="text-gray-700 text-sm mb-2 block font-medium">Service Required *</label>
                    <select required value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:border-red-500 focus:bg-white transition-colors text-sm appearance-none">
                      <option value="">Select a service...</option>
                      {services.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="text-gray-700 text-sm mb-2 block font-medium">Message / Requirements</label>
                    <textarea rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Describe your security requirements in detail..."
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-red-500 focus:bg-white transition-colors text-sm resize-none" />
                  </div>
                  <button type="submit"
                    className="w-full flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white py-4 rounded-xl font-semibold text-base transition-all hover:shadow-lg hover:shadow-red-200">
                    <Send className="w-5 h-5" /> Send Request
                  </button>
                  <p className="text-gray-500 text-xs text-center">We'll respond within 24 hours. Your data is safe with us.</p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
