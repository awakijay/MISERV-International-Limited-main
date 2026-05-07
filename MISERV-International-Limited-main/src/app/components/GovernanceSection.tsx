import { AlertCircle, Award, CheckCircle, FileCheck, Shield } from 'lucide-react';

const commitments = [
  'Zero harm to people and the environment',
  'Compliance with all applicable HSE regulations',
  'Continuous improvement in HSE performance',
  'Regular risk assessments and safety training',
  'Incident reporting and investigation procedures'
];

const qualityStandards = [
  'ISO 9001 quality management principles',
  'Documented quality control procedures',
  'Regular quality audits and inspections',
  'Qualified and certified technical personnel',
  'Client satisfaction monitoring'
];

const principles = [
  'Transparency and accountability',
  'Ethical business practices',
  'Anti-corruption compliance',
  'Fair procurement practices'
];

const complianceAreas = [
  'Nigerian regulatory requirements',
  'Industry standards and best practices',
  'Environmental regulations',
  'Data protection and confidentiality'
];

export function GovernanceSection() {
  return (
    <section id="governance" className="section-band brand-surface">
      <div className="brand-container">
        <div className="mx-auto max-w-6xl">
          <div className="mb-16 text-center">
            <span className="section-kicker">Trust & Compliance</span>
            <h2 className="section-title">Governance & Quality</h2>
            <p className="section-copy mx-auto max-w-3xl">
              Committed to the highest standards of safety, quality, and corporate responsibility.
            </p>
          </div>

          <div className="mb-12 grid gap-8 lg:grid-cols-2">
            <PolicyCard
              icon={Shield}
              title="HSE Policy"
              label="Health, Safety & Environment"
              intro="MISERV INTERNATIONAL LIMITED is committed to providing a safe and healthy working environment for employees, contractors, clients, and stakeholders."
              items={commitments}
              tone="blue"
            />
            <PolicyCard
              icon={Award}
              title="Quality Assurance"
              label="QA/QC Standards"
              intro="We maintain rigorous quality management systems to ensure excellence in every project and service delivery."
              items={qualityStandards}
              tone="sky"
            />
          </div>

          <div className="brand-card mb-8 p-5 sm:p-8">
            <div className="mb-6 flex items-center">
              <div className="mr-4 flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-indigo-50">
                <FileCheck className="text-indigo-800" size={28} />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-slate-950">Corporate Governance</h3>
                <p className="text-sm text-slate-600">Ethics & Compliance</p>
              </div>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              <Checklist title="Our Principles" items={principles} />
              <Checklist title="Compliance Areas" items={complianceAreas} />
            </div>
          </div>

          <div className="rounded-lg bg-[linear-gradient(135deg,#05088f,#047fc4)] p-5 text-white sm:p-8">
            <div className="mb-6 flex items-center justify-center text-center">
              <AlertCircle className="mr-3 shrink-0" size={28} />
              <h3 className="text-2xl font-bold">Certifications & Registrations</h3>
            </div>
            <div className="grid gap-5 text-center md:grid-cols-4">
              {[
                ['CAC', 'Registered with Corporate Affairs Commission'],
                ['ISO Ready', 'ISO 9001 & 50001 Implementation'],
                ['Licensed', 'Energy & Electrical Contractors'],
                ['Insured', 'Professional Liability Coverage']
              ].map(([title, text]) => (
                <div key={title} className="rounded-lg bg-white/10 p-4 backdrop-blur-sm">
                  <div className="mb-1 text-lg font-bold">{title}</div>
                  <div className="text-sm text-sky-100">{text}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PolicyCard({
  icon: Icon,
  title,
  label,
  intro,
  items,
  tone
}: {
  icon: typeof Shield;
  title: string;
  label: string;
  intro: string;
  items: string[];
  tone: 'blue' | 'sky';
}) {
  const color = tone === 'blue' ? 'text-blue-800 bg-blue-50' : 'text-sky-700 bg-sky-50';

  return (
    <div className="brand-card p-5 sm:p-8">
      <div className="mb-6 flex items-center">
        <div className={`mr-4 flex h-14 w-14 shrink-0 items-center justify-center rounded-lg ${color}`}>
          <Icon size={28} />
        </div>
        <div>
          <h3 className="text-2xl font-bold text-slate-950">{title}</h3>
          <p className="text-sm text-slate-600">{label}</p>
        </div>
      </div>
      <div className="space-y-4 text-slate-700">
        <p className="leading-relaxed">{intro}</p>
        <div className="rounded-lg bg-sky-50 p-4">
          <h4 className="mb-3 font-semibold text-slate-950">Our Commitments</h4>
          <ul className="space-y-2 text-sm">
            {items.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle className="mt-0.5 shrink-0 text-sky-700" size={16} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function Checklist({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h4 className="mb-3 font-semibold text-slate-950">{title}</h4>
      <ul className="space-y-2 text-slate-700">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2">
            <CheckCircle className="mt-0.5 shrink-0 text-sky-700" size={17} />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
