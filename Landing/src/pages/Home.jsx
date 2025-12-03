import React from "react";
import Header from "../components/landing/Header";
import HeroSection from "../components/landing/HeroSection";
import ProblemsSection from "../components/landing/ProblemsSection";
import BenefitsSection from "../components/landing/BenefitsSection";
import CoursesSection from "../components/landing/CoursesSection";
import BooksSection from "../components/landing/BooksSection";
import WhyUsSection from "../components/landing/WhyUsSection";
import TestimonialsSection from "../components/landing/TestimonialsSection";
import MembershipSection from "../components/landing/MembershipSection";
import HowItWorksSection from "../components/landing/HowItWorksSection";
import ComparisonSection from "../components/landing/ComparisonSection";
import PricingSection from "../components/landing/PricingSection";
import GuaranteeSection from "../components/landing/GuaranteeSection";
import FAQSection from "../components/landing/FAQSection";
import FooterSection from "../components/landing/FooterSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-black overflow-x-hidden">
      <Header />
      <HeroSection />
      <ProblemsSection />
      <BenefitsSection />
      <CoursesSection />
      <BooksSection />
      <WhyUsSection />
      <TestimonialsSection />
      <MembershipSection />
      <HowItWorksSection />
      <ComparisonSection />
      <PricingSection />
      <GuaranteeSection />
      <FAQSection />
      <FooterSection />
    </div>
  );
}