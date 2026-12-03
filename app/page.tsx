"use client";

import React, { useState } from "react";
import { MotionConfig } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import MissionValues from "@/components/sections/MissionValues";
import Services from "@/components/sections/Services";
import IndustriesStandards from "@/components/sections/IndustriesStandards";
import Work from "@/components/sections/Work";
import Products from "@/components/sections/Products";
import TechnologyStack from "@/components/sections/TechnologyStack";
import Team from "@/components/sections/Team";
import Internship from "@/components/sections/Internship";
import LearningEcosystem from "@/components/sections/LearningEcosystem";
import Process from "@/components/sections/Process";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import Careers from "@/components/sections/Careers";
import LearningResources from "@/components/sections/LearningResources";
import FAQ from "@/components/sections/FAQ";
import FinalCTA from "@/components/sections/FinalCTA";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/layout/Footer";
import Modals from "@/components/ui/Modals";

export default function HomePage() {
  const [internshipModal, setInternshipModal] = useState<{
    open: boolean;
    domain?: string;
  }>({ open: false });

  const [productModal, setProductModal] = useState<
    "mdtt.net" | "Training & IT Solutions" | null
  >(null);

  const [legalModal, setLegalModal] = useState<"privacy" | "terms" | null>(
    null
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col surface-paper text-slate-900">
        <Navbar />

        <main className="flex-grow">
          <Hero />
          <About />
          <MissionValues />
          <Services />
          <IndustriesStandards />
          <Work />
          <Products onSelectProduct={(prod) => setProductModal(prod)} />
          <TechnologyStack />
          <Internship
            onApplyClick={(domain) =>
              setInternshipModal({ open: true, domain })
            }
          />
          <LearningEcosystem />
          <Process />
          <WhyChooseUs />
          <Team />
          <Careers
            onExploreClick={() => setInternshipModal({ open: true })}
          />
          <LearningResources />
          <FAQ />
          <FinalCTA />
          <Contact />
        </main>

        <Footer onOpenLegal={(type) => setLegalModal(type)} />

        <Modals
          internshipModal={internshipModal}
          onCloseInternship={() => setInternshipModal({ open: false })}
          productModal={productModal}
          onCloseProduct={() => setProductModal(null)}
          legalModal={legalModal}
          onCloseLegal={() => setLegalModal(null)}
        />
      </div>
    </MotionConfig>
  );
}