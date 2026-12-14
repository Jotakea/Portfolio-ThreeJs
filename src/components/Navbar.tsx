import { useState, useEffect } from "react";

import { navLinks } from "../constants";

const NavBar = () => {
    // track if the user has scrolled down the page
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        let frame = 0;

        const handleScroll = () => {
            if (frame) return;

            frame = window.requestAnimationFrame(() => {
                frame = 0;
                setScrolled(window.scrollY > 10);
            });
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        handleScroll();

        return () => {
            window.removeEventListener("scroll", handleScroll);
            if (frame) window.cancelAnimationFrame(frame);
        };
    }, []);

    return (
        <header className={`navbar ${scrolled ? "scrolled" : "not-scrolled"}`}>
            <div className="inner">
                <a href="#hero" className="logo flex items-center gap-2">
                    <img
                        className="size-9"
                        src="/images/favicon-64x64.webp"
                        alt=""
                        width={36}
                        height={36}
                    />
                    Mohamed Nacer Adhoum
                </a>
                <div className="flex items-center gap-5">
                    <nav className="desktop" aria-label="Primary">
                        <ul>
                            {navLinks.map(({ link, name }) => (
                                <li key={name} className="group">
                                    <a href={link}>
                                        <span>{name}</span>
                                        <span className="underline" aria-hidden="true" />
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <a href="#contact" className="contact-btn group">
                        <div className="inner">
                            <span>Contact me</span>
                        </div>
                    </a>
                </div>
            </div>
        </header>
    );
}

export default NavBar;
