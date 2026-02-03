import { useEffect, useRef, useState } from "react";

interface DisintegrateTextProps {
  text: string;
  onComplete?: () => void;
  disintegrationDelay?: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  alpha: number;
  delay: number;
  startFrame: number;
}

function getRgbFromColor(color: string): string {
  if (typeof document === "undefined") return "0, 0, 0";
  const canvas = document.createElement("canvas");
  canvas.width = 1;
  canvas.height = 1;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return "0, 0, 0";

  ctx.fillStyle = color;
  ctx.fillRect(0, 0, 1, 1);
  const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
  return `${r}, ${g}, ${b}`;
}

export function DisintegrateText({
  text,
  onComplete,
  disintegrationDelay = 0,
}: DisintegrateTextProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animationRef = useRef<number>(0);
  const [themeVersion, setThemeVersion] = useState(0);

  useEffect(() => {
    // Observer for theme changes
    const observer = new MutationObserver(() => {
      setThemeVersion((v) => v + 1);
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !text) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resolvedColor =
      getComputedStyle(document.body).color || "rgb(0, 0, 0)";
    const colorRGB = getRgbFromColor(resolvedColor);

    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio;
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    ctx.font = "700 1.5rem sans-serif";
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";

    const textX = 0;
    const textY = rect.height / 2;

    const textMetrics = ctx.measureText(text);
    const textWidth = textMetrics.width;
    const textStartX = 0;
    const textTop = textY - textMetrics.actualBoundingBoxAscent;
    const textBottom = textY + textMetrics.actualBoundingBoxDescent;

    const charBoundaries: number[] = [];
    for (let i = 0; i < text.length; i++) {
      const boundary =
        textStartX + ctx.measureText(text.substring(0, i + 1)).width;
      charBoundaries.push(boundary);
    }

    ctx.fillStyle = `rgb(${colorRGB})`;
    ctx.fillText(text, textX, textY);
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const pixels = imageData.data;

    particlesRef.current = [];
    const DELAY_PER_CHAR = 4;

    for (let y = 0; y < canvas.height; y += 1) {
      for (let x = 0; x < canvas.width; x += 1) {
        const i = (y * canvas.width + x) * 4;
        const alpha = pixels[i + 3];

        if (alpha > 50) {
          const particleX = x / dpr;

          const charIndex = charBoundaries.findIndex(
            (boundary) => particleX < boundary
          );
          const finalCharIndex = charIndex === -1 ? text.length - 1 : charIndex;

          const delay = (text.length - 1 - finalCharIndex) * DELAY_PER_CHAR;

          particlesRef.current.push({
            x: particleX,
            y: y / dpr,
            vx: -Math.random() * 6 - 3,
            vy: (Math.random() - 0.5) * 2,
            life: 0,
            maxLife: 60 + Math.random() * 40,
            size: Math.random() * 1 + 0.4,
            alpha: 1,
            delay: delay,
            startFrame: -1,
          });
        }
      }
    }

    ctx.clearRect(0, 0, rect.width, rect.height);
    ctx.fillStyle = `rgb(${colorRGB})`;
    ctx.fillText(text, textX, textY);

    let completed = false;
    let frameCount = 0;

    const animate = () => {
      ctx.clearRect(0, 0, rect.width, rect.height);

      // Text with smooth fade-out
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.font = "700 1.5rem sans-serif";
      ctx.fillStyle = `rgb(${colorRGB})`;

      let currentX = textStartX;
      const charsToVanish = Math.floor(frameCount / DELAY_PER_CHAR);
      const vanishingCharIndex = text.length - 1 - charsToVanish;

      for (let i = 0; i < text.length; i++) {
        if (i > vanishingCharIndex) {
          continue;
        }

        const char = text[i];
        let alpha = 1;

        if (i === vanishingCharIndex) {
          const vanishProgress = (frameCount % DELAY_PER_CHAR) / DELAY_PER_CHAR;
          alpha = 1 - vanishProgress;
        }

        ctx.globalAlpha = alpha;
        ctx.fillText(char, currentX, textY);
        currentX += ctx.measureText(char).width;
      }
      ctx.globalAlpha = 1; // Reset global alpha

      const charsToShowCount = text.length - charsToVanish;
      let activeParticles = 0;

      particlesRef.current.forEach((p) => {
        if (frameCount < p.delay) return;

        if (p.startFrame === -1) {
          p.startFrame = frameCount;
        }

        p.life = frameCount - p.startFrame;

        if (p.life > p.maxLife) return;

        activeParticles++;

        if (p.x + p.vx > textStartX) {
          p.x += p.vx;
          p.y += p.vy;
          p.vx *= 0.98;
          p.vy *= 0.99;

          if (p.y < textTop || p.y > textBottom) {
            p.life = p.maxLife + 1;
          }
        } else {
          p.life = p.maxLife + 1;
        }

        const lifeRatio = p.life / p.maxLife;
        p.alpha = Math.max(0, 1 - lifeRatio);

        ctx.fillStyle = `rgba(${colorRGB}, ${p.alpha})`;
        ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
      });

      if (charsToShowCount > 0 || activeParticles > 0) {
        animationRef.current = requestAnimationFrame(animate);
        frameCount++;
      } else if (!completed) {
        completed = true;
        onComplete?.();
      }
    };

    const timerId = setTimeout(() => {
      animationRef.current = requestAnimationFrame(animate);
    }, disintegrationDelay);

    return () => {
      clearTimeout(timerId);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [text, onComplete, disintegrationDelay, themeVersion]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none animate-fade-in"
    />
  );
}
