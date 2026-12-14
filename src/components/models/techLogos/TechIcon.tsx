import { useGLTF } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { useEffect } from "react";
import { Mesh, MeshStandardMaterial, type Object3D } from "three";
import type { TechStackIcon } from "../../../constants";

useGLTF.setDecoderPath("/draco/");

export const TechIconModel = ({ model }: { model: TechStackIcon }) => {
    const result = useGLTF(model.modelPath);
    const scene = Array.isArray(result) ? result[0].scene : result.scene;
    const invalidate = useThree((state) => state.invalidate);

    useEffect(() => {
        if (model.name === "Interactive Developer") {
            scene.traverse((child: Object3D) => {
                if (child instanceof Mesh && child.name === "Object_5") {
                    child.material = new MeshStandardMaterial({ color: "white" });
                }
            });
        }
        invalidate();
    }, [scene, model.name, invalidate]);

    return (
        <>
            <ambientLight intensity={0.7} />
            <directionalLight position={[5, 5, 5]} intensity={1.5} />
            <spotLight
                position={[10, 15, 10]}
                angle={0.3}
                penumbra={1}
                intensity={2}
            />
            <group scale={model.scale} rotation={model.rotation}>
                <primitive object={scene} />
            </group>
        </>
    );
};

export default TechIconModel;
