import { Suspense, useEffect, type RefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useGLTF, View } from "@react-three/drei";

import { techStackIcons } from "../../../constants";
import { TechIconModel } from "./TechIcon";

useGLTF.setDecoderPath("/draco/");

interface TechStackCanvasProps {
    iconRefs: RefObject<HTMLDivElement | null>[];
}

const ClearCanvas = () => {
    const gl = useThree((state) => state.gl);

    useFrame(() => {
        gl.setScissorTest(false);
        gl.setViewport(0, 0, gl.domElement.width, gl.domElement.height);
        gl.clear();
    }, -1);

    return null;
};

const InvalidateOnScroll = ({ iconRefs }: TechStackCanvasProps) => {
    const invalidate = useThree((state) => state.invalidate);

    useEffect(() => {
        let frame = 0;

        const isNearViewport = () =>
            iconRefs.some(({ current }) => {
                if (!current) return false;
                const rect = current.getBoundingClientRect();
                return rect.bottom > -200 && rect.top < window.innerHeight + 200;
            });

        const requestFrame = () => {
            if (frame || !isNearViewport()) return;
            frame = window.requestAnimationFrame(() => {
                frame = 0;
                invalidate();
            });
        };

        window.addEventListener("scroll", requestFrame, { passive: true });
        window.addEventListener("resize", requestFrame);
        requestFrame();

        return () => {
            window.removeEventListener("scroll", requestFrame);
            window.removeEventListener("resize", requestFrame);
            if (frame) window.cancelAnimationFrame(frame);
        };
    }, [iconRefs, invalidate]);

    return null;
};

const TechStackCanvas = ({ iconRefs }: TechStackCanvasProps) => {
    useEffect(() => {
        techStackIcons.forEach(({ modelPath }) => useGLTF.preload(modelPath));
    }, []);

    return (
        <Canvas
            frameloop="demand"
            dpr={[1, 1.5]}
            gl={{ alpha: true, antialias: false, powerPreference: "high-performance" }}
            style={{
                position: "fixed",
                inset: 0,
                width: "100vw",
                height: "100vh",
                pointerEvents: "none",
                zIndex: 20,
            }}
        >
            <ClearCanvas />
            <InvalidateOnScroll iconRefs={iconRefs} />
            {techStackIcons.map((model, index) => (
                <View
                    key={model.name}
                    track={iconRefs[index] as RefObject<HTMLElement>}
                    index={index + 1}
                >
                    <Suspense fallback={null}>
                        <TechIconModel model={model} />
                    </Suspense>
                </View>
            ))}
        </Canvas>
    );
};

export default TechStackCanvas;
