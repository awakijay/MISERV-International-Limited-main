import { Facebook, Linkedin, Mail, MapPin, Phone, Twitter } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import logo from '../../assets/Mlogo.png';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const navigate = useNavigate();

  const links = [
    { label: 'About', path: '/about' },
    { label: 'Services', path: '/services' },
    { label: 'Why Us', path: '/why-us' },
    { label: 'Markets', path: '/markets' },
    { label: 'Governance', path: '/governance' },
    { label: 'Contact', path: '/contact' }
  ];

  return (
    <footer className="bg-[#061246] text-white">
      <div className="brand-container py-14">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_0.8fr_0.8fr]">
          <div>
            <button onClick={() => navigate('/')} className="flex items-center gap-3 text-left">
              <span className="flex h-12 w-32 items-center justify-center rounded-md bg-white px-2">
                <img src={logo} alt="MISERV International Limited" className="h-9 w-full object-contain" />
              </span>
              <span>
                <span className="block text-xl font-extrabold leading-none">MISERV</span>
                <span className="mt-1 block text-xs font-semibold uppercase tracking-[0.18em] text-sky-300">
                  International Limited
                </span>
              </span>
            </button>
            <p className="mt-5 max-w-xl leading-8 text-slate-300">
              Integrated consulting, engineering, and procurement solutions for organizations building more efficient, resilient, and sustainable operations.
            </p>
            <div className="mt-6 grid gap-3 text-sm text-slate-300">
              <a href="mailto:info@miservintltd.com" className="flex items-center gap-3 hover:text-white">
                <Mail size={17} className="text-sky-300" />
                info@miservintltd.com
              </a>
              <a href="tel:+2349019319394" className="flex items-center gap-3 hover:text-white">
                <Phone size={17} className="text-sky-300" />
                +234 901 931 9394
              </a>
              <div className="flex items-center gap-3">
                <MapPin size={17} className="text-sky-300" />
                Lagos, Abuja & Port Harcourt, Nigeria
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.18em] text-slate-400">Company</h3>
            <div className="mt-5 grid gap-3">
              {links.map((link) => (
                <button
                  key={link.path}
                  onClick={() => navigate(link.path)}
                  className="text-left text-sm font-medium text-slate-300 hover:text-white"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.18em] text-slate-400">Capabilities</h3>
            <ul className="mt-5 grid gap-3 text-sm text-slate-300">
              <li>Business strategy</li>
              <li>Solar and hybrid power</li>
              <li>Smart energy systems</li>
              <li>Technical procurement</li>
              <li>ISO and HSE advisory</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-5 border-t border-white/10 pt-6 md:flex-row md:items-center md:justify-between">
          <p className="text-sm text-slate-400">
            Copyright {currentYear} MISERV INTERNATIONAL LIMITED. All rights reserved.
          </p>
          <div className="flex items-center gap-3">
            {[
              { icon: Linkedin, label: 'LinkedIn' },
              { icon: Facebook, label: 'Facebook' },
              { icon: Twitter, label: 'Twitter' }
            ].map((item) => (
              <a
                key={item.label}
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-md border border-white/10 bg-white/5 text-slate-300 transition-colors hover:bg-sky-700 hover:text-white"
                aria-label={item.label}
              >
                <item.icon size={18} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
