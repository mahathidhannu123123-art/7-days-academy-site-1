"use client";

import { useState, type ButtonHTMLAttributes, type MouseEvent } from "react";

type RippleButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  rippleColor?: string;
  duration?: number;
};

export function RippleButton({
  children,
  className = "",
  rippleColor = "rgba(255,255,255,0.32)",
  duration = 600,
  onClick,
  disabled,
  ...props
}: RippleButtonProps) {
  const [ripples, setRipples] = useState<Array<{ id: number; x: number; y: number; size: number }>>([]);

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (disabled) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const ripple = { id: Date.now(), x: event.clientX - rect.left - size / 2, y: event.clientY - rect.top - size / 2, size };
    setRipples((current) => [...current, ripple]);
    window.setTimeout(() => setRipples((current) => current.filter((item) => item.id !== ripple.id)), duration);
    onClick?.(event);
  };

  return (
    <button
      {...props}
      disabled={disabled}
      onClick={handleClick}
      className={`relative isolate inline-flex items-center justify-center overflow-hidden rounded-full transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-accent/25 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
    >
      <span className="relative z-10">{children}</span>
      {ripples.map((ripple) => (
        <span key={ripple.id} aria-hidden="true" className="pointer-events-none absolute rounded-full animate-ripple" style={{ left: ripple.x, top: ripple.y, width: ripple.size, height: ripple.size, backgroundColor: rippleColor, animationDuration: `${duration}ms` }} />
      ))}
    </button>
  );
}
