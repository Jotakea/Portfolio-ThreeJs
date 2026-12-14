import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

let refreshFrame = 0;

export const refreshScrollTriggers = () => {
    if (typeof window === "undefined") return;

    if (refreshFrame) window.cancelAnimationFrame(refreshFrame);
    refreshFrame = window.requestAnimationFrame(() => {
        refreshFrame = window.requestAnimationFrame(() => {
            refreshFrame = 0;
            ScrollTrigger.refresh();
        });
    });
};

if (typeof document !== "undefined" && document.fonts) {
    document.fonts.ready.then(refreshScrollTriggers);
}

export { gsap, ScrollTrigger };
