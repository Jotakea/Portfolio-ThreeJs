import {
    Suspense,
    useEffect,
    useRef,
    useState,
    type ReactNode,
} from "react";

interface LazySectionProps {
    children: ReactNode;
    id?: string;
    className?: string;
    minHeightClassName: string;
    rootMargin?: string;
    as?: "section" | "footer";
}

const LazySection = ({
    children,
    id,
    className,
    minHeightClassName,
    rootMargin = "300px 0px",
    as: Tag = "section",
}: LazySectionProps) => {
    const placeholderRef = useRef<HTMLElement>(null);
    const [active, setActive] = useState(false);
    const placeholderClassName = [className, minHeightClassName]
        .filter(Boolean)
        .join(" ");

    useEffect(() => {
        const loadHashTarget = () => {
            if (!id || window.location.hash !== `#${id}`) return;

            setActive(true);
            window.requestAnimationFrame(() => {
                document.getElementById(id)?.scrollIntoView({ block: "start" });
            });
        };

        loadHashTarget();
        window.addEventListener("hashchange", loadHashTarget);

        return () => window.removeEventListener("hashchange", loadHashTarget);
    }, [id]);

    useEffect(() => {
        if (active) return;

        const node = placeholderRef.current;
        if (!node) return;

        if (!("IntersectionObserver" in window)) {
            setActive(true);
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setActive(true);
                    observer.disconnect();
                }
            },
            { rootMargin }
        );

        observer.observe(node);
        return () => observer.disconnect();
    }, [active, rootMargin]);

    if (!active) {
        return (
            <Tag
                ref={placeholderRef}
                id={id}
                className={placeholderClassName}
                aria-hidden="true"
            />
        );
    }

    return (
        <Suspense
            fallback={
                <Tag
                    id={id}
                    className={placeholderClassName}
                    aria-hidden="true"
                />
            }
        >
            {children}
        </Suspense>
    );
};

export default LazySection;
