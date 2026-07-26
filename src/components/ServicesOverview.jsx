import { Shield, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import securityImg from '../assets/security.png';
import cctvImg from '../assets/cctv.png';
import fireSafetyImg from '../assets/fire-safety.png';
import cashImg from '../assets/cash-logistics.png';
import manpowerImg from '../assets/manpower.png';

const services = [
  {
    img: securityImg,
    title: 'Security Services',
    href: '/security',
    iconBg: 'bg-red-50',
    iconColor: 'text-red-600',
    badgeBg: 'bg-red-50',
    badgeText: 'text-red-600',
    badgeBorder: 'border-red-200',
    count: '13 Personnel Types',
    desc: '13 types of security personnel — armed, unarmed, VIP protection, bouncers and more.',
    svgIcon: (
      <svg className="w-7 h-7 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  },
  {
    img: cctvImg,
    title: 'CCTV Services',
    href: '/cctv',
    iconBg: 'bg-blue-50',
    iconColor: 'text-blue-600',
    badgeBg: 'bg-blue-50',
    badgeText: 'text-blue-600',
    badgeBorder: 'border-blue-200',
    count: '20+ Services',
    desc: 'HD/4K installation, AMC, remote monitoring, NVR/DVR, biometrics and more.',
    svgIcon: (
      <svg className="w-7 h-7 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.723v6.554a1 1 0 01-1.447.894L15 14M3 8a2 2 0 012-2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8z" />
      </svg>
    ),
  },
  {
    img: fireSafetyImg,
    title: 'Fire Safety Services',
    href: '/fire-safety',
    iconBg: 'bg-orange-50',
    iconColor: 'text-orange-600',
    badgeBg: 'bg-orange-50',
    badgeText: 'text-orange-600',
    badgeBorder: 'border-orange-200',
    count: '5 Categories',
    desc: 'Risk assessment, system installation, equipment supply, training and compliance.',
    svgIcon: (
      <svg className="w-7 h-7 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z" />
      </svg>
    ),
  },
  {
    img: cashImg,
    title: 'Cash Logistics',
    href: '/cash-logistics',
    iconBg: 'bg-yellow-50',
    iconColor: 'text-yellow-600',
    badgeBg: 'bg-yellow-50',
    badgeText: 'text-yellow-600',
    badgeBorder: 'border-yellow-200',
    count: '20 Services',
    desc: 'Secure cash transit, ATM management, vault security and 24×7 monitoring.',
    svgIcon: (
      <svg className="w-7 h-7 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
  },
  {
    img: manpowerImg,
    title: 'Man Power Services',
    href: '/manpower',
    iconBg: 'bg-purple-50',
    iconColor: 'text-purple-600',
    badgeBg: 'bg-purple-50',
    badgeText: 'text-purple-600',
    badgeBorder: 'border-purple-200',
    count: '8 Categories',
    desc: 'Verified office staff, housekeeping, drivers, technical and logistics personnel.',
    svgIcon: (
      <svg className="w-7 h-7 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
];

export default function ServicesOverview() {
  return (
    <section className="py-16 bg-white relative overflow-hidden">
      {/* faint shield bg */}
      <div className="absolute top-0 right-0 w-80 h-80 opacity-5 pointer-events-none">
        <svg viewBox="0 0 200 200" fill="#dc2626"><path d="M100 10 L180 40 L180 110 C180 155 100 190 100 190 C100 190 20 155 20 110 L20 40 Z" /></svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header + Shield side by side */}
        <div className="flex flex-col lg:flex-row items-center gap-8 mb-10">

          {/* Left — heading text */}
          <div className="flex-1 text-center lg:text-left">
            <span className="text-red-600 text-sm font-semibold uppercase tracking-widest">What We Offer</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mt-2 mb-4">
              Our <span className="text-red-600">5 Core</span> Services
            </h2>
            <p className="text-gray-500 text-base max-w-xl mb-3">
              From security guards to CCTV systems, fire safety to cash logistics —{' '}
              <span className="text-red-600 font-semibold">complete protection</span> under one roof.
            </p>
            <div className="flex items-center gap-3 justify-center lg:justify-start">
              <div className="w-12 h-px bg-red-300" />
              <Shield className="w-4 h-4 text-red-400" />
              <div className="w-12 h-px bg-red-300" />
            </div>
          </div>

          {/* Right — Big shield with security image */}
          <div className="flex items-center justify-center shrink-0">
            <div className="relative w-80 h-96">
              <svg viewBox="0 0 300 340" className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <clipPath id="shieldClipHeader">
                    <path d="M150 10 L280 55 L280 170 C280 255 150 330 150 330 C150 330 20 255 20 170 L20 55 Z" />
                  </clipPath>
                </defs>
                <path d="M150 10 L280 55 L280 170 C280 255 150 330 150 330 C150 330 20 255 20 170 L20 55 Z"
                  fill="none" stroke="#dc2626" strokeWidth="12" strokeLinejoin="round" />
                <image href={securityImg} x="20" y="10" width="260" height="320" clipPath="url(#shieldClipHeader)" preserveAspectRatio="xMidYMid slice" />
              </svg>
            </div>
          </div>

        </div>

        {/* Stats bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {[
            {
              label: 'Trusted', sub: 'Security Partner',
              svg: <svg className="w-8 h-8 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline strokeLinecap="round" strokeLinejoin="round" points="9 12 11 14 15 10" strokeWidth={1.8}/></svg>
            },
            {
              label: '1000+', sub: 'Happy Clients',
              svg: <svg className="w-8 h-8 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/></svg>
            },
            {
              label: '5+ Years', sub: 'Experience',
              svg: <svg className="w-8 h-8 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline strokeLinecap="round" strokeLinejoin="round" points="9 12 11 14 15 10" strokeWidth={1.8}/></svg>
            },
            {
              label: '24/7', sub: 'Support',
              svg: <svg className="w-8 h-8 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><circle cx="12" cy="12" r="10" strokeDasharray="4 2"/><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6l4 2"/></svg>
            },
          ].map((s) => (
            <div key={s.label} className="flex flex-col items-center gap-2 py-4">
              <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center">
                {s.svg}
              </div>
              <p className="text-gray-900 font-bold text-base leading-tight text-center">{s.label}</p>
              <p className="text-gray-500 text-xs text-center">{s.sub}</p>
            </div>
          ))}
        </div>

        {/* Main layout: 5 service cards + custom card */}
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {services.map(({ img, svgIcon, title, desc, href, iconBg, badgeBg, badgeText, badgeBorder, count }) => (
            <Link key={title} to={href}
              className="bg-white border border-gray-200 hover:border-red-300 rounded-2xl p-4 group hover:shadow-lg hover:shadow-red-50 transition-all shadow-sm flex items-center gap-4 h-32">

              {/* image with icon overlapping bottom-right */}
              <div className="relative shrink-0 w-20 h-20">
                <div className="w-20 h-20 rounded-xl overflow-hidden bg-red-50">
                  <img src={img} alt={title} className="w-full h-full object-cover" />
                </div>
                <div className={`absolute -bottom-2 -right-2 w-8 h-8 ${iconBg} border-2 border-white rounded-full flex items-center justify-center shadow-md group-hover:scale-110 transition-transform`}>
                  {svgIcon}
                </div>
              </div>

              {/* content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-1 mb-1">
                  <h3 className="text-gray-900 font-bold text-base group-hover:text-red-600 transition-colors leading-tight">{title}</h3>
                  <span className={`shrink-0 text-xs font-semibold ${badgeText} ${badgeBg} px-2 py-0.5 rounded-full border ${badgeBorder}`}>
                    {count}
                  </span>
                </div>
                <p className="text-gray-500 text-xs leading-relaxed mb-2">{desc}</p>
                <div className="flex items-center justify-between">
                  <span className="text-red-600 text-xs font-semibold">View Details</span>
                  <ArrowRight className="w-3.5 h-3.5 text-red-600 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}

            {/* Need Custom Solution card — sits beside Manpower in the last row */}
            <div className="bg-red-600 rounded-2xl px-6 py-4 flex items-center gap-4 shadow-lg shadow-red-200 h-32">
              <Shield className="w-10 h-10 text-white shrink-0" strokeWidth={1.5} />
              <div className="flex-1 text-left">
                <h3 className="text-white font-bold text-base mb-1">Need Custom Solution?</h3>
                <p className="text-red-100 text-xs mb-3 leading-relaxed">Tailored security package for your unique requirements.</p>
                <Link to="/contact"
                  className="inline-flex items-center gap-1.5 bg-white hover:bg-red-50 text-red-600 px-4 py-1.5 rounded-lg font-semibold transition-all text-xs">
                  Get Free Quote <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
        </div>



      </div>
    </section>
  );
}
