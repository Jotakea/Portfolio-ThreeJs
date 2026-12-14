import { MeshPhongMaterial, MeshStandardMaterial } from 'three'
import type { Material, Mesh } from 'three'
import { useMemo } from "react";
import { useGLTF, useTexture } from '@react-three/drei'
import type { GLTF } from 'three-stdlib'

type GLTFResult = GLTF & {
  nodes: {
    _________6_blinn1_0: Mesh
    body1_blinn1_0: Mesh
    cabin_blinn1_0: Mesh
    chair_body_blinn1_0: Mesh
    comp_blinn1_0: Mesh
    emis_lambert1_0: Mesh
    handls_blinn1_0: Mesh
    keyboard_blinn1_0: Mesh
    kovrik_blinn1_0: Mesh
    lamp_bl_blinn1_0: Mesh
    lamp_white_blinn1_0: Mesh
    miuse_blinn1_0: Mesh
    monitor2_blinn1_0: Mesh
    monitor3_blinn1_0: Mesh
    pCylinder5_blinn1_0: Mesh
    pillows_blinn1_0: Mesh
    polySurface53_blinn1_0: Mesh
    radiator_blinn1_0: Mesh
    radiator_blinn1_0001: Mesh
    railing_blinn1_0: Mesh
    red_bttns_blinn1_0: Mesh
    red_vac_blinn1_0: Mesh
    stylus_blinn1_0: Mesh
    table_blinn1_0: Mesh
    tablet_blinn1_0: Mesh
    triangle_blinn1_0: Mesh
    vac_black_blinn1_0: Mesh
    vacuum1_blinn1_0: Mesh
    vacuumgrey_blinn1_0: Mesh
    vires_blinn1_0: Mesh
    window_blinn1_0: Mesh
    window4_phong1_0: Mesh
  }
  materials: {
    blinn1: MeshStandardMaterial
    lambert1: MeshStandardMaterial
    phong1: MeshStandardMaterial
  }
}

export function Room(props: React.JSX.IntrinsicElements['group']) {
  const { nodes, materials: gltfMaterials } = useGLTF(
    '/models/optimized-room.meshopt.glb'
  ) as unknown as GLTFResult
  const matcapTexture = useTexture('/images/textures/mat1.webp');

  const localMaterials = useMemo(() => ({
    curtain: new MeshPhongMaterial({
      color: "#d90429",
    }),
    body: new MeshPhongMaterial({
      map: matcapTexture,
    }),
    table: new MeshPhongMaterial({
      color: "#582f0e",
    }),
    radiator: new MeshPhongMaterial({
      color: "#fff",
    }),
    comp: new MeshStandardMaterial({
      color: "#fff",
    }),
    pillow: new MeshPhongMaterial({
      color: "#8338ec",
    }),
    chair: new MeshPhongMaterial({
      color: "#000",
    }),
  }), [matcapTexture]);

  const meshEntries = useMemo<Array<[keyof GLTFResult['nodes'], Material]>>(() => [
    ['_________6_blinn1_0', localMaterials.curtain],
    ['body1_blinn1_0', localMaterials.body],
    ['cabin_blinn1_0', localMaterials.table],
    ['chair_body_blinn1_0', localMaterials.chair],
    ['comp_blinn1_0', localMaterials.comp],
    ['emis_lambert1_0', gltfMaterials.lambert1],
    ['handls_blinn1_0', gltfMaterials.blinn1],
    ['keyboard_blinn1_0', gltfMaterials.blinn1],
    ['kovrik_blinn1_0', gltfMaterials.blinn1],
    ['lamp_bl_blinn1_0', gltfMaterials.blinn1],
    ['lamp_white_blinn1_0', gltfMaterials.blinn1],
    ['miuse_blinn1_0', gltfMaterials.blinn1],
    ['monitor2_blinn1_0', gltfMaterials.blinn1],
    ['monitor3_blinn1_0', gltfMaterials.blinn1],
    ['pCylinder5_blinn1_0', gltfMaterials.blinn1],
    ['pillows_blinn1_0', localMaterials.pillow],
    ['polySurface53_blinn1_0', gltfMaterials.blinn1],
    ['radiator_blinn1_0', localMaterials.radiator],
    ['radiator_blinn1_0001', gltfMaterials.blinn1],
    ['railing_blinn1_0', gltfMaterials.blinn1],
    ['red_bttns_blinn1_0', gltfMaterials.blinn1],
    ['red_vac_blinn1_0', gltfMaterials.blinn1],
    ['stylus_blinn1_0', gltfMaterials.blinn1],
    ['table_blinn1_0', localMaterials.table],
    ['tablet_blinn1_0', gltfMaterials.blinn1],
    ['triangle_blinn1_0', gltfMaterials.blinn1],
    ['vac_black_blinn1_0', gltfMaterials.blinn1],
    ['vacuum1_blinn1_0', gltfMaterials.blinn1],
    ['vacuumgrey_blinn1_0', gltfMaterials.blinn1],
    ['vires_blinn1_0', gltfMaterials.blinn1],
    ['window_blinn1_0', gltfMaterials.blinn1],
    ['window4_phong1_0', gltfMaterials.phong1],
  ], [localMaterials, gltfMaterials]);

  return (
    <group {...props} dispose={null}>
      {meshEntries.map(([nodeKey, material]) => {
        const node = nodes[nodeKey];
        return (
          <mesh
            key={nodeKey}
            geometry={node.geometry}
            material={material}
            position={node.position}
            rotation={node.rotation}
            scale={node.scale}
          />
        );
      })}
    </group>
  );
}

useGLTF.preload('/models/optimized-room.meshopt.glb')
