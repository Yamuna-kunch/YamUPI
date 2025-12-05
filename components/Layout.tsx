import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight, Mail } from 'lucide-react';
import { Logo } from './Logo';
import { EXTERNAL_LINKS } from '../constants';
import { DemoModal } from './DemoModal';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDemoOpen, setIsDemoOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Features', path: '/#features' },
    { name: 'Pricing', path: '/#pricing' },
    { name: 'FAQ', path: '/#faq' },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 font-sans">
      <DemoModal isOpen={isDemoOpen} onClose={() => setIsDemoOpen(false)} />
      
      {/* Navbar */}
      <header 
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled ? 'bg-white/80 backdrop-blur-md shadow-md py-3' : 'bg-transparent py-5'
        }`}
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <Logo className="h-10 w-10 text-brand-600 transition-transform group-hover:scale-110" />
              <span className="text-xl md:text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-700 to-brand-500">
                Yam UPI
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  to={link.path}
                  className="text-sm font-medium text-gray-700 hover:text-brand-600 transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              <div className="h-4 w-px bg-gray-300 mx-2"></div>
               <button 
                onClick={() => setIsDemoOpen(true)}
                className="text-sm font-medium text-brand-600 hover:text-brand-700"
              >
                Live Demo
              </button>
              <a 
                href={EXTERNAL_LINKS.LOGIN} 
                className="text-sm font-medium text-gray-700 hover:text-brand-600"
              >
                Login
              </a>
              <a 
                href={EXTERNAL_LINKS.SIGNUP}
                className="px-5 py-2.5 bg-brand-600 text-white text-sm font-semibold rounded-full hover:bg-brand-700 transition-all shadow-lg shadow-brand-500/30 flex items-center gap-2"
              >
                Sign Up <ArrowRight size={16} />
              </a>
            </nav>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2 text-gray-700"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-30 bg-white pt-20 px-4 md:hidden animate-in slide-in-from-top-10 duration-200">
          <div className="flex flex-col gap-4">
             {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  to={link.path}
                  className="text-lg font-medium text-gray-900 border-b border-gray-100 pb-2"
                >
                  {link.name}
                </Link>
              ))}
               <button 
                onClick={() => setIsDemoOpen(true)}
                className="text-lg font-medium text-left text-brand-600 border-b border-gray-100 pb-2"
              >
                Live Demo
              </button>
              <div className="flex flex-col gap-3 mt-4">
                <a 
                  href={EXTERNAL_LINKS.LOGIN} 
                  className="w-full text-center py-3 border border-gray-300 rounded-lg font-medium text-gray-700"
                >
                  Login
                </a>
                <a 
                  href={EXTERNAL_LINKS.SIGNUP}
                  className="w-full text-center py-3 bg-brand-600 text-white rounded-lg font-medium"
                >
                  Create Account
                </a>
              </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-grow pt-20">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 border-t border-gray-800">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                 <Logo className="h-8 w-8 text-white" />
                 <span className="text-xl font-bold">Yam UPI</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Empowering businesses with seamless, secure, and instant UPI payment solutions.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4 text-gray-100">Product</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link to="/#features" className="hover:text-brand-400">Features</Link></li>
                <li><Link to="/#pricing" className="hover:text-brand-400">Pricing</Link></li>
                <li><button onClick={() => setIsDemoOpen(true)} className="hover:text-brand-400">Demo</button></li>
                <li><a href={EXTERNAL_LINKS.LOGIN} className="hover:text-brand-400">Login</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-gray-100">Legal</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link to="/privacy" className="hover:text-brand-400">Privacy Policy</Link></li>
                <li><Link to="/terms" className="hover:text-brand-400">Terms of Service</Link></li>
                <li><Link to="/refund" className="hover:text-brand-400">Refund Policy</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-gray-100">Contact</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li className="flex items-center gap-2">
                  <Mail size={16} />
                  <a href={`mailto:${EXTERNAL_LINKS.SUPPORT_EMAIL}`} className="hover:text-white transition-colors">
                    {EXTERNAL_LINKS.SUPPORT_EMAIL}
                  </a>
                </li>
                <li>
                  <span className="block mt-2 text-xs text-gray-500">24x7 WhatsApp Support Available</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-500">
              © {new Date().getFullYear()} Yam UPI. All rights reserved.
            </p>
            <div className="flex gap-4">
              {/* Social icons could go here */}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
