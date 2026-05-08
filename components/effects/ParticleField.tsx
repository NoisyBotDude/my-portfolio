"use client";

import { useEffect, useRef } from "react";

import { cn } from "@/lib/utils";

type ParticleFieldProps = {
  className?: string;
};

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
};

function createParticles(width: number, height: number, count: number) {
  return Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.35,
    vy: (Math.random() - 0.5) * 0.35,
    size: 1.2 + Math.random() * 2.2,
  }));
}

export function ParticleField({ className }: ParticleFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");

    if (!canvas || !context) {
      return;
    }

    const pointer = { x: 0, y: 0, active: false };
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    let frame = 0;

    const configureCanvas = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      const pixelRatio = window.devicePixelRatio || 1;

      canvas.width = width * pixelRatio;
      canvas.height = height * pixelRatio;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      const count = Math.max(18, Math.min(58, Math.floor((width * height) / 22000)));
      particles = createParticles(width, height, count);
      drawFrame(false);
    };

    const drawFrame = (animate: boolean) => {
      context.clearRect(0, 0, width, height);

      for (const particle of particles) {
        if (animate) {
          particle.x += particle.vx;
          particle.y += particle.vy;

          if (particle.x < 0 || particle.x > width) {
            particle.vx *= -1;
          }

          if (particle.y < 0 || particle.y > height) {
            particle.vy *= -1;
          }

          if (pointer.active) {
            const dx = pointer.x - particle.x;
            const dy = pointer.y - particle.y;
            const distance = Math.hypot(dx, dy);

            if (distance < 120) {
              particle.x -= dx * 0.002;
              particle.y -= dy * 0.002;
            }
          }
        }

        context.beginPath();
        context.fillStyle = "rgba(148, 163, 184, 0.85)";
        context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        context.fill();
      }

      for (let index = 0; index < particles.length; index += 1) {
        const particle = particles[index];

        for (let compareIndex = index + 1; compareIndex < particles.length; compareIndex += 1) {
          const target = particles[compareIndex];
          const distance = Math.hypot(particle.x - target.x, particle.y - target.y);

          if (distance < 132) {
            context.beginPath();
            context.strokeStyle = `rgba(99, 102, 241, ${0.18 - distance / 950})`;
            context.lineWidth = 1;
            context.moveTo(particle.x, particle.y);
            context.lineTo(target.x, target.y);
            context.stroke();
          }
        }
      }

      if (pointer.active) {
        const gradient = context.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          150,
        );

        gradient.addColorStop(0, "rgba(34, 211, 238, 0.16)");
        gradient.addColorStop(1, "rgba(34, 211, 238, 0)");
        context.fillStyle = gradient;
        context.beginPath();
        context.arc(pointer.x, pointer.y, 150, 0, Math.PI * 2);
        context.fill();
      }
    };

    const animate = () => {
      drawFrame(true);
      frame = window.requestAnimationFrame(animate);
    };

    const isMotionEnabled = () =>
      document.documentElement.dataset.motion !== "off" &&
      !prefersReducedMotion.matches;

    const syncAnimationState = () => {
      window.cancelAnimationFrame(frame);

      if (isMotionEnabled()) {
        frame = window.requestAnimationFrame(animate);
      } else {
        drawFrame(false);
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active =
        pointer.x >= 0 &&
        pointer.y >= 0 &&
        pointer.x <= rect.width &&
        pointer.y <= rect.height;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const mutationObserver = new MutationObserver(syncAnimationState);
    mutationObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-motion"],
    });

    configureCanvas();
    syncAnimationState();

    window.addEventListener("resize", configureCanvas);
    canvas.addEventListener("pointermove", handlePointerMove);
    canvas.addEventListener("pointerleave", handlePointerLeave);
    prefersReducedMotion.addEventListener("change", syncAnimationState);

    return () => {
      window.cancelAnimationFrame(frame);
      mutationObserver.disconnect();
      window.removeEventListener("resize", configureCanvas);
      canvas.removeEventListener("pointermove", handlePointerMove);
      canvas.removeEventListener("pointerleave", handlePointerLeave);
      prefersReducedMotion.removeEventListener("change", syncAnimationState);
    };
  }, []);

  return <canvas ref={canvasRef} className={cn("particle-field", className)} />;
}
