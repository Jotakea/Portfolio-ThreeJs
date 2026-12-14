import { useGSAP } from "@gsap/react";

import { gsap, ScrollTrigger, refreshScrollTriggers } from "../lib/gsap";
import { expCards } from "../constants";
import TitleHeader from "../components/TitleHeader";
import GlowCard from "../components/GlowCard";

const Experience = () => {
    useGSAP(() => {
        // Loop through each timeline card and animate them in
        // as the user scrolls to each card
        gsap.utils.toArray<HTMLElement>(".timeline-card").forEach((card) => {
            // Animate the card coming in from the left
            // and fade in
            gsap.from(card, {
                // Move the card in from the left
                xPercent: -100,
                // Make the card invisible at the start
                opacity: 0,
                // Set the origin of the animation to the left side of the card
                transformOrigin: "left left",
                // Animate over 1 second
                duration: 1,
                // Use a power2 ease-in-out curve
                ease: "power2.inOut",
                // Trigger the animation when the card is 80% of the way down the screen
                scrollTrigger: {
                    // The card is the trigger element
                    trigger: card,
                    // Trigger the animation when the card is 80% down the screen
                    start: "top 80%",
                },
            });
        });

        // Animate the timeline height as the user scrolls
        // from the top of the timeline to 70% down the screen
        const timelines = gsap.utils.toArray<HTMLElement>(".timeline");
        const timelineTrigger = document.querySelector<HTMLElement>(".timeline-trigger");
        if (timelines.length && timelineTrigger) {
            gsap.set(timelines, { transformOrigin: "bottom bottom" });
            const setScales = timelines.map((timeline) =>
                gsap.quickTo(timeline, "scaleY", {
                    duration: 0.25,
                    ease: "power1.out",
                })
            );
            ScrollTrigger.create({
                trigger: timelineTrigger,
                start: "top center",
                end: "70% center",
                onUpdate: (self) => {
                    const scale = 1 - self.progress;
                    setScales.forEach((setScale) => setScale(scale));
                },
            });
        }

        // Loop through each expText element and animate them in
        // as the user scrolls to each text element
        gsap.utils.toArray<HTMLElement>(".expText").forEach((text) => {
            // Animate the text opacity from 0 to 1
            // and move it from the left to its final position
            // over 1 second with a power2 ease-in-out curve
            gsap.from(text, {
                // Set the opacity of the text to 0
                opacity: 0,
                // Move the text from the left to its final position
                // (xPercent: 0 means the text is at its final position)
                xPercent: 0,
                // Animate over 1 second
                duration: 1,
                // Use a power2 ease-in-out curve
                ease: "power2.inOut",
                // Trigger the animation when the text is 60% down the screen
                scrollTrigger: {
                    // The text is the trigger element
                    trigger: text,
                    // Trigger the animation when the text is 60% down the screen
                    start: "top 60%",
                },
            });
        }, "<"); // position parameter - insert at the start of the animation

        refreshScrollTriggers();
    }, []);

    return (
        <section
            id="experience"
            className="flex-center md:mt-40 mt-20 section-padding xl:px-0"
            aria-labelledby="experience-title"
        >
            <div className="w-full h-full md:px-20 px-5">
                <TitleHeader
                    id="experience-title"
                    title="Professional Work Experience"
                    sub="💼 My Career Overview"
                />
                <div className="mt-32 relative">
                    <div className="relative z-50 xl:space-y-32 space-y-10">
                        {expCards.map((card, index) => (
                            <div key={card.title} className="exp-card-wrapper">
                                <div className="xl:w-2/6">
                                    <GlowCard card={card} index={index} key={card.title}>
                                        <div>
                                            <img
                                                src={card.imgPath}
                                                alt=""
                                                width={card.imgWidth}
                                                height={card.imgHeight}
                                                loading="lazy"
                                            />
                                        </div>
                                    </GlowCard>
                                </div>
                                <div className="xl:w-4/6">
                                    <div className="flex items-start">
                                        <div className="timeline-wrapper">
                                            {index === 0 && (
                                                <div className="timeline-trigger" aria-hidden="true" />
                                            )}
                                            <div className="timeline" />
                                            <div className="gradient-line w-1 h-full" />
                                        </div>
                                        <div className="expText flex xl:gap-20 md:gap-10 gap-5 relative z-20">
                                            <div className="timeline-logo">
                                                <img
                                                    src={card.logoPath}
                                                    alt=""
                                                    width={card.logoWidth}
                                                    height={card.logoHeight}
                                                    loading="lazy"
                                                />
                                            </div>
                                            <div>
                                                <h3 className="font-semibold text-3xl">{card.title}</h3>
                                                <p className="my-5 text-white-50">
                                                    🗓️&nbsp;{card.date}
                                                </p>
                                                <p className="text-[#839CB5] italic">
                                                    Responsibilities
                                                </p>
                                                <ul className="list-disc ms-5 my-5 flex flex-col gap-3 text-white-50">
                                                    {card.responsibilities.map(
                                                        (responsibility, index) => (
                                                            <li key={index} className="text-lg">
                                                                {responsibility}
                                                            </li>
                                                        )
                                                    )}
                                                </ul>
                                                <div>
                                                    <p className="text-[#839CB5] italic">
                                                        Skills
                                                    </p>
                                                    <ul className="list-none ms-5 my-5 flex flex-row flex-wrap gap-3 text-white-50">
                                                        {card.skills.map(
                                                            (skill, skillIndex) => (
                                                                <li
                                                                    key={`${card.title}-skill-${skillIndex}`}
                                                                    className="hero-badge"
                                                                >
                                                                    {skill}
                                                                </li>
                                                            )
                                                        )}
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Experience;