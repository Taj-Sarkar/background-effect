// /components/GradientBackground.tsx
"use client";
import GradientBlinds from "../components/GradientBlinds";

export default function GradientBackground() {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        width: "100vw",
        height: "100vh",
        zIndex: 0,
        overflow: "hidden",
      }}
    >
      <GradientBlinds
        gradientColors={["#FF9FFC", "#5227FF"]}
        angle={20}
        noise={0.5}
        blindCount={16}
        blindMinWidth={60}
        spotlightRadius={0.5}
        // spotlightSoftness={1}
        // spotlightOpacity={1}
        mouseDampening={0.15}
        distortAmount={0}
        // shineDirection="left"
        // mixBlendMode="lighten"
      />
    </div>
  );
}
