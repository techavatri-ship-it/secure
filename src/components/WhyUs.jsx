import { Shield, Clock, BadgeCheck, Users, MapPin, CheckCircle, HeadphonesIcon, Zap, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState, useEffect } from 'react';

const reasons = [
  { icon: Shield,         title: 'PSARA Licensed',        desc: 'Fully licensed under PSARA — operating with complete legal compliance.',          stat: '100%', statLabel: 'Legal' },
  { icon: BadgeCheck,     title: 'ISO 9001:2015 Certified',desc: 'Quality management certified ensuring consistent service delivery.',              stat: 'ISO',  statLabel: 'Certified' },
  { icon: Users,          title: 'Expert Personnel',       desc: 'Ex-servicemen, background-verified and trained for diverse security scenarios.',  stat: '500+', statLabel: 'Guards' },
  { icon: Clock,          title: '5+ Years Experience',    desc: 'Over 5 years of trusted security solutions across India.',                        stat: '5+',   statLabel: 'Years' },
  { icon: MapPin,         title: 'Pan India Presence',     desc: 'Operational across all major cities and states with consistent service.',         stat: 'PAN',  statLabel: 'India' },
  { icon: HeadphonesIcon, title: '24/7 Support',           desc: 'Round-the-clock command center for immediate response to any situation.',         stat: '24/7', statLabel: 'Active' },
  { icon: Zap,            title: 'Quick Deployment',       desc: 'Rapid mobilization of trained personnel within 24-48 hours.',                    stat: '24h',  statLabel: 'Deploy' },
  { icon: CheckCircle,    title: 'Compliance Guaranteed',  desc: 'PF, ESI, minimum wages and all labor law compliances handled by us.',             stat: '✓',    statLabel: 'Compliant' },
];

const testimonials = [
  { name: 'Bhavesh Patel',    role: 'Owner, Patel Kirana Store',        location: 'Surat',  text: 'RedShieldSecure guards are very professional. Our shop has had zero incidents for over a year. Highly reliable service, fully satisfied.' },
  { name: 'Hina Shah',        role: 'Manager, Shah Saree Center',       location: 'Surat',  text: 'CCTV installation was done very neatly. Camera quality is excellent and the price was reasonable. Strongly recommend to all shopkeepers.' },
  { name: 'Nilesh Desai',     role: 'Proprietor, Desai Medical Store',  location: 'Surat',  text: 'Fire safety training and equipment supply both were excellent. Staff conducted a proper drill for our team. Best security service in Surat.' },
  { name: 'Priti Mehta',      role: 'Principal, Mehta English School',  location: 'Surat',  text: 'We hired guards for our school. Both students and parents feel safe. Guards are disciplined, punctual and always alert on duty.' },
  { name: 'Rajesh Soni',      role: 'Owner, Soni Jewellery Shop',       location: 'Surat',  text: 'Used their cash logistics for jewellery transport. Every delivery was safe and on time. The team is very trustworthy and professional.' },
  { name: 'Manisha Joshi',    role: 'Owner, Joshi Guest House',         location: 'Surat',  text: 'Hired security guards and CCTV both for our guest house. Guests always feel secure. Management is tension-free. Thank you RedShieldSecure!' },
];

function TestimonialCarousel() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);

  const goTo = (idx) => {
    if (animating) return;
    setAnimating(true);
    setTimeout(() => {
      setCurrent(idx);
      setAnimating(false);
    }, 300);
  };

  const prev = () => goTo((current - 1 + testimonials.length) % testimonials.length);
  const next = () => goTo((current + 1) % testimonials.length);

  useEffect(() => {
    const timer = setInterval(() => {
      goTo((current + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [current]);

  const { name, role, text, location } = testimonials[current];

  return (
    <div className="max-w-3xl mx-auto">
      {/* Card */}
      <div className={`bg-white border border-gray-100 rounded-3xl p-8 shadow-lg relative overflow-hidden transition-opacity duration-300 ${animating ? 'opacity-0' : 'opacity-100'}`}>
        {/* Top red bar */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-red-600 rounded-t-3xl" />
        {/* Big quote */}
        <span className="absolute top-6 right-8 text-8xl text-red-50 font-serif leading-none select-none">"</span>

        {/* Stars */}
        <div className="flex gap-1 mb-5">
          {[...Array(5)].map((_, i) => (
            <svg key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" viewBox="0 0 20 20">
              <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
            </svg>
          ))}
        </div>

        {/* Review */}
        <p className="text-gray-700 text-lg leading-relaxed mb-8 relative z-10 min-h-[80px]">"{text}"</p>

        {/* Author row */}
        <div className="flex items-center justify-between border-t border-gray-100 pt-5">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center text-white font-bold text-lg shrink-0">
              {name[0]}
            </div>
            <div>
              <p className="text-gray-900 font-bold text-base">{name}</p>
              <p className="text-gray-400 text-sm">{role}</p>
            </div>
          </div>
          <span className="bg-red-50 text-red-600 text-xs font-semibold px-3 py-1 rounded-full border border-red-100 flex items-center gap-1">
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            {location}
          </span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-6 mt-6">
        <button onClick={prev} className="w-10 h-10 rounded-full border border-gray-200 hover:border-red-400 hover:bg-red-50 flex items-center justify-center transition-all">
          <ChevronLeft className="w-5 h-5 text-gray-500 hover:text-red-600" />
        </button>

        {/* Dots */}
        <div className="flex gap-2">
          {testimonials.map((_, i) => (
            <button key={i} onClick={() => goTo(i)}
              className={`rounded-full transition-all duration-300 ${i === current ? 'w-6 h-2.5 bg-red-600' : 'w-2.5 h-2.5 bg-gray-200 hover:bg-red-300'}`} />
          ))}
        </div>

        <button onClick={next} className="w-10 h-10 rounded-full border border-gray-200 hover:border-red-400 hover:bg-red-50 flex items-center justify-center transition-all">
          <ChevronRight className="w-5 h-5 text-gray-500 hover:text-red-600" />
        </button>
      </div>
    </div>
  );
}

export default function WhyUs() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-14">
          <span className="text-red-600 text-sm font-semibold uppercase tracking-widest">Why Choose Us</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mt-3 mb-4">
            The RedShield <span className="text-red-600">Advantage</span>
          </h2>
          <p className="text-gray-500 text-base max-w-2xl mx-auto">
            We don't just provide security — we deliver peace of mind.
          </p>
        </div>

        {/* Reasons grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-20">
          {reasons.map(({ icon: Icon, title, desc, stat, statLabel }) => (
            <div key={title}
              className="bg-white border border-gray-200 rounded-2xl p-6 hover:border-red-300 hover:shadow-xl hover:shadow-red-50 hover:-translate-y-1 transition-all group relative overflow-hidden">

              {/* faint stat watermark */}
              <span className="absolute top-3 right-4 text-4xl font-black text-gray-100 group-hover:text-red-50 transition-colors select-none pointer-events-none">
                {stat}
              </span>

              {/* icon */}
              <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center mb-4 group-hover:bg-red-600 transition-colors">
                <Icon className="w-6 h-6 text-red-600 group-hover:text-white transition-colors" />
              </div>

              <h4 className="text-gray-900 font-bold text-base mb-2 group-hover:text-red-600 transition-colors">{title}</h4>
              <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>

              {/* bottom accent line */}
              <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-red-500 group-hover:w-full transition-all duration-300" />
            </div>
          ))}
        </div>

        {/* Testimonials carousel */}
        <div className="text-center mb-10">
          <span className="text-red-600 text-sm font-semibold uppercase tracking-widest">Client Reviews</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-3">
            What Our Clients <span className="text-red-600">Say</span>
          </h2>
        </div>

        <TestimonialCarousel />

      </div>
    </section>
  );
}
