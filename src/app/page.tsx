import { Header } from "@/features/header/Header";
import { Hero } from "@/features/hero/Hero";
import { FinancialSolutions } from "@/features/financial/FinancialSolutions";
import { SectorSection } from "@/features/sectors/SectorSection";
import { ProfessionalServices } from "@/features/services/ProfessionalServices";
import { sectors } from "@/data/content";
import { Footer } from "@/features/footer/Footer";

export default function HomePage() {
  // Extract the remaining sectors (Agriculture, Telecom, API)
  const remainingSectors = sectors.filter(s => s.id !== "financial");

  return (
    <>
      <Header />
      
      <Hero />
      <FinancialSolutions />

      {/* Dynamically render the remaining sectors using the new Editorial Stack layout */}
      {remainingSectors.map((sector) => (
        <SectorSection 
          key={sector.id} 
          sector={sector} 
        />
      ))}

      <ProfessionalServices />

      <Footer/>
    </>
  );
}