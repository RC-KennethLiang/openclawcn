import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Integrations from "@/components/Integrations";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-dark-900 noise-bg">
      <Header />
      <Hero />
      <Features />
      <Integrations />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  );
}
