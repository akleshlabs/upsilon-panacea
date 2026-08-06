import { Header } from '@/features/header/components/Header';
import { Hero } from '@/features/hero/components/Hero';
import { Challenge } from '@/features/challenge/components/Challenge';
import { ConnectedNepal } from '@/features/connected-nepal/components/ConnectedNepal';
import { Ecosystems } from '@/features/ecosystems/components/Ecosystems';
import { SolutionAtlas } from '@/features/atlas/components/SolutionAtlas';
import { Expertise } from '@/features/expertise/components/Expertise';
import { Stories } from '@/features/stories/components/Stories';
import { Closing } from '@/features/closing/components/Closing';
import { SplashGate } from '@/features/splash/components/SplashGate';

/*
  DESIGN.md section 2: the narrative pipeline is sequential and non-negotiable.
  Splash -> Hero -> Challenge -> Connected Nepal -> Four Ecosystems ->
  Solution Atlas -> Professional Expertise -> Stories -> Closing Trigger.
*/
export default function LandingPage() {
  return (
    <>
      <SplashGate />
      <Header />
      <Hero />
      <Challenge />
      <ConnectedNepal />
      <Ecosystems />
      <SolutionAtlas />
      <Expertise />
      <Stories />
      <Closing />
    </>
  );
}