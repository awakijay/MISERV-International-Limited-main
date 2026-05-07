import { motion } from 'motion/react';
import {
  ArrowRight,
  Award,
  BatteryCharging,
  CheckCircle,
  Factory,
  Gauge,
  Package,
  PanelsTopLeft,
  ShieldCheck,
  Sparkles,
  Sun,
  TrendingUp,
  Zap
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { useNavigate } from 'react-router-dom';

const heroImage = 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&q=80&w=1800';
const solarImage = 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&q=80&w=1400';
const teamImage = 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1200';
const engineerImage = 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=1200';

export function HomePage() {
  const navigate = useNavigate();

  const fadeUp = {
    hidden: { opacity: 0, y: 26 },
    visible: { opacity: 1, y: 0 }
  };

  const services = [
    {
      icon: TrendingUp,
      title: 'Business Consulting',
      text: 'Strategy, feasibility studies, process improvement, energy advisory, and ISO readiness.',
      tone: 'text-blue-900 bg-blue-50',
      image: teamImage
    },
    {
      icon: Sun,
      title: 'Energy Engineering',
      text: 'Solar PV, hybrid power systems, BESS, smart metering, audits, and O&M support.',
      tone: 'text-sky-800 bg-sky-50',
      image: solarImage
    },
    {
      icon: Package,
      title: 'Procurement Support',
      text: 'Technical sourcing, vendor evaluation, contract support, logistics, and supply chain control.',
      tone: 'text-emerald-800 bg-emerald-50',
      image: engineerImage
    }
  ];

  const proofPoints = [
    { value: '10+', label: 'Years of delivery' },
    { value: '100+', label: 'Projects supported' },
    { value: '24/7', label: 'Operational support' }
  ];

  const orbitItems = [
    { icon: Sun, label: 'Solar PV' },
    { icon: Gauge, label: 'Smart EMS' },
    { icon: BatteryCharging, label: 'BESS' },
    { icon: PanelsTopLeft, label: 'Procurement' }
  ];

  return (
    <div className="min-h-screen bg-background pt-20">
      <section className="relative overflow-hidden bg-[#061246] text-white">
        <img
          src={heroImage}
          alt="Modern consulting and engineering workspace"
          className="absolute inset-0 h-full w-full scale-105 object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(3,8,72,0.98),rgba(4,29,86,0.86),rgba(7,120,156,0.36))]" />
        <div className="absolute inset-0 opacity-35 [background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:72px_72px]" />

        <div className="brand-container relative grid min-h-[calc(100svh-5rem)] items-center gap-10 py-16 sm:py-20 lg:grid-cols-[1.05fr_0.95fr]">
          <motion.div
            className="max-w-3xl"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <motion.div
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-sky-100 backdrop-blur"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.55 }}
            >
              <Sparkles size={14} className="text-cyan-200" />
              Consulting. Engineering. Procurement.
            </motion.div>
            <motion.h1
              className="text-4xl font-extrabold leading-[1.06] tracking-normal sm:text-5xl md:text-6xl lg:text-7xl"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.65 }}
            >
              Integrated solutions for efficient, resilient growth.
            </motion.h1>
            <motion.p
              className="mt-6 max-w-2xl text-lg leading-8 text-slate-200 md:text-xl"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.65 }}
            >
              MISERV helps organizations move from strategy to implementation with practical business advisory, renewable energy engineering, and dependable procurement support.
            </motion.p>

            <motion.div
              className="mt-9 flex flex-col gap-3 sm:flex-row"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.55 }}
            >
              <Button size="lg" onClick={() => navigate('/contact')} className="brand-button h-12 px-6">
                Start a Project
                <ArrowRight className="ml-2" size={18} />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => navigate('/services')}
                className="h-12 rounded-md border-white/40 bg-white/10 px-6 text-white hover:bg-white hover:text-slate-950"
              >
                View Services
              </Button>
            </motion.div>

            <motion.div
              className="mt-10 grid max-w-2xl gap-3 sm:grid-cols-3"
              initial="hidden"
              animate="visible"
              transition={{ staggerChildren: 0.09, delayChildren: 0.6 }}
            >
              {[
                { icon: ShieldCheck, label: 'HSE-led delivery' },
                { icon: Zap, label: 'Energy intelligence' },
                { icon: Award, label: 'Quality focused' }
              ].map((item) => (
                <motion.div
                  key={item.label}
                  variants={fadeUp}
                  className="rounded-lg border border-white/15 bg-white/10 p-4 backdrop-blur"
                >
                  <item.icon className="mb-3 text-cyan-200" size={22} />
                  <p className="text-sm font-semibold text-white">{item.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 42 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.25, duration: 0.75, ease: 'easeOut' }}
          >
            <div className="absolute -inset-4 rounded-[2rem] bg-cyan-400/20 blur-2xl" />
            <div className="brand-panel relative overflow-hidden bg-white text-slate-950">
              <div className="relative h-72 sm:h-96">
              <img src={solarImage} alt="Solar energy installation" className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/10 to-transparent" />
                <div className="absolute left-5 top-5 rounded-full border border-white/20 bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-white backdrop-blur">
                  Smart Energy Delivery
                </div>
                {orbitItems.map((item, index) => (
                  <motion.div
                    key={item.label}
                    className={`absolute hidden rounded-lg border border-white/20 bg-white/90 px-3 py-2 text-xs font-bold text-blue-950 shadow-lg backdrop-blur sm:flex sm:items-center sm:gap-2 ${
                      index === 0 ? 'right-5 top-20' : index === 1 ? 'left-5 top-28' : index === 2 ? 'right-7 top-40' : 'left-7 top-48'
                    }`}
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 3 + index * 0.4, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <item.icon size={15} className="text-sky-700" />
                    {item.label}
                  </motion.div>
                ))}
                <div className="absolute bottom-5 left-5 right-5 rounded-lg border border-white/20 bg-white/92 p-4 backdrop-blur">
                  <p className="text-sm font-semibold text-slate-600">Typical client outcomes</p>
                  <div className="mt-3 grid grid-cols-3 gap-3">
                    {proofPoints.map((item) => (
                      <div key={item.label}>
                        <div className="text-2xl font-extrabold text-blue-900">{item.value}</div>
                        <div className="text-xs leading-4 text-slate-600">{item.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section-band bg-white">
        <div className="brand-container">
          <motion.div
            className="mx-auto max-w-3xl text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.35 }}
            variants={fadeUp}
            transition={{ duration: 0.6 }}
          >
            <span className="section-kicker">What We Do</span>
            <h2 className="section-title">A practical operating partner for complex projects.</h2>
            <p className="section-copy">
              One accountable team for the decisions, systems, equipment, and delivery work behind business and energy transformation.
            </p>
          </motion.div>

          <motion.div
            className="mt-12 grid gap-6 md:grid-cols-3"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ staggerChildren: 0.12 }}
          >
            {services.map((service) => (
              <motion.div key={service.title} variants={fadeUp}>
                <Card
                key={service.title}
                onClick={() => navigate('/services')}
                  className="brand-card brand-card-hover group h-full cursor-pointer overflow-hidden p-0"
              >
                  <div className="relative h-44 overflow-hidden">
                    <img src={service.image} alt={service.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 to-transparent" />
                    <div className={`absolute bottom-4 left-4 flex h-12 w-12 items-center justify-center rounded-lg ${service.tone}`}>
                      <service.icon size={25} />
                    </div>
                  </div>
                  <div className="p-7">
                    <h3 className="text-xl font-bold text-slate-950">{service.title}</h3>
                    <p className="mt-3 leading-7 text-slate-600">{service.text}</p>
                    <div className="mt-6 inline-flex items-center text-sm font-bold text-blue-900">
                      Explore capability <ArrowRight className="ml-2" size={16} />
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-slate-950 py-16 text-white sm:py-20">
        <img src={engineerImage} alt="Engineering project review" className="absolute inset-0 h-full w-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(2,6,23,0.96),rgba(2,6,23,0.75))]" />
        <div className="brand-container relative">
          <motion.div
            className="grid gap-6 md:grid-cols-4"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            transition={{ staggerChildren: 0.1 }}
          >
            {[
              { icon: Gauge, title: 'Audit', text: 'Measure demand, risks, and performance gaps.' },
              { icon: PanelsTopLeft, title: 'Design', text: 'Engineer the right operating and energy model.' },
              { icon: Package, title: 'Source', text: 'Control suppliers, equipment quality, and logistics.' },
              { icon: Zap, title: 'Optimize', text: 'Monitor, maintain, and improve after deployment.' }
            ].map((step, index) => (
              <motion.div key={step.title} variants={fadeUp} className="relative rounded-lg border border-white/10 bg-white/10 p-6 backdrop-blur">
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-cyan-300 text-blue-950">
                    <step.icon size={24} />
                  </div>
                  <span className="text-sm font-black text-white/35">0{index + 1}</span>
                </div>
                <h3 className="text-xl font-bold">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">{step.text}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="section-band brand-surface">
        <div className="brand-container grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
          >
            <img src={teamImage} alt="MISERV advisory team" className="h-[360px] w-full rounded-lg object-cover shadow-2xl shadow-slate-950/10 sm:h-[520px]" />
            <div className="absolute bottom-6 left-6 right-6 rounded-lg bg-white/95 p-5 shadow-xl backdrop-blur">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-sky-50 text-sky-800">
                  <Factory size={24} />
                </div>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.14em] text-slate-500">Sector Focus</p>
                  <p className="text-base font-bold text-slate-950 sm:text-lg">Commercial, industrial, public sector, estates, and SMEs.</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
          >
            <span className="section-kicker">Why MISERV</span>
            <h2 className="section-title">Built for clients who need execution, not just advice.</h2>
            <p className="section-copy">
              We combine technical engineering knowledge, procurement discipline, and business strategy so projects move cleanly from idea to design, sourcing, implementation, and optimization.
            </p>

            <div className="mt-8 grid gap-4">
              {[
                'Single-point responsibility from planning to delivery',
                'Renewable energy and smart systems expertise',
                'Supplier control, cost discipline, and quality assurance',
                'Governance, HSE, and documentation built into delivery'
              ].map((item) => (
                <div key={item} className="flex items-start gap-3 rounded-lg border border-slate-200 bg-white p-4">
                  <CheckCircle className="mt-0.5 shrink-0 text-sky-700" size={20} />
                  <span className="font-medium leading-7 text-slate-700">{item}</span>
                </div>
              ))}
            </div>

            <Button onClick={() => navigate('/about')} className="brand-button mt-8">
              Learn About MISERV
              <ArrowRight className="ml-2" size={18} />
            </Button>
          </motion.div>
        </div>
      </section>

      <section className="bg-[#05088f] py-14 text-white sm:py-16">
        <div className="brand-container flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sky-200">Ready to begin?</p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-normal sm:text-3xl md:text-4xl">
              Let's scope the smartest path for your next project.
            </h2>
          </div>
          <Button size="lg" onClick={() => navigate('/contact')} className="rounded-md bg-white text-blue-950 hover:bg-sky-50">
            Contact the Team
            <ArrowRight className="ml-2" size={18} />
          </Button>
        </div>
      </section>
    </div>
  );
}
