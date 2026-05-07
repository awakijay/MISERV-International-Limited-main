import { GovernanceSection } from '../components/GovernanceSection';
import { PageHero } from '../components/PageHero';

const governanceHeroImage = 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=1800';

export function GovernancePage() {
  return (
    <div className="min-h-screen pt-20">
      <PageHero
        kicker="Governance"
        title="Safety, quality, and accountability built into every delivery."
        copy="Our governance approach keeps projects organized, compliant, traceable, and aligned with client expectations from planning through implementation."
        image={governanceHeroImage}
        imageAlt="Business documents and compliance review for governance and quality"
      />
      <GovernanceSection />
    </div>
  );
}
