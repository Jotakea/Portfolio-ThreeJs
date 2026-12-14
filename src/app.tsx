import { lazy } from "react";

import Hero from "./sections/Hero";
import Navbar from "./components/Navbar";
import LazySection from "./components/LazySection";

const ShowcaseSection = lazy(() => import("./sections/ShowcaseSection"));
const LogoSection = lazy(() => import("./sections/LogoSection"));
const FeatureCards = lazy(() => import("./sections/FeatureCards"));
const ExperienceSection = lazy(() => import("./sections/ExperienceSection"));
const Education = lazy(() => import("./sections/Education"));
const TechStack = lazy(() => import("./sections/TechStack"));
//const Testimonials = lazy(() => import("./sections/Testimonials"));
const Contact = lazy(() => import("./sections/Contact"));
const Footer = lazy(() => import("./sections/Footer"));

const App = () => {
    return (
        <>
            <Navbar />
            <main>
                <Hero />
                <LazySection
                    id="work"
                    className="app-showcase"
                    minHeightClassName="min-h-[1816px] md:min-h-[1256px] xl:min-h-[1326px]"
                >
                    <ShowcaseSection />
                </LazySection>
                <LazySection
                    id="techStack"
                    className="md:my-20 my-10 relative"
                    minHeightClassName="min-h-[412px] md:min-h-[428px]"
                >
                    <LogoSection />
                </LazySection>
                <LazySection
                    className="w-full padding-x-lg"
                    minHeightClassName="min-h-[914px] md:min-h-[278px]"
                >
                    <FeatureCards />
                </LazySection>
                <LazySection
                    id="experience"
                    className="flex-center md:mt-40 mt-20 section-padding xl:px-0"
                    minHeightClassName="min-h-[6485px] md:min-h-[3064px] xl:min-h-[2888px]"
                >
                    <ExperienceSection />
                </LazySection>
                <LazySection
                    id="education"
                    className="flex-center md:mt-40 mt-20 section-padding xl:px-0"
                    minHeightClassName="min-h-[1348px] md:min-h-[816px]"
                >
                    <Education />
                </LazySection>
                <LazySection
                    id="skills"
                    className="flex-center section-padding"
                    minHeightClassName="min-h-[1850px] md:min-h-[718px] xl:min-h-[768px]"
                >
                    <TechStack />
                </LazySection>
                {/*<Testimonials />*/}
                <LazySection
                    id="contact"
                    className="flex-center section-padding relative"
                    minHeightClassName="min-h-[1176px] md:min-h-[764px]"
                >
                    <Contact />
                </LazySection>
            </main>
            <LazySection
                as="footer"
                className="footer"
                minHeightClassName="min-h-[152px] md:min-h-[48px]"
            >
                <Footer />
            </LazySection>
        </>
    )
}

export default App