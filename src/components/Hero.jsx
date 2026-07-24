import { Shield, Phone, ArrowRight, CheckCircle, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

const stats = [
  { value: '5+', label: 'Years Experience' },
  { value: '1000+', label: 'Clients Served' },
  { value: '500+', label: 'Security Personnel' },
  { value: '24/7', label: 'Support Available' },
];

const features = [
  'Licensed & Certified Security Agency',
  'Pan India Service Availability',
  'Government Approved Personnel',
  'ISO Certified Company',
];

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-white">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Soft red glow top right */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-red-50 rounded-full blur-3xl opacity-70" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-red-50 rounded-full blur-3xl opacity-50" />

        {/* Subtle dot pattern */}
        <div className="absolute inset-0 opacity-[0.035]"
          style={{ backgroundImage: 'radial-gradient(circle, #dc2626 1px, transparent 1px)', backgroundSize: '36px 36px' }} />

        {/* Decorative SVG security icons scattered in background */}
        <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">

          {/* Large faded shield - right bg */}
          <g opacity="0.04" fill="#dc2626">
            <path transform="translate(680,80) scale(5)" d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          </g>

          {/* CCTV camera outline - top right */}
          <g opacity="0.06" fill="none" stroke="#dc2626" strokeWidth="1.5" transform="translate(800, 60)">
            <rect x="0" y="10" width="70" height="45" rx="6" />
            <circle cx="22" cy="32" r="14" />
            <circle cx="22" cy="32" r="8" />
            <rect x="68" y="22" width="30" height="21" rx="4" />
            <circle cx="55" cy="18" r="3" fill="#dc2626" opacity="0.6" />
            <circle cx="65" cy="18" r="3" fill="#dc2626" opacity="0.4" />
          </g>

          {/* Shield with checkmark - bottom left */}
          <g opacity="0.05" fill="none" stroke="#dc2626" strokeWidth="1.2" transform="translate(60, 480)">
            <path d="M50 5 L90 20 L90 50 C90 75 50 90 50 90 C50 90 10 75 10 50 L10 20 Z" />
            <polyline points="35 52 45 62 65 42" strokeWidth="2" />
          </g>

          {/* Lock - top left */}
          <g opacity="0.05" fill="none" stroke="#dc2626" strokeWidth="1.5" transform="translate(80, 100)">
            <rect x="5" y="20" width="40" height="30" rx="5" />
            <path d="M12 20 V14 a13 13 0 0 1 26 0 V20" />
            <circle cx="25" cy="35" r="4" fill="#dc2626" opacity="0.5" />
          </g>

          {/* Eye/surveillance - bottom right */}
          <g opacity="0.05" fill="none" stroke="#dc2626" strokeWidth="1.5" transform="translate(820, 480)">
            <path d="M5 25 C5 25 20 5 50 5 C80 5 95 25 95 25 C95 25 80 45 50 45 C20 45 5 25 5 25 Z" />
            <circle cx="50" cy="25" r="12" />
            <circle cx="50" cy="25" r="5" fill="#dc2626" opacity="0.4" />
          </g>

          {/* Fingerprint - mid right */}
          <g opacity="0.04" fill="none" stroke="#dc2626" strokeWidth="1.2" transform="translate(870, 220)">
            <path d="M25 60 C10 55 5 40 5 30 C5 14 18 2 35 2 C52 2 65 14 65 30" />
            <path d="M15 55 C8 48 8 38 8 30 C8 18 20 8 35 8 C50 8 62 18 62 30 C62 36 60 42 55 48" />
            <path d="M22 52 C18 46 18 38 18 30 C18 23 26 16 35 16 C44 16 52 23 52 30 C52 38 48 44 42 50" />
            <path d="M30 48 C28 44 28 37 28 30 C28 27 31 24 35 24 C39 24 42 27 42 30 C42 38 39 43 36 47" />
          </g>

          {/* Fire extinguisher - bottom center */}
          <g opacity="0.04" fill="none" stroke="#dc2626" strokeWidth="1.5" transform="translate(460, 500)">
            <rect x="15" y="20" width="30" height="55" rx="6" />
            <rect x="18" y="10" width="10" height="12" rx="3" />
            <path d="M28 10 L38 5 L55 15" />
            <path d="M55 15 Q65 20 55 30" />
            <line x1="25" y1="35" x2="35" y2="35" />
            <line x1="25" y1="42" x2="35" y2="42" />
          </g>

          {/* Radar circles - center right */}
          <g opacity="0.04" fill="none" stroke="#dc2626" transform="translate(750, 300)">
            <circle cx="0" cy="0" r="60" strokeWidth="1" strokeDasharray="4 8" />
            <circle cx="0" cy="0" r="100" strokeWidth="0.8" strokeDasharray="3 10" />
            <circle cx="0" cy="0" r="140" strokeWidth="0.5" strokeDasharray="2 14" />
            <line x1="-140" y1="0" x2="140" y2="0" strokeWidth="0.5" opacity="0.5" />
            <line x1="0" y1="-140" x2="0" y2="140" strokeWidth="0.5" opacity="0.5" />
          </g>

          {/* Small security badge - top center */}
          <g opacity="0.04" fill="none" stroke="#dc2626" strokeWidth="1" transform="translate(440, 40)">
            <path d="M30 2 L55 12 L55 32 C55 47 30 57 30 57 C30 57 5 47 5 32 L5 12 Z" />
            <text x="20" y="35" fontSize="14" fill="#dc2626" opacity="0.5" fontFamily="monospace">RSS</text>
          </g>

          {/* Horizontal line decorations */}
          <g opacity="0.06" stroke="#dc2626" strokeWidth="0.5">
            <line x1="0" y1="200" x2="120" y2="200" strokeDasharray="4 6" />
            <line x1="0" y1="210" x2="80" y2="210" strokeDasharray="3 8" />
            <line x1="880" y1="400" x2="1024" y2="400" strokeDasharray="4 6" />
            <line x1="900" y1="410" x2="1024" y2="410" strokeDasharray="3 8" />
          </g>
        </svg>
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 lg:py-0">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-red-50 border border-red-200 rounded-full px-4 py-2 mb-6">
              <Star className="w-4 h-4 text-red-500 fill-red-500" />
              <span className="text-red-600 text-sm font-semibold">India's Trusted Security Partner</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Protecting What
              <span className="block text-red-600">Matters Most</span>
              <span className="block text-3xl sm:text-4xl lg:text-5xl text-gray-600 font-semibold">To You</span>
            </h1>

            <p className="text-gray-600 text-lg leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0">
              Comprehensive security solutions — armed guards, CCTV, fire safety, cash logistics and manpower. Your safety is our mission.
            </p>

            <div className="space-y-3 mb-10">
              {features.map((f, i) => (
                <div key={i} className="flex items-center gap-3 justify-center lg:justify-start">
                  <CheckCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
                  <span className="text-gray-700 text-sm font-medium">{f}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link to="/contact"
                className="inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-xl font-semibold text-base transition-all hover:shadow-xl hover:shadow-red-200 group">
                Get Free Consultation
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <a href="tel:+911234567890"
                className="inline-flex items-center justify-center gap-2 border-2 border-gray-200 hover:border-red-400 text-gray-800 hover:text-red-600 px-8 py-4 rounded-xl font-semibold text-base transition-all hover:bg-red-50">
                <Phone className="w-5 h-5 text-red-500" />
                Call Now
              </a>
            </div>
          </div>

          {/* Right */}
          <div className="flex flex-col items-center gap-8">
            <div className="relative">
              {/* Outer ring glow */}
              <div className="absolute inset-0 rounded-full bg-red-100 scale-110 blur-xl opacity-60" />

              <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-gradient-to-br from-red-50 to-white border-4 border-white shadow-2xl shadow-red-100 flex items-center justify-center">
                {/* Decorative ring */}
                <div className="absolute inset-4 rounded-full border-2 border-dashed border-red-200 animate-spin" style={{ animationDuration: '25s' }} />
                <div className="absolute inset-8 rounded-full border border-red-100" />

                <div className="text-center z-10">
                  <Shield className="w-24 h-24 text-red-600 mx-auto mb-3" strokeWidth={1.5} />
                  <p className="text-gray-900 font-bold text-2xl">RedShield</p>
                  <p className="text-red-600 font-bold text-2xl">Secure</p>
                  <p className="text-gray-500 text-sm mt-1">Est. 2020</p>
                </div>
              </div>

              <div className="absolute -top-3 -right-3 bg-green-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg shadow-green-200 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                ISO Certified
              </div>
              <div className="absolute -bottom-3 -left-3 bg-red-600 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg shadow-red-200">
                🛡️ Trusted & Certified
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 w-full max-w-sm">
              {stats.map((s, i) => (
                <div key={i} className="bg-white border-2 border-gray-100 hover:border-red-200 rounded-2xl p-5 text-center transition-all hover:shadow-lg hover:shadow-red-50 group">
                  <div className="text-3xl font-bold text-red-600 mb-1 group-hover:scale-110 transition-transform">{s.value}</div>
                  <div className="text-gray-500 text-xs font-medium">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce z-10">
        <div className="w-6 h-10 border-2 border-gray-300 rounded-full flex items-start justify-center p-1">
          <div className="w-1.5 h-3 bg-red-500 rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
}
