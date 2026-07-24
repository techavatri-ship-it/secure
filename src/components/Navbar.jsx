import { useState, useEffect } from 'react';
import { Menu, X, Shield, ChevronDown } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const services = [
  { name: 'Security Services', href: '/security' },
  { name: 'CCTV Services', href: '/cctv' },
  { name: 'Fire Safety Services', href: '/fire-safety' },
  { name: 'Cash Logistics', href: '/cash-logistics' },
  { name: 'Man Power Services', href: '/manpower' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-lg border-b border-gray-100' : 'bg-white/95 backdrop-blur-sm'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">

          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center group-hover:bg-red-700 transition-colors shadow-md shadow-red-200">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-baseline">
                <span className="text-gray-900 font-bold text-xl tracking-wide">RedShield</span>
                <span className="text-red-600 font-bold text-xl">Secure</span>
              </div>
              <p className="text-gray-500 text-xs -mt-0.5">Security Solutions</p>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            <Link to="/" className="text-gray-700 hover:text-red-600 transition-colors text-sm font-medium">Home</Link>
            {isHome && <a href="#about" className="text-gray-700 hover:text-red-600 transition-colors text-sm font-medium">About</a>}

            <div className="relative" onMouseEnter={() => setDropdownOpen(true)} onMouseLeave={() => setDropdownOpen(false)}>
              <button className="flex items-center gap-1 text-gray-700 hover:text-red-600 transition-colors text-sm font-medium">
                Services <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`} />
              </button>
              {dropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-56 bg-white border border-gray-100 rounded-xl shadow-xl py-2">
                  {services.map((s) => (
                    <Link key={s.name} to={s.href} className="block px-4 py-3 text-sm text-gray-700 hover:text-red-600 hover:bg-red-50 transition-colors">
                      {s.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {isHome && <a href="#industries" className="text-gray-700 hover:text-red-600 transition-colors text-sm font-medium">Industries</a>}
            <Link to="/contact" className="text-gray-700 hover:text-red-600 transition-colors text-sm font-medium">Contact</Link>
            <Link to="/contact" className="bg-red-600 hover:bg-red-700 text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-all hover:shadow-lg hover:shadow-red-200">
              Get Quote
            </Link>
          </div>

          <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden text-gray-700 p-2 rounded-lg hover:bg-gray-100 transition-colors">
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 shadow-lg">
          <div className="px-4 py-6 space-y-3">
            <Link to="/" onClick={() => setIsOpen(false)} className="block text-gray-700 hover:text-red-600 py-2 text-sm font-medium">Home</Link>
            {isHome && (
              <>
                <a href="#about" onClick={() => setIsOpen(false)} className="block text-gray-700 hover:text-red-600 py-2 text-sm font-medium">About</a>
                <a href="#industries" onClick={() => setIsOpen(false)} className="block text-gray-700 hover:text-red-600 py-2 text-sm font-medium">Industries</a>
              </>
            )}
            <Link to="/contact" onClick={() => setIsOpen(false)} className="block text-gray-700 hover:text-red-600 py-2 text-sm font-medium">Contact</Link>
            <div className="border-t border-gray-100 pt-4">
              <p className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-3">Services</p>
              {services.map((s) => (
                <Link key={s.name} to={s.href} onClick={() => setIsOpen(false)} className="block text-gray-700 hover:text-red-600 py-2 text-sm">
                  {s.name}
                </Link>
              ))}
            </div>
            <Link to="/contact" onClick={() => setIsOpen(false)} className="block bg-red-600 hover:bg-red-700 text-white text-center py-3 rounded-lg font-semibold transition-colors mt-4">
              Get Free Quote
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
