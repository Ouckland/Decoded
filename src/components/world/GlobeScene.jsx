import { useMemo, useRef, useState } from "react";
import { useIsMobile } from "../../hooks/use-mobile";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html, OrbitControls, Stars } from "@react-three/drei";
import { useReducedMotion } from "motion/react";
import * as THREE from "three";
import projects from "../../data/projects";

const RADIUS = 2;

function toVector({ lat, lon }, radius = RADIUS) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta),
  );
}

function Planet() {
  return (
    <group>
      <mesh>
        <sphereGeometry args={[RADIUS, 64, 64]} />
        <meshStandardMaterial
          color="#1a1714"
          roughness={0.85}
          metalness={0.15}
          emissive="#2a1f14"
          emissiveIntensity={0.35}
        />
      </mesh>
      <mesh scale={1.001}>
        <sphereGeometry args={[RADIUS, 36, 24]} />
        <meshBasicMaterial color="#7d6a4c" wireframe transparent opacity={0.28} />
      </mesh>
      <mesh scale={1.06}>
        <sphereGeometry args={[RADIUS, 48, 48]} />
        <meshBasicMaterial color="#e8b566" transparent opacity={0.05} side={THREE.BackSide} />
      </mesh>
    </group>
  );
}

function Ring({ radius, tilt, opacity }) {
  const points = useMemo(() => {
    const curve = new THREE.EllipseCurve(0, 0, radius, radius, 0, Math.PI * 2);
    return curve.getPoints(160).map((p) => new THREE.Vector3(p.x, 0, p.y));
  }, [radius]);

  const geometry = useMemo(() => new THREE.BufferGeometry().setFromPoints(points), [points]);

  return (
    <lineLoop geometry={geometry} rotation={tilt}>
      <lineBasicMaterial color="#e8d5b0" transparent opacity={opacity} />
    </lineLoop>
  );
}

function Node({ project, onSelect, onHover }) {
  const position = useMemo(() => toVector(project.coords, RADIUS + 0.32), [project]);
  const [hovered, setHovered] = useState(false);
  const Icon = project.icon;

  const linePoints = useMemo(() => {
    const geo = new THREE.BufferGeometry().setFromPoints([
      toVector(project.coords, RADIUS * 0.99),
      position,
    ]);
    return geo;
  }, [project, position]);

  const tether = useMemo(() => {
    const material = new THREE.LineBasicMaterial({
      color: "#e8b566",
      transparent: true,
      opacity: 0.4,
    });
    return new THREE.Line(linePoints, material);
  }, [linePoints]);

  tether.material.opacity = hovered ? 0.9 : 0.4;

  return (
    <group>
      <primitive object={tether} />
      <Html position={position} center distanceFactor={7} zIndexRange={[10, 0]}>
        <button
          type="button"
          onPointerEnter={() => {
            setHovered(true);
            onHover(project);
          }}
          onPointerLeave={() => {
            setHovered(false);
            onHover(null);
          }}
          onClick={() => onSelect(project)}
          className="group flex cursor-pointer flex-col items-center gap-2 border-0 bg-transparent p-0"
          aria-label={`Open ${project.title}`}
        >
          <span
            className={`flex h-14 w-14 items-center justify-center rounded-full border backdrop-blur-md transition-all duration-300 ${
              hovered
                ? "scale-110 border-primary bg-primary text-primary-foreground"
                : "border-border bg-card/60 text-foreground"
            }`}
          >
            <Icon size={22} strokeWidth={1.4} />
          </span>
          <span
            className={`label whitespace-nowrap transition-opacity duration-300 ${
              hovered ? "text-foreground opacity-100" : "opacity-55"
            }`}
          >
            {project.title}
          </span>
        </button>
      </Html>
    </group>
  );
}

function World({ onSelect, onHover, reduceMotion }) {
  const group = useRef();
  const { size } = useThree();
  const aspect = size.width / size.height;
  const scale = Math.min(1, Math.max(0.45, aspect * 0.72));
  const featuredProjects = projects.filter((project) => project.featured);

  useFrame((_, delta) => {
    if (!reduceMotion && group.current) group.current.rotation.y += delta * 0.055;
  });

  return (
    <group ref={group} rotation={[0.25, 0, 0.12]} scale={scale}>
      <Planet />
      <Ring radius={RADIUS * 1.45} tilt={[0.2, 0, 0.35]} opacity={0.16} />
      <Ring radius={RADIUS * 1.8} tilt={[-0.32, 0, -0.2]} opacity={0.1} />
      {featuredProjects.map((project) => (
        <Node key={project.id} project={project} onSelect={onSelect} onHover={onHover} />
      ))}
    </group>
  );
}

export default function GlobeScene({ onSelect, onHover }) {
  const isMobile = useIsMobile();
  const reduceMotion = useReducedMotion();
  return (
    <Canvas
      camera={{ position: [0, 1.1, 8.6], fov: 42 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      style={{ touchAction: "pan-y" }}
    >
      <ambientLight intensity={0.6} />
      <directionalLight position={[4, 5, 5]} intensity={1.5} color="#f6dcae" />
      <pointLight position={[-6, -2, -4]} intensity={18} color="#4fb0c6" />
      <Stars radius={60} depth={40} count={1400} factor={3} fade speed={0.4} />
      <World onSelect={onSelect} onHover={onHover} reduceMotion={reduceMotion} />
      <OrbitControls
        enablePan={false}
        enableZoom={false}
        enableRotate={!isMobile}
        touches={{ ONE: null, TWO: null }}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={Math.PI / 1.7}
        rotateSpeed={0.4}
      />
    </Canvas>
  );
}
