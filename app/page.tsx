import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import LearningManagement from "@/components/LearningManagement";
import CorporateTrainings from "@/components/CorporateTrainings";
import PersonalTraining from "@/components/PersonalTraining";
import CapacityDevelopment from "@/components/CapacityDevelopment";
import ManagementDevelopment from "@/components/ManagementDevelopment";
import CEOSection from "@/components/CEOSection";
import TrainingConsultant from "@/components/TrainingConsultant";
import CTA from "@/components/CTA";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <LearningManagement />
      <CorporateTrainings />
      <PersonalTraining />
      <CapacityDevelopment />
      <ManagementDevelopment />
      <CEOSection />
      <TrainingConsultant />
      <CTA />
      <Testimonials />
      <Footer />
    </main>
  );
}
