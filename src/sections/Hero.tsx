import { lazy, Suspense, useEffect, useState } from "react"
import { words } from "../constants/index"
import AnimatedCounter from "../components/AnimatedCounter"
import Button from "../components/Button"
import LazyVisible from "../components/LazyVisible"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"

const HeroExperience = lazy(() => import("../components/models/HeroModels/HeroExperience"))

const Hero = () => {
    const [showHeroExperience, setShowHeroExperience] = useState(false);

    useEffect(() => {
        let idleId: number | undefined;
        let timeoutId: number | undefined;
        let cancelled = false;

        const mountExperience = () => {
            if (!cancelled) setShowHeroExperience(true);
        };

        const scheduleExperience = () => {
            if (cancelled) return;

            timeoutId = window.setTimeout(() => {
                if (cancelled) return;

                if (typeof window.requestIdleCallback === "function") {
                    idleId = window.requestIdleCallback(mountExperience, { timeout: 2000 });
                } else {
                    mountExperience();
                }
            }, 2500);
        };

        if (document.readyState === "complete") {
            scheduleExperience();
        } else {
            window.addEventListener("load", scheduleExperience, { once: true });
        }

        return () => {
            cancelled = true;
            window.removeEventListener("load", scheduleExperience);
            if (idleId !== undefined) window.cancelIdleCallback(idleId);
            if (timeoutId !== undefined) window.clearTimeout(timeoutId);
        };
    }, []);

    useGSAP(() => {
        gsap.fromTo('.hero-text h1',
            {
                opacity: 0,
                y: 50,
            },
            {
                opacity: 1,
                y: 0,
                stagger: 0.5,
                duration: 1,
                ease: 'power3.inOut',
            }
        )
    })
    return (
        <section id="hero" className="relative overflow-hidden" aria-labelledby="hero-title">
            <div className="absolute top-0 left-0 z-10">
                <img
                    src="/images/bg.webp"
                    alt=""
                    width={418}
                    height={327}
                    fetchPriority="high"
                    decoding="async"
                />
            </div>
            <div className="hero-layout">
                {/* LEFT: HERO CONTENT */}
                <header className="flex flex-col justify-center md:w-full w-screen md:px-20 px-5">
                    <div className="flex flex-col gap-7">
                        <div className="hero-text">
                            <h1 id="hero-title">
                                Shaping
                                <span className="slide">
                                    <span className="wrapper">
                                        {words.map((word, index) => (
                                            <span
                                                key={index}
                                                className="flex items-center md:gap-3 gap-1 pb-2"
                                            >
                                                <img
                                                    src={word.imgPath}
                                                    alt=""
                                                    width={48}
                                                    height={48}
                                                    className="xl:size-12 md:size-10 size-7 md:p-2 p-1 rounded-full bg-white-50"
                                                />
                                                <span>{word.text}</span>
                                            </span>
                                        ))}
                                    </span>
                                </span>
                            </h1>
                            <h1>into Real Projects</h1>
                            <h1>that Deliver Results</h1>
                        </div>
                        <p className="text-white-50 md:text-xl relative z-10 pointer-events-none">
                            Hi, I’m Mohamed Nacer, a fullstack developer based in Tunisia with a passion for
                            code.
                        </p>
                        <Button
                            text="See My Work"
                            className="md:w-80 md:h-16 w-60 h-12"
                            id="button"
                        />
                    </div>
                </header>
                {/*RIGHT: 3D IMAGE*/}
                <figure>
                    <div className="hero-3d-layout">
                        <LazyVisible className="h-full w-full">
                            {showHeroExperience ? (
                                <Suspense fallback={null}>
                                    <HeroExperience />
                                </Suspense>
                            ) : null}
                        </LazyVisible>
                    </div>
                </figure>
            </div>
            <AnimatedCounter />
        </section>
    )
}

export default Hero
