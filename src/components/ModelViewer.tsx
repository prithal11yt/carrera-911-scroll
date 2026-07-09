"use client";

import { ReactNode, Suspense, lazy, useEffect, useState } from "react";

/**
 * Progressive 3D mount point required by the brief:
 * - If /models/porsche-911.glb exists, lazy-load the React Three Fiber
 *   viewer and render the real model (drag to orbit).
 * - If it doesn't (the shipped default), render the children — the
 *   AI-filmed frame-scrub fallback that the rest of the site uses.
 * The R3F bundle is only downloaded when the model is actually present.
 */
const ThreeStage = lazy(() => import("./ThreeStage"));

export default function ModelViewer({ children }: { children: ReactNode }) {
  const [hasModel, setHasModel] = useState(false);

  useEffect(() => {
    fetch("models/porsche-911.glb", { method: "HEAD" })
      .then((r) => {
        const type = r.headers.get("content-type") ?? "";
        // dev servers answer 200 text/html for missing files — require a real binary
        if (r.ok && !type.includes("text/html")) setHasModel(true);
      })
      .catch(() => {});
  }, []);

  if (!hasModel) return <>{children}</>;
  return (
    <Suspense fallback={<>{children}</>}>
      <ThreeStage />
    </Suspense>
  );
}
