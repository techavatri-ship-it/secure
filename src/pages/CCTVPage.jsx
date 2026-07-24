import { Camera, ChevronRight, Phone, Wifi, Monitor, Wrench, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const services = [
  { icon: Camera, title: 'CCTV Installation', color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-200', items: ['HD & 4K CCTV Camera Installation', 'IP Camera Installation', 'Analog Camera Installation', 'PTZ Camera Setup', 'Dome & Bullet Camera Installation', 'Night Vision Camera Installation'] },
  { icon: Wifi, title: 'Wireless & Smart Systems', color: 'text-purple-600', bg: 'bg-purple-50', border: 'border-purple-200', items: ['Wireless CCTV System Setup', 'Remote Mobile Viewing Setup', 'Video Door Phone Installation', 'Biometric Attendance System', 'Access Control System Installation', 'Intercom System Installation'] },
  { icon: Monitor, title: 'Recording & Storage', color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-500/20', items: ['Network Video Recorder (NVR) Installation', 'Digital Video Recorder (DVR) Installation', 'Cloud Storage Solutions', 'Local Storage Setup', 'Backup & Redundancy Systems', 'Data Retention Management'] },
  { icon: Wrench, title: 'Maintenance & Support', color: 'text-orange-600', bg: 'bg-orange-50', border: 'border-orange-200', items: ['CCTV Maintenance & AMC', 'CCTV Repair & Troubleshooting', 'CCTV System Upgrade', 'Health Check & Preventive Maintenance', 'Existing System Relocation', '24/7 Technical Support'] },
];

const pricing = [
  { name: 'Basic Package', price: '₹15,000', features: ['4 HD Cameras (2MP)', '4 Channel DVR', '500GB Hard Disk', 'Basic Installation', 'Power Supply & Cables', '3 Months Warranty'] },
  { name: 'Professional Package', price: '₹35,000', popular: true, features: ['8 Full HD Cameras (4MP)', '8 Channel NVR', '1TB Hard Disk', 'Professional Installation', 'Remote Mobile Viewing', '1 Year AMC'] },
  { name: 'Enterprise Package', price: '₹75,000+', features: ['16+ 4K Cameras', '16 Channel NVR', '4TB+ Hard Disk', 'Complete Installation', 'Cloud Backup', 'Lifetime Support'] },
];

const industries = ['Residential Societies', 'Apartments & Villas', 'Offices & Corporate', 'Factories & Warehouses', 'Retail Shops', 'Schools & Colleges', 'Hospitals', 'Hotels & Restaurants', 'Banks & ATMs', 'Construction Sites', 'Government Buildings', 'Parking Lots'];

export default function CCTVPage() {
  return (
    <div className="min-h-screen bg-white">

      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden bg-white">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-200 rounded-full px-4 py-2 mb-6">
              <Camera className="w-4 h-4 text-blue-600" />
              <span className="text-blue-600 text-sm font-medium">CCTV Services</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Professional <span className="text-red-600">CCTV Solutions</span>
            </h1>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto mb-8">
              Complete surveillance systems from HD/4K installation to maintenance. Monitor your premises 24/7 with cutting-edge technology.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/contact" className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-gray-900 px-8 py-4 rounded-xl font-semibold transition-all hover:shadow-lg hover:shadow-red-100">
                Get Free Quote <ChevronRight className="w-5 h-5" />
              </Link>
              <a href="tel:+911234567890" className="inline-flex items-center gap-2 border border-gray-300 hover:border-red-400 text-gray-900 px-8 py-4 rounded-xl font-semibold transition-all hover:bg-red-50">
                <Phone className="w-5 h-5 text-red-600" /> Call Expert
              </a>
            </div>
          </div>

          {/* Features */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: CheckCircle, title: 'HD & 4K Quality', desc: 'Crystal clear footage with latest high-resolution cameras.' },
              { icon: Wifi, title: 'Remote Access', desc: 'View live footage from anywhere via mobile or computer.' },
              { icon: Monitor, title: '24/7 Recording', desc: 'Continuous recording with motion detection and smart alerts.' },
              { icon: Camera, title: 'Secure Storage', desc: 'Encrypted cloud and local storage with backup options.' },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-gray-50 border border-gray-200 rounded-2xl p-6 hover:border-blue-500/50 transition-all">
                <Icon className="w-10 h-10 text-blue-600 mb-4" />
                <h3 className="text-gray-900 font-semibold mb-2">{title}</h3>
                <p className="text-gray-500 text-sm">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Our <span className="text-red-600">CCTV Services</span></h2>
            <p className="text-gray-600 text-lg">End-to-end surveillance solutions for every requirement</p>
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            {services.map(({ icon: Icon, title, color, bg, border, items }) => (
              <div key={title} className={`bg-white border ${border} rounded-2xl p-7 hover:border-red-400 transition-all`}>
                <div className="flex items-center gap-3 mb-6">
                  <div className={`w-12 h-12 ${bg} rounded-xl flex items-center justify-center`}>
                    <Icon className={`w-6 h-6 ${color}`} />
                  </div>
                  <h3 className="text-gray-900 font-bold text-xl">{title}</h3>
                </div>
                <ul className="space-y-3">
                  {items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-gray-600 text-sm">
                      <ChevronRight className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />{item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">CCTV Installation <span className="text-red-600">Packages</span></h2>
            <p className="text-gray-600 text-lg">Transparent pricing with no hidden charges</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {pricing.map((pkg) => (
              <div key={pkg.name} className={`bg-gray-50 border ${pkg.popular ? 'border-red-500' : 'border-gray-200'} rounded-2xl p-7 relative ${pkg.popular ? 'scale-105' : ''}`}>
                {pkg.popular && <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-red-600 text-gray-900 text-xs font-bold px-4 py-1 rounded-full">MOST POPULAR</div>}
                <h3 className="text-gray-900 font-bold text-xl mb-2">{pkg.name}</h3>
                <div className="flex items-baseline gap-2 mb-6">
                  <span className="text-3xl font-bold text-red-600">{pkg.price}</span>
                  <span className="text-gray-400 text-sm">onwards</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {pkg.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-gray-600 text-sm">
                      <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />{f}
                    </li>
                  ))}
                </ul>
                <a href="#contact" className={`block text-center py-3 rounded-xl font-semibold transition-colors ${pkg.popular ? 'bg-red-600 hover:bg-red-700 text-gray-900' : 'bg-slate-700 hover:bg-slate-600 text-gray-900'}`}>
                  Get This Package
                </a>
              </div>
            ))}
          </div>
          <p className="text-center text-gray-400 text-sm mt-8">*Prices may vary based on site requirements and customization</p>
        </div>
      </section>

      {/* Industries */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Industries We <span className="text-red-600">Serve</span></h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {industries.map((ind) => (
              <div key={ind} className="bg-white border border-gray-200 rounded-xl p-4 text-center hover:border-red-400 transition-colors">
                <p className="text-gray-600 text-sm">{ind}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Camera className="w-16 h-16 text-blue-600 mx-auto mb-6" />
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">Ready to Install CCTV System?</h2>
          <p className="text-gray-600 text-lg mb-8">Get a free site survey and customized CCTV proposal. Our technical team will visit your location.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-gray-900 px-8 py-4 rounded-xl font-semibold transition-all hover:shadow-lg hover:shadow-red-100">
              Request Free Site Survey <ChevronRight className="w-5 h-5" />
            </Link>
            <Link to="/" className="inline-flex items-center justify-center gap-2 border border-gray-300 hover:border-red-400 text-gray-900 px-8 py-4 rounded-xl font-semibold transition-all">Back to Home</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
