import BenefitsSection from 'src/view/BenefitsSection';
import CTASection from 'src/view/CTASection';
import HeroSection from 'src/view/HeroSection';
import StepsSection from 'src/view/StepsSection';
import StrategySection from 'src/view/StrategySection';

export default function Home() {
    return (
        <>
            <HeroSection />
            <StrategySection />
            <BenefitsSection />
            <StepsSection />
            <CTASection />
        </>
    );
}
