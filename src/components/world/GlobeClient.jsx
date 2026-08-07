import { lazy, Suspense } from "react";

const GlobeScene = lazy(() => import("./GlobeScene"));

export default function GlobeClient(props) {
  return (
    <Suspense fallback={null}>
      <GlobeScene {...props} />
    </Suspense>
  );
}