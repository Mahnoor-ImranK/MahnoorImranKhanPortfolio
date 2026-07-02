import { createFileRoute } from "@tanstack/react-router";
import Navbar from "@/components/portfolio/Navbar";
import Hero from "@/components/portfolio/Hero";
import TechMarquee from "@/components/portfolio/TechMarquee";
import {
  About, Why, Services, Projects, CaseStudies, Framework,
  Arsenal, Experience, Pricing, Testimonials, FAQs,
} from "@/components/portfolio/Sections";
import { Contact, Footer } from "@/components/portfolio/Contact";
import WhatsAppWidget from "@/components/portfolio/WhatsAppWidget";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/")({
  component: Index,
});

function CursorGlow() {
  const [pos, setPos] = useState({ x: -300, y: -300 });
  useEffect(() => {
    const onMove = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 opacity-70 mix-blend-screen hidden md:block"
      style={{
        background: `radial-gradient(400px at ${pos.x}px ${pos.y}px, rgba(72,202,228,0.10), transparent 70%)`,
      }}
    />
  );
}

function Index() {
  return (
    <div className="relative min-h-screen">
      <CursorGlow />
      <Navbar />
      <main className="relative">
        <Hero />
        <TechMarquee />
        <About />
        <Why />
        <Services />
        <Projects />
        <CaseStudies />
        <Framework />
        <Arsenal />
        <Experience />
        <Pricing />
        <Testimonials />
        <FAQs />
        <Contact />
      </main>
      <Footer />
      <WhatsAppWidget />
    </div>
  );
}
