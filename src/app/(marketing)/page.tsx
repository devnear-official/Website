import Hero from '@/features/home/sections/Hero';
import Stats from '@/features/home/sections/Stats';
import TrustProof from '@/features/home/sections/TrustProof';
import ProblemSolutionFinder from '@/features/home/sections/ProblemSolutionFinder';
import PowerfulTools from '@/features/home/sections/PowerfulTools';
import Services from '@/features/home/sections/Services';
import FeaturedWork from '@/features/home/sections/FeaturedWork';
import WhyDevNear from '@/features/home/sections/WhyDevNear';
import Reviews from '@/features/home/sections/Reviews';
import HowWeWork from '@/features/home/sections/HowWeWork';
import ProjectClarity from '@/features/home/sections/ProjectClarity';
import LiveProjectExperience from '@/features/home/sections/LiveProjectExperience';
import IndustrySolutions from '@/features/home/sections/IndustrySolutions';
import TechQuality from '@/features/home/sections/TechQuality';
import TeamPhilosophy from '@/features/home/sections/TeamPhilosophy';
import Blog from '@/features/home/sections/Blog';
import Faq from '@/features/home/sections/Faq';
import FinalCtaContact from '@/features/home/sections/FinalCtaContact';
import HomeInteractions from '@/features/home/HomeInteractions';

// Homepage — sections in the agreed order (1 Navbar and 18 Footer come from the layout).
export default function HomePage() {
  return (
    <>
      <main id="top">
        <Hero /> {/* 2 */}
        <Stats /> {/* 3 */}
        <TrustProof /> {/* 4 */}
        <ProblemSolutionFinder /> {/* 5 */}
        <PowerfulTools /> {/* 5b */}
        <Services /> {/* 6 */}
        <FeaturedWork /> {/* 7 */}
        <WhyDevNear /> {/* 8 */}
        <Reviews /> {/* 9 */}
        <HowWeWork /> {/* 10 */}
        <ProjectClarity /> {/* 11 */}
        <LiveProjectExperience /> {/* 12 */}
        <IndustrySolutions /> {/* 13 */}
        <TechQuality /> {/* 14 */}
        <TeamPhilosophy /> {/* 15 */}
        <Blog /> {/* 16 */}
        <Faq />
        <FinalCtaContact /> {/* 17 */}
      </main>
      <HomeInteractions />
    </>
  );
}
