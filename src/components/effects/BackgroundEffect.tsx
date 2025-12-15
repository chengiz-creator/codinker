import GlowingParticles from "./GlowingParticles";

const BackgroundEffect = () => {
  const particleSets = [
    { count: 20, size: 2, speed: 0.3, color: "#3CEFFF" },
    { count: 30, size: 1, speed: 0.5, color: "#6A3CEF" },
  ];

  return (
    <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">
      <GlowingParticles particleSets={particleSets} />
    </div>
  );
};

export default BackgroundEffect;
