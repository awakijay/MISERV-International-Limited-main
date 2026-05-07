import { Award, CheckCircle, Lightbulb, Target, Users } from 'lucide-react';

const teamImage = 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=1200';
const officeImage = 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&q=80&w=1200';

export function AboutSection() {
  const stats = [
    { value: '10+', label: 'Years Experience' },
    { value: '100+', label: 'Clients & Projects' },
    { value: '3', label: 'Core Practices' },
    { value: '24/7', label: 'Support Mindset' }
  ];

  const values = ['Integrity', 'Innovation', 'Quality', 'Safety', 'Sustainability', 'Client Focus'];

  return (
    <section id="about" className="section-band bg-white">
      <div className="brand-container">
        <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="relative">
            <img src={teamImage} alt="MISERV professional advisory team" className="h-[360px] w-full rounded-lg object-cover shadow-2xl shadow-slate-950/10 sm:h-[540px]" />
            <div className="absolute -bottom-6 left-4 right-4 rounded-lg border border-slate-200 bg-white p-4 shadow-xl sm:left-6 sm:right-6 sm:p-5">
              <div className="flex items-center gap-4">
                <div className="brand-icon shrink-0">
                  <Users size={24} />
                </div>
                <div>
                  <p className="font-bold text-slate-950">Integrated Delivery Team</p>
                  <p className="text-sm text-slate-600">Consulting, engineering, and procurement under one roof.</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <span className="section-kicker">About MISERV</span>
            <h2 className="section-title">A focused partner for smarter business and energy systems.</h2>
            <p className="section-copy">
              MISERV INTERNATIONAL LIMITED provides business consulting, engineering services, and procurement support with a strong focus on energy efficiency, renewable energy, and smart systems.
            </p>
            <p className="mt-4 leading-8 text-slate-600">
              We support clients from <strong className="text-slate-950">idea to design, sourcing, implementation, and optimization</strong>, delivering end-to-end solutions that improve performance and reduce operational risk.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              {stats.map((stat) => (
                <div key={stat.label} className="rounded-lg border border-slate-200 bg-sky-50/50 p-5">
                  <div className="text-3xl font-extrabold text-blue-900">{stat.value}</div>
                  <div className="mt-1 text-sm font-medium text-slate-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-20 grid gap-6 md:grid-cols-2">
          <div className="brand-card p-7">
            <div className="brand-icon mb-5">
              <Target size={24} />
            </div>
            <h3 className="text-2xl font-bold text-slate-950">Our Vision</h3>
            <p className="mt-3 leading-8 text-slate-600">
              To be a trusted African partner delivering innovative, sustainable, and technology-driven solutions that transform businesses and communities.
            </p>
          </div>

          <div className="brand-card p-7">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-50 text-blue-800">
              <Lightbulb size={24} />
            </div>
            <h3 className="text-2xl font-bold text-slate-950">Our Mission</h3>
            <p className="mt-3 leading-8 text-slate-600">
              To help organizations improve performance, reduce cost, and achieve sustainability through integrated consulting, engineering, and procurement services.
            </p>
          </div>
        </div>

        <div className="mt-6 grid overflow-hidden rounded-lg border border-slate-200 bg-[#061246] text-white lg:grid-cols-[0.85fr_1.15fr]">
          <img src={officeImage} alt="Modern office collaboration" className="h-full min-h-80 w-full object-cover opacity-80" />
          <div className="p-8 lg:p-10">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-white/10 text-sky-200">
              <Award size={24} />
            </div>
            <h3 className="text-2xl font-bold">Core Values</h3>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {values.map((value) => (
                <div key={value} className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/5 p-4">
                  <CheckCircle size={18} className="text-sky-300" />
                  <span className="font-semibold">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
