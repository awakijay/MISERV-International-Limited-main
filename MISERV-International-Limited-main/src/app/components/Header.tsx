import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from './ui/button';
import { useLocation, useNavigate } from 'react-router-dom';
import logo from '../../assets/Mlogo.png';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/services', label: 'Services' },
    { path: '/why-us', label: 'Why Us' },
    { path: '/markets', label: 'Markets' },
    { path: '/governance', label: 'Governance' },
    { path: '/contact', label: 'Contact' }
  ];

  const isActive = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
        isScrolled
          ? 'border-slate-200 bg-white/95 shadow-sm backdrop-blur-xl'
          : 'border-white/50 bg-white/85 backdrop-blur-xl'
      }`}
    >
      <div className="brand-container">
        <div className="flex h-20 items-center justify-between gap-4">
          <button
            onClick={() => navigate('/')}
            className="flex min-w-0 items-center gap-3 text-left"
            aria-label="Go to MISERV home"
          >
            <span className="flex h-12 w-28 items-center justify-center rounded-md border border-slate-200 bg-white px-2 shadow-sm sm:w-36">
              <img src={logo} alt="MISERV International Limited" className="h-9 w-full object-contain" />
            </span>
            <span className="hidden min-w-0 sm:block">
              <span className="block text-xl font-extrabold leading-none tracking-normal text-slate-950">
                MISERV
              </span>
              <span className="mt-1 block text-xs font-semibold uppercase tracking-[0.18em] text-sky-700">
                International Limited
              </span>
            </span>
          </button>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            {navItems.map((item) => (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`rounded-md px-3 py-2 text-sm font-semibold transition-colors ${
                  isActive(item.path)
                    ? 'bg-sky-50 text-blue-950'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-slate-950'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href="tel:+2349019319394"
              className="text-sm font-semibold text-slate-700 hover:text-sky-700"
            >
              +234 901 931 9394
            </a>
            <Button onClick={() => navigate('/contact')} className="brand-button">
              Start a Project
            </Button>
          </div>

          <button
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-800 shadow-sm lg:hidden"
            onClick={() => setIsMobileMenuOpen((open) => !open)}
            aria-label="Toggle navigation menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="border-t border-slate-200 py-4 lg:hidden">
            <nav className="grid gap-1" aria-label="Mobile navigation">
              {navItems.map((item) => (
                <button
                  key={item.path}
                  onClick={() => navigate(item.path)}
                  className={`rounded-md px-4 py-3 text-left text-sm font-semibold transition-colors ${
                    isActive(item.path)
                      ? 'bg-sky-50 text-blue-950'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <Button onClick={() => navigate('/contact')} className="brand-button mt-3 w-full">
                Start a Project
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
