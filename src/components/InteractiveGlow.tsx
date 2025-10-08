import { cloneElement, useRef } from "react";

type InteractiveGlowProps = {
  children: React.ReactElement<{ className?: string; style?: React.CSSProperties }>;
  intensity?: number; // 0..1 multiplier
};

// Wrap any element to enable cursor-proximity glow using CSS variables
const InteractiveGlow = ({ children, intensity = 1 }: InteractiveGlowProps) => {
  const frameRef = useRef<number | null>(null);
  const elRef = useRef<HTMLElement | null>(null);

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    const target = e.currentTarget as HTMLElement;
    elRef.current = target;
    if (frameRef.current) cancelAnimationFrame(frameRef.current);
    frameRef.current = requestAnimationFrame(() => {
      const rect = target.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      // Distance from center (0..1)
      const dx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const dy = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
      const dist = Math.min(1, Math.sqrt(dx * dx + dy * dy));
      const closeness = 1 - dist; // 0 at edges, 1 near center
      target.style.setProperty("--glowX", `${x}%`);
      target.style.setProperty("--glowY", `${y}%`);
      target.style.setProperty("--glowOpacity", `${Math.max(0.05, closeness * 0.6 * intensity)}`);
    });
  };

  const handleLeave = (e: React.MouseEvent<HTMLElement>) => {
    const target = e.currentTarget as HTMLElement;
    target.style.setProperty("--glowOpacity", `0`);
  };

  return cloneElement(children, {
    className: `${children.props.className ?? ""} proximity-glow`,
    onMouseMove: handleMove,
    onMouseLeave: handleLeave,
  });
};

export default InteractiveGlow;


