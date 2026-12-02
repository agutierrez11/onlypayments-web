import React, { Suspense, useEffect, useRef, useState } from "react";

interface LazySectionProps {
  children: React.ReactNode;
  minHeight?: string;
  label?: string;
  dark?: boolean;
}

/**
 * Defers mounting heavy visualization components until they approach the viewport,
 * keeping initial bundle execution and mobile GPU usage lightweight.
 */
export function LazySection({
  children,
  minHeight = "320px",
  label = "Cargando módulo interactivo...",
  dark = false,
}: LazySectionProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (visible) return;
    const node = hostRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "350px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [visible]);

  const fallback = (
    <div
      style={{ minHeight }}
      className={`w-full flex items-center justify-center rounded-2xl border text-xs font-mono ${
        dark
          ? "bg-slate-950/60 border-slate-800 text-slate-400"
          : "bg-[#F3F3F4] border-[#E5E6EA] text-[#8B8F9A]"
      }`}
    >
      {label}
    </div>
  );

  return (
    <div ref={hostRef} className="w-full">
      {visible ? <Suspense fallback={fallback}>{children}</Suspense> : fallback}
    </div>
  );
}
