import { useGSAP } from "@gsap/react";

import { gsap, ScrollTrigger, refreshScrollTriggers } from "../lib/gsap";
import { education } from "../constants";
import TitleHeader from "../components/TitleHeader";

const Education = () => {
    useGSAP(() => {
        // Animate the timeline height as the user scrolls
        // from the top of the timeline to 70% down the screen
        const timelines = gsap.utils.toArray<HTMLElement>(".timeline-ed");
        const timelineTrigger = document.querySelector<HTMLElement>(".timeline-ed-trigger");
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

        // Loop through each edText element and animate them in
        // as the user scrolls to each text element
        gsap.utils.toArray<HTMLElement>(".edText").forEach((text) => {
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
            id="education"
            className="flex-center md:mt-40 mt-20 section-padding xl:px-0"
            aria-labelledby="education-title"
        >
            <div className="w-full h-full md:px-20 px-5">
                <TitleHeader
                    id="education-title"
                    title="Education"
                    sub="🎓 My Education Overview"
                />
                <div className="mt-32 relative">
                    <div className="relative z-50 xl:space-y-32 space-y-10">
                        {education.map((card, index) => (
                            <div key={card.title} className="exp-card-wrapper">
                                <div className="timeline-ed-wrapper">
                                    {index === 0 && (
                                        <div className="timeline-ed-trigger" aria-hidden="true" />
                                    )}
                                    <div className="timeline-ed" />
                                    <div className="gradient-line-ed w-1 h-full" />
                                </div>
                                <div className="flex items-start">

                                    <div className="edText flex xl:gap-20 md:gap-10 gap-5 relative z-20">
                                        <div className="timeline-logo ">
                                            <img
                                                src={card.imgPath}
                                                alt=""
                                                width={card.imgWidth}
                                                height={card.imgHeight}
                                                loading="lazy"
                                            />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-3xl">{card.title}</h3>
                                            <h4 className="font-semibold text-2xl my-5 text-white-50">{card.school}</h4>
                                            <p className="my-5 text-white-50">
                                                🗓️&nbsp;{card.date}
                                            </p>
                                            <p className="ms-5 my-5 flex flex-col gap-3 text-white-50">
                                                {card.description}
                                            </p>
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

export default Education;