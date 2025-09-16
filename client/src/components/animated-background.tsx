import { motion } from "framer-motion";
import { useEffect, useRef } from "react";

interface AnimatedBackgroundProps {
  className?: string;
}

export default function AnimatedBackground({ className = "" }: AnimatedBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  // Generate random points for connections
  const connectionPoints = Array.from({ length: 8 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    delay: Math.random() * 2,
  }));

  // Generate geometric patterns
  const geometricShapes = Array.from({ length: 6 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: 20 + Math.random() * 40,
    rotation: Math.random() * 360,
    delay: Math.random() * 3,
  }));

  // Splitting line paths
  const linePaths = [
    "M0,20 Q25,10 50,20 T100,15",
    "M0,40 Q30,35 60,40 T100,35",
    "M0,60 Q40,50 80,60 T100,55",
    "M0,80 Q20,70 50,80 T100,75",
  ];

  return (
    <div ref={containerRef} className={`absolute inset-0 overflow-hidden ${className}`}>
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background/95 to-background/90" />
      
      {/* Animated Grid Pattern */}
      <svg className="absolute inset-0 w-full h-full opacity-10">
        <defs>
          <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
            <path d="M 50 0 L 0 0 0 50" fill="none" stroke="hsl(217, 91%, 60%)" strokeWidth="0.5" />
          </pattern>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="hsl(217, 91%, 60%)" stopOpacity="0" />
            <stop offset="50%" stopColor="hsl(217, 91%, 60%)" stopOpacity="0.8" />
            <stop offset="100%" stopColor="hsl(262, 83%, 65%)" stopOpacity="0" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge> 
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      {/* Splitting Animated Lines */}
      <svg className="absolute inset-0 w-full h-full">
        {linePaths.map((path, index) => (
          <motion.path
            key={`line-${index}`}
            d={path}
            fill="none"
            stroke="url(#lineGradient)"
            strokeWidth="1"
            filter="url(#glow)"
            pathLength="0"
            animate={{
              pathLength: [0, 1, 0],
              opacity: [0, 1, 0.3, 1, 0],
            }}
            transition={{
              duration: 4 + index,
              repeat: Infinity,
              delay: index * 0.8,
              ease: "easeInOut",
            }}
          />
        ))}
      </svg>

      {/* Connection Points Network */}
      <svg className="absolute inset-0 w-full h-full">
        {/* Connection Lines */}
        {connectionPoints.map((point, i) => 
          connectionPoints.slice(i + 1).map((otherPoint, j) => {
            const distance = Math.sqrt(
              Math.pow(point.x - otherPoint.x, 2) + Math.pow(point.y - otherPoint.y, 2)
            );
            if (distance < 30) {
              return (
                <motion.line
                  key={`connection-${i}-${j}`}
                  x1={`${point.x}%`}
                  y1={`${point.y}%`}
                  x2={`${otherPoint.x}%`}
                  y2={`${otherPoint.y}%`}
                  stroke="hsl(217, 91%, 60%)"
                  strokeWidth="0.5"
                  opacity="0"
                  animate={{
                    opacity: [0, 0.6, 0],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: point.delay + j * 0.2,
                  }}
                />
              );
            }
            return null;
          })
        )}

        {/* Glowing Connection Points */}
        {connectionPoints.map((point) => (
          <motion.circle
            key={`point-${point.id}`}
            cx={`${point.x}%`}
            cy={`${point.y}%`}
            r="2"
            fill="hsl(217, 91%, 60%)"
            filter="url(#glow)"
            animate={{
              r: [1, 3, 1],
              opacity: [0.4, 1, 0.4],
            }}
            transition={{
              duration: 2 + point.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </svg>

      {/* Geometric Patterns */}
      <div className="absolute inset-0">
        {geometricShapes.map((shape) => (
          <motion.div
            key={`shape-${shape.id}`}
            className="absolute border border-primary/20"
            style={{
              left: `${shape.x}%`,
              top: `${shape.y}%`,
              width: `${shape.size}px`,
              height: `${shape.size}px`,
            }}
            animate={{
              rotate: [shape.rotation, shape.rotation + 360],
              scale: [0.8, 1.2, 0.8],
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: 8 + shape.delay,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ))}
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0">
        {Array.from({ length: 12 }).map((_, i) => (
          <motion.div
            key={`particle-${i}`}
            className="absolute w-1 h-1 bg-accent/60 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [-20, -100, -20],
              x: [0, Math.random() * 50 - 25, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 6 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 3,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Radial Gradient Overlays */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-10 left-10 w-32 h-32 bg-primary/10 rounded-full blur-xl"
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-40 h-40 bg-accent/10 rounded-full blur-xl"
          animate={{
            scale: [1.2, 0.8, 1.2],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
        />
      </div>

      {/* Scanning Line Effect */}
      <motion.div
        className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-primary/80 to-transparent"
        animate={{
          y: ["-100%", "100vh"],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "linear",
        }}
      />
    </div>
  );
}