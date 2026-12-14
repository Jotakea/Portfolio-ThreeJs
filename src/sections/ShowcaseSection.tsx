import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, refreshScrollTriggers } from "../lib/gsap";
import TitleHeader from "../components/TitleHeader";
import { projects } from '../constants';

// Get projects by id
const project1 = projects.find(p => p.id === 1);
const project2 = projects.find(p => p.id === 2);
const project3 = projects.find(p => p.id === 3);

const ProjectIconList = ({ icons, className }: { icons?: string[]; className: string }) => (
    <div className={className}>
        {icons?.map((icon, index) => (
            <div
                key={icon}
                className="border border-white/[0.2] rounded-full bg-black lg:w-10 lg:h-10 w-8 h-8 flex justify-center items-center"
                style={{ transform: `translateX(-${5 * index * 2}px)` }}
            >
                <img
                    src={icon}
                    alt=""
                    width={24}
                    height={24}
                    className="w-full h-full object-contain p-2"
                />
            </div>
        ))}
    </div>
);

const ShowcaseSection = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const project1Ref = useRef(null);
    const project2Ref = useRef(null);
    const project3Ref = useRef(null);

    useGSAP(() => {
        // Animation for the main section
        gsap.fromTo(
            sectionRef.current,
            { opacity: 0 },
            { opacity: 1, duration: 1.5 }
        );

        // Animations for each app showcase
        const cards = [project1Ref.current, project2Ref.current, project3Ref.current];

        cards.forEach((card, index) => {
            gsap.fromTo(
                card,
                {
                    y: 50,
                    opacity: 0,
                },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1,
                    delay: 0.3 * (index + 1),
                    scrollTrigger: {
                        trigger: card,
                        start: "top bottom-=100",
                    },
                }
            );
        });

        refreshScrollTriggers();
    }, []);

    return (
        <section
            ref={sectionRef}
            id="work"
            className="app-showcase"
            aria-labelledby="work-title"
        >
            <div className="w-full">
                <TitleHeader
                    id="work-title"
                    title="Projects Showcase"
                    sub="🛠 My Recent Projects"
                />
                <div className="mt-20 showcaselayout">
                    {/* LEFT */}
                    <div className="first-project-wrapper" ref={project1Ref}>
                        <div className="image-wrapper">
                            <img
                                src={project1?.imgPath}
                                alt={project1?.title}
                                width={project1?.imgWidth}
                                height={project1?.imgHeight}
                                loading="lazy"
                                decoding="async"
                            />
                        </div>
                        <div className="text-content">
                            <h3>{project1?.title}</h3>
                            <p className="text-white-50 md:text-xl">
                                {project1?.description}
                            </p>
                        </div>
                        <ProjectIconList icons={project1?.iconLists} className="flex items-center mt-5" />
                    </div>
                    {/* RIGHT */}
                    <div className="project-list-wrapper overflow-hidden">
                        <div className="project" ref={project2Ref}>
                            <div className="image-wrapper bg-[#C0EAFF]">
                                <img
                                    src={project2?.imgPath}
                                    alt={project2?.title}
                                    width={project2?.imgWidth}
                                    height={project2?.imgHeight}
                                    loading="lazy"
                                    decoding="async"
                                />
                            </div>
                            <h3>{project2?.title}</h3>
                            <ProjectIconList icons={project2?.iconLists} className="flex items-center mt-3" />
                        </div>

                        <div className="project" ref={project3Ref}>
                            <div className="image-wrapper bg-[#2A5172]">
                                <img
                                    src={project3?.imgPath}
                                    alt={project3?.title}
                                    width={project3?.imgWidth}
                                    height={project3?.imgHeight}
                                    loading="lazy"
                                    decoding="async"
                                />
                            </div>
                            <h3>{project3?.title}</h3>
                            <ProjectIconList icons={project3?.iconLists} className="flex items-center mt-3" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default ShowcaseSection
