import { Header } from "@/features/header/Header";
import { Hero } from "@/features/hero/Hero";
import { Footer } from "@/features/footer/Footer";
import { FinancialSolutions } from "@/features/sectors/FinancialSolutions";
import { AgricultureSolutions } from "@/features/sectors/AgricultureSolutions";
import { TelecomSolutions } from "@/features/sectors/TelecomSolutions";
import { APISolutions } from "@/features/sectors/APISolutions";
import { ServicesStack } from "@/features/services/ServicesGrid";

export default function HomePage() {

  return (
    <>
      <Header />
      <Hero />
      <FinancialSolutions/>
      <AgricultureSolutions/>
      <TelecomSolutions/>
      <APISolutions/>
      <ServicesStack/>
      <Footer/>
    </>
  );
}