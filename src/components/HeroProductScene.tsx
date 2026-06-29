import { useLayoutEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import gsap from "gsap";
import silverBoxModelUrl from "../models/silver_box_optimized.glb?url";

type FadeMaterial = THREE.MeshStandardMaterial | THREE.MeshPhysicalMaterial;

function getFadeMaterials(group: THREE.Group) {
  const fadeMaterials: FadeMaterial[] = [];

  group.traverse((child) => {
    if (!(child instanceof THREE.Mesh)) {
      return;
    }

    const materials = Array.isArray(child.material)
      ? child.material
      : [child.material];

    materials.forEach((material) => {
      if (
        material instanceof THREE.MeshStandardMaterial ||
        material instanceof THREE.MeshPhysicalMaterial
      ) {
        fadeMaterials.push(material);
      }
    });
  });

  return fadeMaterials;
}

function normalizeModel(scene: THREE.Group, targetSize: number) {
  const clone = scene.clone(true);

  clone.traverse((child) => {
    if (!(child instanceof THREE.Mesh)) {
      return;
    }

    child.castShadow = true;
    child.receiveShadow = true;

    const materials = (Array.isArray(child.material)
      ? child.material
      : [child.material]
    ).map((material) => material.clone());

    materials.forEach((material) => {
      if (
        material instanceof THREE.MeshStandardMaterial ||
        material instanceof THREE.MeshPhysicalMaterial
      ) {
        material.envMapIntensity = 0.72;
        material.transparent = true;
        material.opacity = 0;
        material.needsUpdate = true;
      }
    });

    child.material = Array.isArray(child.material) ? materials : materials[0];
  });

  clone.updateMatrixWorld(true);

  const bounds = new THREE.Box3().setFromObject(clone);
  const center = bounds.getCenter(new THREE.Vector3());
  const size = bounds.getSize(new THREE.Vector3());
  const maxDimension = Math.max(size.x, size.y, size.z);
  const normalizedScale = maxDimension > 0 ? targetSize / maxDimension : 1;

  clone.position.copy(center).multiplyScalar(-1);

  const normalized = new THREE.Group();
  normalized.scale.setScalar(normalizedScale);
  normalized.add(clone);

  return normalized;
}

function HeroBox() {
  const boxRef = useRef<THREE.Group>(null);
  const { scene: silverBoxScene } = useGLTF(silverBoxModelUrl);
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  const silverBoxModel = useMemo(
    () => normalizeModel(silverBoxScene, 2.18),
    [silverBoxScene],
  );

  useLayoutEffect(() => {
    const box = boxRef.current;

    if (!box) {
      return;
    }

    const materials = getFadeMaterials(silverBoxModel);

    if (reducedMotion) {
      materials.forEach((material) => {
        material.opacity = 1;
      });
      return;
    }

    const startY = box.position.y;
    box.position.y = startY - 0.16;

    const timeline = gsap.timeline();

    timeline
      .to(materials, {
        opacity: 1,
        duration: 1.05,
        ease: "sine.out",
        stagger: 0.018,
      })
      .to(
        box.position,
        {
          y: startY,
          duration: 1.15,
          ease: "power3.out",
        },
        0,
      );

    return () => {
      timeline.kill();
    };
  }, [reducedMotion, silverBoxModel]);

  useFrame(({ clock }, delta) => {
    const box = boxRef.current;

    if (!box || reducedMotion) {
      return;
    }

    const elapsed = clock.getElapsedTime();

    box.rotation.x = THREE.MathUtils.damp(
      box.rotation.x,
      -0.06 + Math.sin(elapsed * 0.55) * 0.018,
      2.6,
      delta,
    );
    box.position.y = THREE.MathUtils.damp(
      box.position.y,
      0.16 + Math.sin(elapsed * 0.65) * 0.035,
      3,
      delta,
    );
  });

  return (
    <group
      ref={boxRef}
      position={[1.9, 0.16, -0.72]}
      rotation={[-0.06, -0.62, 0.07]}
      scale={0.86}
    >
      <primitive object={silverBoxModel} />
    </group>
  );
}

useGLTF.preload(silverBoxModelUrl);

export default function HeroProductScene() {
  return (
    <Canvas
      shadows
      dpr={[1, 1.35]}
      camera={{ position: [0, 0.15, 5.25], fov: 37 }}
      gl={{
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      }}
      style={{ pointerEvents: "none" }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.02;
        gl.setClearColor(0x000000, 0);
      }}
    >
      <ambientLight intensity={0.92} color="#f5f8e8" />
      <hemisphereLight args={["#fffbe7", "#354131", 1.05]} />
      <directionalLight
        castShadow
        position={[3.5, 4.6, 4.2]}
        intensity={2.2}
        color="#fff7df"
      />
      <pointLight
        position={[-2.8, 1.2, 2.8]}
        intensity={4.5}
        distance={7}
        decay={2}
        color="#d7e5ff"
      />
      <HeroBox />
    </Canvas>
  );
}
