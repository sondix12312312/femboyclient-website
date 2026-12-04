import Link from "next/link";
import { Navbar } from '@/components/Navbar';
import { PricingPlans } from '@/components/PricingPlans';

export default function Home() {
  return (
    <main className="landing-flow">
      <section className="landing" aria-labelledby="landing-title">
        <Navbar />

        <div className="hero hero-centered">
          <div className="hero-content">
            <span className="eyebrow">✦ BUILT FOR MINECRAFT</span>

            <h1 id="landing-title">
              Femboy<span>Client</span>
            </h1>

            <p>
              Discover a new Minecraft experience.
              <br />
              Everything you need in one client.
            </p>

            <div className="hero-buttons">
              <Link href="/register" className="hero-primary">
                Create an account ↗
              </Link>
              <a href="#pricing" className="hero-secondary">
                See pricing ↓
              </a>
            </div>
          </div>
        </div>

      </section>
      <PricingPlans embedded />
      <footer className="hero-bottom">
        <span>FEMBOYCLIENT © 2026</span>
        <span>MADE FOR MINECRAFT</span>
      </footer>
    </main>
  );
}
