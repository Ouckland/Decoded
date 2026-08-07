import { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { OrbitControls, Stars, Sphere } from "@react-three/drei";
import { Vector3 } from "three";
import GlobeNode from "./GlobeNode";
import { latLonToVector3 } from "./geo";

const GLOBE_RADIUS = 2.2;
const FOCUS_DURATION = 1.1; // seconds
const DEFAULT_CAMERA_POS = new Vector3(0, 0, 8);

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function Scene({ projects, focusedId, onNodeSelect, onFocusComplete }) {
  const globeGroupRef = useRef();
  const controlsRef = useRef();

  const focusFrom = useRef(new Vector3());
  const focusTo = useRef(new Vector3());
  const focusProgress = useRef(1); // 1 = idle / finished
  const focusStartedAt = useRef(0);
  const clockRef = useRef(0);
  const completedRef = useRef(null);

  useEffect(() => {
    if (!focusedId) return;
    const project = projects.find((p) => p.id === focusedId);
    if (!project) return;

    const localPos = latLonToVector3(project.lat, project.lon, GLOBE_RADIUS);
    const worldPos = globeGroupRef.current
      ? localPos.clone().applyQuaternion(globeGroupRef.current.quaternion)
      : localPos;
    const cameraTarget = worldPos.clone().normalize().multiplyScalar(4.6);

    focusFrom.current.copy(controlsRef.current?.object.position ?? DEFAULT_CAMERA_POS);
    focusTo.current.copy(cameraTarget);
    focusProgress.current = 0;
    focusStartedAt.current = clockRef.current;
    completedRef.current = focusedId;

    if (controlsRef.current) controlsRef.current.enabled = false;
  }, [focusedId, projects]);

  useFrame((state, delta) => {
    clockRef.current += delta;

    if (globeGroupRef.current) {
      globeGroupRef.current.rotation.y += delta * 0.06;
    }

    if (focusProgress.current < 1) {
      const t = Math.min(
        1,
        (clockRef.current - focusStartedAt.current) / FOCUS_DURATION
      );
      focusProgress.current = t;
      const eased = easeInOutCubic(t);

      state.camera.position.lerpVectors(focusFrom.current, focusTo.current, eased);
      state.camera.lookAt(0, 0, 0);

      if (t >= 1) {
        if (completedRef.current) {
          onFocusComplete(completedRef.current);
          completedRef.current = null;
        }
        setTimeout(() => {
          if (controlsRef.current) {
            controlsRef.current.enabled = true;
            controlsRef.current.target.set(0, 0, 0);
          }
        }, 250);
      }
    }
  });

  return (
    <>
      <ambientLight intensity={0.6} />
      <pointLight position={[6, 4, 6]} intensity={1.4} color="#4a8b86" />
      <pointLight position={[-6, -4, -4]} intensity={0.8} color="#c98a3e" />

      <Stars radius={60} depth={30} count={2200} factor={2} fade speed={0.4} />

      <group ref={globeGroupRef}>
        <Sphere args={[GLOBE_RADIUS, 40, 40]}>
          <meshStandardMaterial color="#0f1720" wireframe transparent opacity={0.45} />
        </Sphere>
        <Sphere args={[GLOBE_RADIUS - 0.04, 64, 64]}>
          <meshStandardMaterial color="#0b0e14" roughness={1} metalness={0} />
        </Sphere>

        {projects.map((project) => (
          <GlobeNode
            key={project.id}
            project={project}
            isFocused={focusedId === project.id}
            onSelect={onNodeSelect}
          />
        ))}
      </group>

      <OrbitControls
        ref={controlsRef}
        enablePan={false}
        enableZoom={false}
        autoRotate
        autoRotateSpeed={0.5}
        minPolarAngle={Math.PI / 2.6}
        maxPolarAngle={Math.PI / 1.6}
      />
    </>
  );
}

export default Scene;