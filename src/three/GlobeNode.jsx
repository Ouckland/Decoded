import { Html } from "@react-three/drei";
import { motion } from "motion/react";
import { latLonToVector3 } from "./geo";

const NODE_RADIUS = 2.55;

function GlobeNode({ project, isFocused, onSelect }) {
  const position = latLonToVector3(project.lat, project.lon, NODE_RADIUS);
  const Icon = project.icon;

  return (
    <Html
      position={position}
      occlude="blending"
      distanceFactor={8}
      zIndexRange={[10, 0]}
      style={{ pointerEvents: "auto" }}
    >
      <motion.button
        type="button"
        className={`globe-node${isFocused ? " globe-node--focused" : ""}`}
        onClick={() => onSelect(project.id)}
        whileHover={{ scale: 1.12 }}
        whileTap={{ scale: 0.96 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
      >
        <Icon size={20} strokeWidth={1.6} />
        <span>{project.title}</span>
      </motion.button>
    </Html>
  );
}

export default GlobeNode;