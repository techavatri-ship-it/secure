import { Shield, Phone, Mail, MapPin, ArrowRight, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const services = [
  { name: 'Security Services', href: '/security' },
  { name: 'CCTV Services', href: '/cctv' },
  { name: 'Fire Safety Services', href: '/fire-safety' },
  { name: 'Cash Logistics', href: '/cash-logistics' },
  { name: 'Man Power Services', href: '/manpower' },
];

const quickLinks = [
  { name: 'Home', href: '/' },
  { name: 'About Us', href: '/#about' },
  { name: 'Industries', href: '/#industries' },
  { name: 'Why Choose Us', href: '/#whyus' },
  { name: 'Contact', href: '/contact' },
];

const socials = [
  { label: 'Facebook', href: '#', path: 'M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z' },
  { label: 'Twitter', href: '#', path: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z' },
  { label: 'LinkedIn', href: '#', path: 'M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z M4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z' },
  { label: 'Instagram', href: '#', path: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z' },
];

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200">

      {/* Top CTA Strip */}
      <div className="bg-red-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="text-white font-bold text-xl">Ready to secure your premises?</h3>
              <p className="text-red-100 text-sm mt-1">Get a free consultation from our security experts today.</p>
            </div>
            <div className="flex gap-3 flex-shrink-0">
              <Link to="/contact"
                className="bg-white hover:bg-red-50 text-red-600 px-6 py-3 rounded-lg font-semibold text-sm transition-colors">
                Get Free Quote
              </Link>
              <a href="tel:+911234567890"
                className="border-2 border-white/40 hover:border-white text-white px-6 py-3 rounded-lg font-semibold text-sm transition-colors flex items-center gap-2">
                <Phone className="w-4 h-4" /> Call Now
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 bg-red-600 rounded-xl flex items-center justify-center shadow-lg shadow-red-100">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="flex items-baseline">
                  <span className="text-gray-900 font-bold text-xl">RedShield</span>
                  <span className="text-red-600 font-bold text-xl">Secure</span>
                </div>
                <p className="text-gray-500 text-xs">Security Solutions</p>
              </div>
            </Link>

            <p className="text-gray-500 text-sm leading-relaxed mb-5">
              India's trusted integrated security solutions provider. Protecting lives, assets and businesses since 2020.
            </p>

            {/* Certifications */}
            <div className="flex flex-wrap gap-2 mb-6">
              {['PSARA', 'ISO 9001', 'Govt. Approved'].map((c) => (
                <span key={c} className="bg-red-50 border border-red-200 text-red-700 text-xs font-semibold px-2.5 py-1 rounded-lg">
                  ✓ {c}
                </span>
              ))}
            </div>

            {/* Socials */}
            <div className="flex gap-2">
              {socials.map(({ label, href, path }) => (
                <a key={label} href={href} aria-label={label}
                  className="w-9 h-9 bg-gray-100 hover:bg-red-600 border border-gray-200 hover:border-red-600 rounded-lg flex items-center justify-center transition-all group">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-gray-500 group-hover:text-white transition-colors" fill="currentColor" viewBox="0 0 24 24">
                    <path d={path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-gray-900 font-bold text-base mb-5 flex items-center gap-2">
              <span className="w-1 h-5 bg-red-600 rounded-full inline-block" />
              Our Services
            </h4>
            <ul className="space-y-3">
              {services.map(({ name, href }) => (
                <li key={name}>
                  <Link to={href} className="flex items-center gap-2 text-gray-500 hover:text-red-600 transition-colors text-sm group">
                    <ArrowRight className="w-3.5 h-3.5 text-red-400 group-hover:translate-x-1 transition-transform flex-shrink-0" />
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-gray-900 font-bold text-base mb-5 flex items-center gap-2">
              <span className="w-1 h-5 bg-red-600 rounded-full inline-block" />
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map(({ name, href }) => (
                <li key={name}>
                  <Link to={href} className="flex items-center gap-2 text-gray-500 hover:text-red-600 transition-colors text-sm group">
                    <ArrowRight className="w-3.5 h-3.5 text-red-400 group-hover:translate-x-1 transition-transform flex-shrink-0" />
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-gray-900 font-bold text-base mb-5 flex items-center gap-2">
              <span className="w-1 h-5 bg-red-600 rounded-full inline-block" />
              Contact Info
            </h4>
            <ul className="space-y-4">
              <li>
                <a href="tel:+911234567890" className="flex items-start gap-3 group">
                  <div className="w-8 h-8 bg-red-50 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-red-100 transition-colors">
                    <Phone className="w-4 h-4 text-red-600" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-xs mb-0.5">Call Us</p>
                    <p className="text-gray-700 text-sm font-medium group-hover:text-red-600 transition-colors">+91 12345 67890</p>
                  </div>
                </a>
              </li>
              <li>
                <a href="mailto:info@redshieldsecure.com" className="flex items-start gap-3 group">
                  <div className="w-8 h-8 bg-red-50 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-red-100 transition-colors">
                    <Mail className="w-4 h-4 text-red-600" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-xs mb-0.5">Email Us</p>
                    <p className="text-gray-700 text-sm font-medium group-hover:text-red-600 transition-colors">info@redshieldsecure.com</p>
                  </div>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-red-50 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-4 h-4 text-red-600" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-xs mb-0.5">Head Office</p>
                    <p className="text-gray-700 text-sm font-medium">New Delhi, India - 110001</p>
                  </div>
                </div>
              </li>
              <li>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-green-50 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock className="w-4 h-4 text-green-600" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-xs mb-0.5">Working Hours</p>
                    <p className="text-gray-700 text-sm font-medium">24 × 7 × 365</p>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-100 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} <span className="text-gray-700 font-medium">RedShieldSecure</span>. All Rights Reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-400 hover:text-red-600 text-sm transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-400 hover:text-red-600 text-sm transition-colors">Terms of Service</a>
            <a href="#" className="text-gray-400 hover:text-red-600 text-sm transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
