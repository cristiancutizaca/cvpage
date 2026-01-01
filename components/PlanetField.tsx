"use client";

import { SeededRandom } from "@/lib/utils";
import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";

interface Planet {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  orbitType: number;
  duration: number;
  isSaturn: boolean;
  floatDelay: number;
}

const SEED = 42;
const PLANET_COUNT = 12;
const SATURN_PROBABILITY = 0.4;

const colors = [
  "var(--primary)",
  "var(--secondary)",
  "var(--accent)",
  "var(--surface-2)",
];

const orbitAnimations = ["orbit-1", "orbit-2", "orbit-3", "orbit-4"];

function generatePlanets(): Planet[] {
  const rng = new SeededRandom(SEED);
  const planets: Planet[] = [];
  
  const gridCols = 6;
  const gridRows = 4;
  
  for (let i = 0; i < PLANET_COUNT; i++) {
    const gridX = i % gridCols;
    const gridY = Math.floor(i / gridCols);
    
    const baseX = (gridX / gridCols) * 100;
    const baseY = (gridY / gridRows) * 100;
    
    const x = baseX + rng.range(-8, 8);
    const y = baseY + rng.range(-8, 8);
    
    const size = rng.range(12, 140);
    const colorIndex = Math.floor(rng.range(0, colors.length));
    const orbitType = Math.floor(rng.range(0, orbitAnimations.length));
    const duration = rng.range(20, 50);
    const isSaturn = rng.next() < SATURN_PROBABILITY;
    const floatDelay = rng.range(0, 5);
    
    planets.push({
      id: i,
      x,
      y,
      size,
      color: colors[colorIndex],
      orbitType,
      duration,
      isSaturn,
      floatDelay,
    });
  }
  
  return planets;
}

export default function PlanetField() {
  const [planets, setPlanets] = useState<Planet[]>([]);
  const { scrollY } = useScroll();
  
  useEffect(() => {
    setPlanets(generatePlanets());
  }, []);
  
  const y = useTransform(scrollY, [0, 1000], [0, -100]);
  
  return (
    <motion.div
      style={{ y }}
      className="fixed inset-0 overflow-hidden pointer-events-none z-0"
      aria-hidden="true"
    >
      {planets.map((planet) => (
        <div
          key={planet.id}
          className="absolute"
          style={{
            left: `${planet.x}%`,
            top: `${planet.y}%`,
            width: `${planet.size}px`,
            height: `${planet.size}px`,
            animation: `${orbitAnimations[planet.orbitType]} ${planet.duration}s ease-in-out infinite, float ${planet.duration * 0.6}s ease-in-out infinite ${planet.floatDelay}s`,
          }}
        >
          <div
            className="w-full h-full rounded-full relative"
            style={{
              background: `radial-gradient(circle at 30% 30%, ${planet.color}, ${planet.color}dd)`,
              boxShadow: `0 0 ${planet.size * 0.3}px ${planet.color}88, inset -${planet.size * 0.1}px -${planet.size * 0.1}px ${planet.size * 0.2}px rgba(0,0,0,0.3)`,
            }}
          >
            {planet.isSaturn && (
              <div
                className="absolute inset-0 flex items-center justify-center"
                style={{
                  animation: "ring-pulse 4s ease-in-out infinite",
                }}
              >
                <div
                  className="rounded-full border-2"
                  style={{
                    width: `${planet.size * 1.6}px`,
                    height: `${planet.size * 0.3}px`,
                    borderColor: `${planet.color}cc`,
                    boxShadow: `0 0 ${planet.size * 0.2}px ${planet.color}66`,
                  }}
                />
              </div>
            )}
          </div>
        </div>
      ))}
    </motion.div>
  );
}

