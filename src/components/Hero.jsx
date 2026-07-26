import { Shield, Phone, ArrowRight, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import cctvImg from '../assets/cctv.png';
import fireSafetyImg from '../assets/fire-safety.png';
import securityImg from '../assets/security.png';
import cashImg from '../assets/cash-logistics.png';
import manpowerImg from '../assets/manpower.png';

const services = [
  { img: cctvImg,       label: 'CCTV Solutions',        path: '/cctv' },
  { img: fireSafetyImg, label: 'Fire Safety Solutions',  path: '/fire-safety' },
  { img: securityImg,   label: 'Security Services',      path: '/security' },
  { img: cashImg,       label: 'Cash Logistics',         path: '/cash-logistics' },
  { img: manpowerImg,   label: 'Manpower Supply',        path: '/manpower' },
];

const features = [
  {
    title: 'Licensed & Certified',
    sub: 'Security Agency',
    svg: (
      <svg className="w-8 h-8 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
  },
  {
    title: 'Pan India Service',
    sub: 'Availability',
    svg: (
      <span className="text-red-600 font-extrabold text-2xl tracking-tight">IN</span>
    ),
  },
  {
    title: 'Government Approved',
    sub: 'Personnel',
    svg: (
      <svg className="w-8 h-8 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11M20 10v11M8 10v11M12 10v11M16 10v11" />
      </svg>
    ),
  },
  {
    title: 'ISO Certified',
    sub: 'Company',
    svg: (
      <svg className="w-8 h-8 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <polyline strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} points="9 12 11 14 15 10" />
      </svg>
    ),
  },
];

const stats = [
  { value: '5+',    label: 'Years Experience' },
  { value: '1000+', label: 'Clients Served' },
  { value: '500+',  label: 'Security Personnel' },
  { value: '24/7',  label: 'Support Available' },
];

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-white">
      {/* Background blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-150 h-150 bg-red-50 rounded-full blur-3xl opacity-70" />
        <div className="absolute bottom-0 left-0 w-100 h-100 bg-red-50 rounded-full blur-3xl opacity-50" />
        <div className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: 'radial-gradient(circle, #dc2626 1px, transparent 1px)', backgroundSize: '36px 36px' }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* ── LEFT SECTION ── */}
          <div className="flex flex-col items-center text-center">

            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-red-50 border border-red-200 rounded-full px-4 py-2 mb-4">
              <Star className="w-4 h-4 text-red-500 fill-red-500" />
              <span className="text-red-600 text-sm font-semibold">India's Trusted Security Partner</span>
            </div>

            {/* Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-1">
              Protecting What
            </h1>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-red-600 leading-tight mb-1">
              Matters Most
            </h1>
            <div className="flex items-center gap-3 mb-3">
              <span className="text-gray-400 text-2xl font-light">—</span>
              <span className="text-4xl sm:text-5xl text-gray-700" style={{ fontFamily: "'Pinyon Script', cursive" }}>To You</span>
              <span className="text-gray-400 text-2xl font-light">—</span>
            </div>
            <div className="w-10 h-0.5 bg-red-500 rounded mb-5" />

            {/* Description */}
            <p className="text-gray-600 text-base leading-relaxed mb-6 max-w-lg">
              Comprehensive security solutions — armed guards, CCTV, fire safety,
              cash logistics and manpower. Your safety is{' '}
              <span className="text-red-600 font-semibold">our mission.</span>
            </p>

            {/* Service icons row */}
            <div className="flex flex-wrap justify-center gap-4 mb-6">
              {services.map((s) => (
                <Link key={s.label} to={s.path} className="flex flex-col items-center gap-2 group">
                  <div className="w-14 h-14 bg-red-50 border border-red-100 rounded-full flex items-center justify-center shadow-sm group-hover:bg-red-100 group-hover:shadow-md group-hover:border-red-400 transition-all overflow-hidden p-1">
                    <img src={s.img} alt={s.label} className="w-full h-full object-contain" />
                  </div>
                  <span className="text-gray-600 text-xs font-medium text-center leading-tight max-w-18 group-hover:text-red-600 transition-colors">{s.label}</span>
                </Link>
              ))}
            </div>

            {/* Feature badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6 w-full max-w-lg">
              {features.map((f) => (
                <div key={f.title} className="bg-white border border-gray-100 rounded-2xl p-4 flex flex-col items-center text-center hover:border-red-300 hover:shadow-md transition-all shadow-sm">
                  <div className="w-14 h-14 bg-red-50 rounded-full flex items-center justify-center mb-3">
                    {f.svg}
                  </div>
                  <p className="text-gray-900 font-bold text-xs leading-tight">{f.title}</p>
                  <p className="text-gray-400 text-xs mt-0.5">{f.sub}</p>
                </div>
              ))}
            </div>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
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

          {/* ── RIGHT SECTION — Orbital diagram + Stats ── */}
          <div className="flex flex-col items-center gap-6">

            {/* Orbital diagram */}
            <div className="relative w-[420px] h-[460px]">

              {/* ISO Certified badge - top right */}
              <div className="absolute top-2 right-0 bg-green-500 text-white text-xs font-bold px-4 py-2 rounded-full shadow-lg flex items-center gap-1.5 z-20">
                <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
                ISO Certified
              </div>

              {/* Trusted & Certified badge - bottom center */}
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-red-600 text-white text-xs font-bold px-5 py-2.5 rounded-full shadow-lg flex items-center gap-2 z-20 whitespace-nowrap">
                🛡️ Trusted &amp; Certified
              </div>

              {/* Orbital rings — centered in the box */}
              <div className="absolute inset-0 flex items-center justify-center" style={{ marginBottom: '20px' }}>
                <div className="w-72 h-72 rounded-full border-2 border-dashed border-red-200 opacity-60 animate-spin" style={{ animationDuration: '30s' }} />
              </div>
              <div className="absolute inset-0 flex items-center justify-center" style={{ marginBottom: '20px' }}>
                <div className="w-48 h-48 rounded-full border border-red-100 opacity-50" />
              </div>

              {/* Center circle */}
              <div className="absolute inset-0 flex items-center justify-center" style={{ marginBottom: '20px' }}>
                <div className="w-40 h-40 rounded-full bg-white border-4 border-white shadow-2xl shadow-red-100 flex flex-col items-center justify-center z-10">
                  <Shield className="w-12 h-12 text-red-600 mb-1" strokeWidth={1.5} />
                  <p className="text-gray-900 font-bold text-lg leading-tight">RedShield</p>
                  <p className="text-red-600 font-bold text-lg leading-tight">Secure</p>
                  <p className="text-gray-400 text-xs mt-0.5">Est. 2020</p>
                </div>
              </div>

              {/* Top — CCTV */}
              <div className="absolute z-10" style={{ top: '4%', left: '50%', transform: 'translateX(-50%)' }}>
                <ServiceNode img={cctvImg} label="CCTV Solutions" path="/cctv" />
              </div>
              {/* Right — Security */}
              <div className="absolute z-10" style={{ top: '30%', right: '0%' }}>
                <ServiceNode img={securityImg} label="Security Services" path="/security" />
              </div>
              {/* Bottom-right — Manpower */}
              <div className="absolute z-10" style={{ bottom: '12%', right: '4%' }}>
                <ServiceNode img={manpowerImg} label="Manpower Supply" path="/manpower" />
              </div>
              {/* Bottom-left — Cash */}
              <div className="absolute z-10" style={{ bottom: '12%', left: '4%' }}>
                <ServiceNode img={cashImg} label="Cash Logistics" path="/cash-logistics" />
              </div>
              {/* Left — Fire Safety */}
              <div className="absolute z-10" style={{ top: '30%', left: '0%' }}>
                <ServiceNode img={fireSafetyImg} label="Fire Safety Solutions" path="/fire-safety" />
              </div>
            </div>

            {/* Stats row — below Trusted & Certified */}
            <div className="grid grid-cols-4 gap-3 w-full max-w-sm">
              {stats.map((s) => (
                <div key={s.label} className="bg-white border-2 border-gray-100 hover:border-red-200 rounded-2xl py-3 px-1 text-center transition-all hover:shadow-md group">
                  <div className="text-xl font-bold text-red-600 mb-0.5 group-hover:scale-110 transition-transform">{s.value}</div>
                  <div className="text-gray-500 text-xs font-medium leading-tight">{s.label}</div>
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

function ServiceNode({ img, label, path }) {
  return (
    <Link to={path} className="flex flex-col items-center gap-1.5 group">
      <div className="w-20 h-20 rounded-full bg-white border-2 border-red-100 shadow-lg flex items-center justify-center overflow-hidden p-2 group-hover:border-red-400 group-hover:shadow-red-200 transition-all">
        <img src={img} alt={label} className="w-full h-full object-contain group-hover:scale-110 transition-transform" />
      </div>
      <span className="text-gray-700 text-xs font-semibold text-center leading-tight max-w-20 group-hover:text-red-600 transition-colors">{label}</span>
    </Link>
  );
}
