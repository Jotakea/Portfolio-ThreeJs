import { useEffect, useRef, useState, type ReactNode } from "react";

interface LazyVisibleProps {
    children: ReactNode;
    className?: string;
    rootMargin?: string;
}

const LazyVisible = ({
    children,
    className,
    rootMargin = "400px 0px",
}: LazyVisibleProps) => {
    const ref = useRef<HTMLDivElement>(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        if (visible || !ref.current) return;

        if (!("IntersectionObserver" in window)) {
            setVisible(true);
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.disconnect();
                }
            },
            { rootMargin }
        );

        observer.observe(ref.current);

        return () => observer.disconnect();
    }, [visible, rootMargin]);

    return (
        <div ref={ref} className={className}>
            {visible ? children : null}
        </div>
    );
};

export default LazyVisible;
