import { useMemo, useRef, useLayoutEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gameBoyModelUrl from "../models/gameboy.glb?url";
import { sceneMotion } from "../sceneMotion";

gsap.registerPlugin(ScrollTrigger);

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
        material.envMapIntensity = 0.75;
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

function FloatingGameBoy() {
  const groupRef = useRef<THREE.Group>(null);
  const modelRef = useRef<THREE.Group>(null);
  const { scene: gameBoyScene } = useGLTF(gameBoyModelUrl);
  const { viewport } = useThree();
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  useLayoutEffect(() => {
    if (!modelRef.current || reducedMotion) return;

    const heroSection = document.querySelector("#legacy");
    if (!heroSection) return;

    // Rotación del Game Boy durante el scroll del hero
    gsap.to(modelRef.current.rotation, {
      y: Math.PI * 2, // Rotación completa de 360 grados
      scrollTrigger: {
        trigger: "#legacy",
        start: "top top",
        end: "bottom top",
        scrub: 1,
      },
    });

    // Al final del scroll, poner de frente (y = 0)
    gsap.to(modelRef.current.rotation, {
      y: 0,
      scrollTrigger: {
        trigger: "#journey",
        start: "top center",
        end: "top center+=1",
        scrub: true,
      },
    });
  }, []);

  const model = useMemo(() => {
    return normalizeModel(gameBoyScene, 1.8);
  }, [gameBoyScene]);

  useLayoutEffect(() => {
    const gameBoy = modelRef.current;

    if (!gameBoy) {
      return;
    }

    const materials = getFadeMaterials(model);

    if (reducedMotion) {
      materials.forEach((material) => {
        material.opacity = 1;
      });
      return;
    }

    gameBoy.scale.setScalar(0.92);

    const timeline = gsap.timeline();

    timeline
      .to(materials, {
        opacity: 1,
        duration: 0.72,
        ease: "power2.out",
        stagger: 0.012,
      })
      .to(
        gameBoy.scale,
        {
          x: 1,
          y: 1,
          z: 1,
          duration: 0.82,
          ease: "power3.out",
        },
        0,
      );

    return () => {
      timeline.kill();
    };
  }, [model, reducedMotion]);

  useFrame(({ clock, pointer }, delta) => {
    const group = groupRef.current;
    const gameBoy = modelRef.current;

    if (!group || !gameBoy || reducedMotion) {
      return;
    }

    const elapsed = clock.getElapsedTime();
    const floatOffset = Math.sin(elapsed * 0.72) * 0.07;

    group.position.x = THREE.MathUtils.damp(
      group.position.x,
      sceneMotion.x * viewport.width,
      4.5,
      delta,
    );
    group.position.y = THREE.MathUtils.damp(
      group.position.y,
      sceneMotion.y * viewport.height + floatOffset,
      4.5,
      delta,
    );
    group.scale.setScalar(
      THREE.MathUtils.damp(group.scale.x, sceneMotion.scale, 4.5, delta),
    );
    group.rotation.x = THREE.MathUtils.damp(
      group.rotation.x,
      pointer.y * 0.055 - 0.04,
      3.2,
      delta,
    );
    group.rotation.y = THREE.MathUtils.damp(
      group.rotation.y,
      pointer.x * 0.12,
      3.2,
      delta,
    );
  });

  return (
    <group
      ref={groupRef}
      position={[0.38, 0.04, 0]}
      rotation={[-0.04, 0, -0.07]}
    >
      <group ref={modelRef} rotation={[0.08, -0.42, -0.34]}>
        <primitive object={model} />
      </group>
    </group>
  );
}

useGLTF.preload(gameBoyModelUrl);

export default function HeroScene() {
  return (
    <Canvas
      shadows
      dpr={[1, 1.6]}
      camera={{ position: [0, 0.15, 5.25], fov: 37 }}
      gl={{
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      }}
      style={{ pointerEvents: "none" }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.04;
        gl.setClearColor(0x000000, 0);
      }}
    >
      <ambientLight intensity={0.72} color="#eef5dc" />
      <hemisphereLight args={["#f6ffe0", "#34402f", 1.15]} />
      <directionalLight
        castShadow
        position={[4.2, 5.2, 4.8]}
        intensity={2.35}
        color="#fffce8"
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-far={12}
        shadow-camera-left={-3}
        shadow-camera-right={3}
        shadow-camera-top={3}
        shadow-camera-bottom={-3}
      />
      <pointLight
        position={[-3.8, 1.4, 3]}
        intensity={7}
        distance={9}
        decay={2}
        color="#c9ddff"
      />
      <pointLight
        position={[3.2, -1.4, 2.4]}
        intensity={5}
        distance={7}
        decay={2}
        color="#dfff9d"
      />
      <rectAreaLight
        position={[-2.5, 3.2, 3]}
        width={3}
        height={5}
        intensity={3.2}
        color="#ffffff"
        rotation={[-0.45, -0.55, 0]}
      />

      <FloatingGameBoy />
    </Canvas>
  );
}
