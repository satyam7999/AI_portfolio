"use client";

export function AmbientBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Aurora blobs */}
      <div className="absolute -top-[40%] -left-[20%] h-[80vh] w-[60vw] rounded-full bg-accent/[0.04] blur-[120px] animate-float" />
      <div
        className="absolute -bottom-[30%] -right-[15%] h-[70vh] w-[50vw] rounded-full bg-amber/[0.03] blur-[100px] animate-float"
        style={{ animationDelay: "-3s" }}
      />
      <div
        className="absolute top-[20%] right-[10%] h-[50vh] w-[40vw] rounded-full bg-accent/[0.02] blur-[80px] animate-float"
        style={{ animationDelay: "-5s" }}
      />

      {/* Faint grid */}
      <div
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `linear-gradient(var(--foreground) 1px, transparent 1px), linear-gradient(90deg, var(--foreground) 1px, transparent 1px)`,
          backgroundSize: "80px 80px",
          maskImage:
            "radial-gradient(ellipse at 50% 50%, black 20%, transparent 70%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at 50% 50%, black 20%, transparent 70%)",
        }}
      />

      {/* Film grain */}
      <div className="grain-overlay" />
    </div>
  );
}
