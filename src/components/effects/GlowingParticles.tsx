import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

interface ParticleSet {
  count: number;
  size: number;
  speed: number;
  color: string;
}

interface GlowingParticlesProps {
  particleSets: ParticleSet[];
}

const GlowingParticles = ({ particleSets }: GlowingParticlesProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas dimensions
    const setCanvasDimensions = () => {
      if (canvas) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      }
    };
    setCanvasDimensions();
    window.addEventListener("resize", setCanvasDimensions);

    // Particle class with customizable properties
    class Particle {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      color: string;

      constructor(set: ParticleSet) {
        if (!canvas) throw new Error("Canvas is not defined");
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        // Using non-null assertion operator (!)
        //   this.x = Math.random() * (canvas!.width);
        //   this.y = Math.random() * (canvas!.height);
        // OR using default values
        //   this.x = Math.random() * (canvas?.width || window.innerWidth);
        //   this.y = Math.random() * (canvas?.height || window.innerHeight);
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = set.size + Math.random() * 1; // Slight variation
        this.speedX = (Math.random() * 2 - 1) * set.speed;
        this.speedY = (Math.random() * 2 - 1) * set.speed;
        this.color = set.color;
        // Random color from our theme palette
        // const colors = ["#3CEFFF", "#6A3CEF", "#EF3CFE", "#3CEFB1"];
        this.color = set.color;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        // Bounce off edges
        if (!canvas) throw new Error("Canvas is not defined");
        if (this.x > canvas.width || this.x < 0) this.speedX = -this.speedX;
        if (this.y > canvas.height || this.y < 0) this.speedY = -this.speedY;
      }

      draw() {
        if (!ctx) return;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
        // Add glow effect
        ctx.shadowBlur = 15;
        ctx.shadowColor = this.color;
      }
    }

    // Create particles for each set
    const allParticles: Particle[][] = particleSets.map((set) => {
      const particles: Particle[] = [];
      for (let i = 0; i < set.count; i++) {
        particles.push(new Particle(set));
      }
      return particles;
    });

    // Animation loop
    let animationFrameId: number;
    const animate = () => {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Update and draw all particles
      allParticles.forEach((set) => {
        set.forEach((particle) => {
          particle.update();
          particle.draw();
        });
      });

      // Connect particles if close enough
      const flatParticles = allParticles.flat();
      for (let i = 0; i < flatParticles.length; i++) {
        for (let j = i + 1; j < flatParticles.length; j++) {
          const dx = flatParticles[i].x - flatParticles[j].x;
          const dy = flatParticles[i].y - flatParticles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < 100) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(60, 239, 255, ${0.2 - distance / 500})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(flatParticles[i].x, flatParticles[i].y);
            ctx.lineTo(flatParticles[j].x, flatParticles[j].y);
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    // Cleanup
    return () => {
      window.removeEventListener("resize", setCanvasDimensions);
      cancelAnimationFrame(animationFrameId);
    };
  }, [particleSets]);

  return (
    <motion.canvas
      ref={canvasRef}
      className="absolute inset-0 z-0"
      initial={{ opacity: 0 }}
      animate={{ opacity: 0.6 }}
      transition={{ duration: 1.5 }}
    />
  );
};

export default GlowingParticles;
