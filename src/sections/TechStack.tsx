import { createRef, lazy, Suspense, useRef } from "react";
import { useGSAP } from "@gsap/react";

import { gsap, refreshScrollTriggers } from "../lib/gsap";
import TitleHeader from "../components/TitleHeader";
import LazyVisible from "../components/LazyVisible";
import { techStackIcons } from "../constants";

const TechStackCanvas = lazy(
    () => import("../components/models/techLogos/TechStackCanvas")
);

const TechStack = () => {
    const iconRefs = useRef(techStackIcons.map(() => createRef<HTMLDivElement>()));
    // Animate the tech cards in the skills section
    useGSAP(() => {
        // This animation is triggered when the user scrolls to the #skills wrapper
        // The animation starts when the top of the wrapper is at the center of the screen
        // The animation is staggered, meaning each card will animate in sequence
        // The animation ease is set to "power2.inOut", which is a slow-in fast-out ease
        gsap.fromTo(
            ".tech-card",
            {
                // Initial values
                y: 50, // Move the cards down by 50px
                opacity: 0, // Set the opacity to 0
            },
            {
                // Final values
                y: 0, // Move the cards back to the top
                opacity: 1, // Set the opacity to 1
                duration: 1, // Duration of the animation
                ease: "power2.inOut", // Ease of the animation
                stagger: 0.2, // Stagger the animation by 0.2 seconds
                scrollTrigger: {
                    trigger: "#skills", // Trigger the animation when the user scrolls to the #skills wrapper
                    start: "top center", // Start the animation when the top of the wrapper is at the center of the screen
                },
            }
        );

        refreshScrollTriggers();
    });

    return (
        <section id="skills" className="flex-center section-padding" aria-labelledby="skills-title">
            <div className="w-full h-full md:px-10 px-5">
                <TitleHeader
                    id="skills-title"
                    title="How I Can Contribute & My Key Skills"
                    sub="🤝 What I Bring to the Table"
                />
                <div className="tech-grid relative">
                    {techStackIcons.map((techStackIcon, index) => (
                        <div
                            key={techStackIcon.name}
                            className="card-border tech-card overflow-hidden group xl:rounded-full rounded-lg"
                        >
                            <div className="tech-card-animated-bg" />
                            <div className="tech-card-content">
                                <div
                                    ref={iconRefs.current[index]}
                                    className="tech-icon-wrapper"
                                    aria-hidden="true"
                                />
                                <div className="padding-x w-full">
                                    <p>{techStackIcon.name}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                    <LazyVisible className="absolute inset-0 z-20 pointer-events-none">
                        <Suspense fallback={null}>
                            <TechStackCanvas iconRefs={iconRefs.current} />
                        </Suspense>
                    </LazyVisible>
                </div>
                <div className="flex-center pt-20">
                    <a
                        href="https://drive.google.com/file/d/1p3kFklJMV6QYUbQTXDjVO2RLYtsu3yRZ/view?usp=sharing"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cta-wrapper md:w-80 md:h-16 w-60 h-12"
                    >
                        <div className="cta-button group">
                            <div className="bg-circle" />
                            <p className="text">View My CV</p>
                            <div className="arrow-wrapper">
                                <img
                                    src="/images/arrow-side.svg"
                                    alt=""
                                    width={20}
                                    height={20}
                                />
                            </div>
                        </div>
                    </a>
                </div>
            </div>
        </section>
    );
};

export default TechStack;
