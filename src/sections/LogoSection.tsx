import { memo, useEffect, useRef, useState } from "react";
import type { IconType } from "react-icons";
import {
    SiAngular,
    SiCss3,
    SiDjango,
    SiDocker,
    SiExpress,
    SiFigma,
    SiGit,
    SiGrafana,
    SiHtml5,
    SiJavascript,
    SiJenkins,
    SiJira,
    SiMongodb,
    SiMysql,
    SiNextdotjs,
    SiNodedotjs,
    SiNpm,
    SiPostgresql,
    SiPrometheus,
    SiPython,
    SiQuarkus,
    SiReact,
    SiSonarqube,
    SiSpringboot,
    SiSymfony,
    SiTailwindcss,
    SiTypescript,
    SiVuedotjs,
} from "react-icons/si";
import TitleHeader from "../components/TitleHeader";
import { logoIconsList1, logoIconsList2 } from "../constants";

const iconMap: Record<string, IconType> = {
    SiReact,
    SiNextdotjs,
    SiVuedotjs,
    SiAngular,
    SiSymfony,
    SiJavascript,
    SiTypescript,
    SiHtml5,
    SiCss3,
    SiTailwindcss,
    SiNpm,
    SiNodedotjs,
    SiExpress,
    SiMongodb,
    SiMysql,
    SiPostgresql,
    SiPython,
    SiGit,
    SiDocker,
    SiJenkins,
    SiSonarqube,
    SiPrometheus,
    SiGrafana,
    SiJira,
    SiFigma,
    SiDjango,
    SiQuarkus,
    SiSpringboot,
};

interface IconProps {
    icon: {
        iconName: string;
        name: string;
    };
}

const LogoIcon = memo(({ icon }: IconProps) => {
    const IconComponent = iconMap[icon.iconName];

    return (
        <div className="flex-none flex-center" title={icon.name}>
            {IconComponent ? (
                <IconComponent size={50} aria-hidden="true" focusable="false" />
            ) : (
                icon.name
            )}
            <p className="text-xl font-semibold px-2 text-center">{icon.name}</p>
        </div>
    );
});

LogoIcon.displayName = "LogoIcon";

const LogoSection = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const [inView, setInView] = useState(false);

    useEffect(() => {
        const section = sectionRef.current;
        if (!section) return;

        if (!("IntersectionObserver" in window)) {
            setInView(true);
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => setInView(entry.isIntersecting),
            { rootMargin: "200px 0px" }
        );

        observer.observe(section);
        return () => observer.disconnect();
    }, []);

    return (
        <section
            ref={sectionRef}
            id="techStack"
            className="md:my-20 my-10 relative"
            aria-labelledby="tech-stack-title"
        >
            <TitleHeader
                id="tech-stack-title"
                title="Skills & Tools"
                sub="💻 Tech Stack"
            />
            {/* First row - scrolls left to right */}
            <div className="marquee h-40">
                <div
                    className="marquee-box md:gap-5 gap-5"
                    style={{ animationPlayState: inView ? "running" : "paused" }}
                >
                    {logoIconsList1.map((icon) => (
                        <div key={`first-${icon.iconName}`} className="marquee-item-left">
                            <LogoIcon icon={icon} />
                        </div>
                    ))}
                    {logoIconsList1.map((icon) => (
                        <div
                            key={`first-dup-${icon.iconName}`}
                            className="marquee-item-left"
                            aria-hidden="true"
                        >
                            <LogoIcon icon={icon} />
                        </div>
                    ))}
                </div>
            </div>

            {/* Second row - scrolls right to left */}
            <div className="marquee h-40">
                <div
                    className="marquee-box md:gap-5 gap-5"
                    style={{
                        animationDirection: "reverse",
                        animationPlayState: inView ? "running" : "paused",
                    }}
                >
                    {logoIconsList2.map((icon) => (
                        <div key={`second-${icon.iconName}`} className="marquee-item-right">
                            <LogoIcon icon={icon} />
                        </div>
                    ))}
                    {logoIconsList2.map((icon) => (
                        <div
                            key={`second-dup-${icon.iconName}`}
                            className="marquee-item-right"
                            aria-hidden="true"
                        >
                            <LogoIcon icon={icon} />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default LogoSection;
