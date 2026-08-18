/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { BusinessChallenge } from './components/BusinessChallenge';
import { MyApproach } from './components/MyApproach';
import { CustomerJourney } from './components/CustomerJourney';
import { ShopifyStoreDesign } from './components/ShopifyStoreDesign';
import { AutomationSystem } from './components/AutomationSystem';
import { AIIntegration } from './components/AIIntegration';
import { BeforeVsAfter } from './components/BeforeVsAfter';
import { AutomationDashboard } from './components/AutomationDashboard';
import { BusinessImpact } from './components/BusinessImpact';
import { ToolsTechnology } from './components/ToolsTechnology';
import { MyRole } from './components/MyRole';
import { FinalCTA } from './components/FinalCTA';
import { ProjectInquiryModal } from './components/ProjectInquiryModal';

export default function App() {
  const [isConsultationModalOpen, setIsConsultationModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#faf9f6] text-[#111318] flex flex-col selection:bg-[#111318] selection:text-white">
      {/* Sticky Header Navigation */}
      <Navbar onOpenConsultation={() => setIsConsultationModalOpen(true)} />

      {/* Main Case Study Content Sections */}
      <main className="flex-1">
        {/* 1. Hero Section & Project Overview */}
        <HeroSection onOpenConsultation={() => setIsConsultationModalOpen(true)} />

        {/* 2. Business Challenge (Problem / Solution Architecture) */}
        <BusinessChallenge />

        {/* 3. My Approach (4-Step Process) */}
        <MyApproach />

        {/* 4. Customer Journey (Interactive Visual Pipeline & Simulation) */}
        <CustomerJourney />

        {/* 5. Shopify Store Design (NOVA WEAR Interactive Storefront Levers) */}
        <ShopifyStoreDesign />

        {/* 6. Automation System (Deep-Dive Topology & 4 Core Workflows) */}
        <AutomationSystem />

        {/* 7. AI Integration (Augmenting Human Support + Interactive Classifier Sandbox) */}
        <AIIntegration />

        {/* 8. Before vs. After (High-Contrast Friction vs. Automated Solutions) */}
        <BeforeVsAfter />

        {/* 9. Automation Dashboard (Interactive Analytics & Funnel Telemetry) */}
        <AutomationDashboard />

        {/* 10. Results & Business Impact (Designed for Measurable Impact & Target KPIs) */}
        <BusinessImpact />

        {/* 11. Tools & Technology (Proposed Modern E-Commerce Stack) */}
        <ToolsTechnology />

        {/* 12. My Role (Specialist Profile & Capabilities) */}
        <MyRole onOpenConsultation={() => setIsConsultationModalOpen(true)} />

        {/* 13. Final CTA & Concept Disclaimer */}
        <FinalCTA onOpenConsultation={() => setIsConsultationModalOpen(true)} />
      </main>

      {/* Interactive Consultation / Store Audit Modal */}
      <ProjectInquiryModal
        isOpen={isConsultationModalOpen}
        onClose={() => setIsConsultationModalOpen(false)}
      />
    </div>
  );
}
