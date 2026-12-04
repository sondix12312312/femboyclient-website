import { Navbar } from '@/components/Navbar';
import { PricingPlans } from '@/components/PricingPlans';

export default function PricingPage() {
  return (
    <div className="pricing-page">
      <Navbar />
      <main><PricingPlans /></main>
    </div>
  );
}
