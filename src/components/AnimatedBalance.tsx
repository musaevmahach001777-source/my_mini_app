"use client";

import { useEffect, useRef, useState } from "react";

interface AnimatedBalanceProps {
  value: number;
  currency?: string;
  className?: string;
}

export function AnimatedBalance({ value, currency = "₽", className = "" }: AnimatedBalanceProps) {
  const [displayValue, setDisplayValue] = useState(value);
  const [isAnimating, setIsAnimating] = useState(false);
  const prevValueRef = useRef(value);

  useEffect(() => {
    const startValue = prevValueRef.current;
    prevValueRef.current = value;
    const duration = 800;
    const steps = 30;
    const increment = (value - startValue) / steps;
    let currentStep = 0;

    setIsAnimating(true);
    const timer = setInterval(() => {
      currentStep++;
      setDisplayValue((prev) => {
        const next = prev + increment;
        return currentStep >= steps ? value : Math.round(next * 100) / 100;
      });
      if (currentStep >= steps) {
        clearInterval(timer);
        setIsAnimating(false);
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [value]);

  const formattedValue = displayValue.toLocaleString("ru-RU", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{
        textShadow: "0 0 20px rgba(45, 212, 191, 0.5), 0 0 40px rgba(45, 212, 191, 0.2)",
      }}
    >
      <span
        className={`tabular-nums font-mono transition-opacity ${
          isAnimating ? "opacity-100" : "opacity-100"
        }`}
      >
        {formattedValue} {currency}
      </span>
      {isAnimating && (
        <span
          className="absolute inset-0 animate-pulse opacity-30"
          style={{
            background: "linear-gradient(90deg, transparent, rgba(45, 212, 191, 0.2), transparent)",
            animation: "shimmer 1.5s ease-in-out infinite",
          }}
        />
      )}
    </div>
  );
}
