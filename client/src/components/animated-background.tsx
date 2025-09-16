import { motion } from "framer-motion";
import { useEffect, useRef } from "react";

interface AnimatedBackgroundProps {
  className?: string;
}

export default function AnimatedBackground({ className = "" }: AnimatedBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  // Reduced number of points for better performance
  const connectionPoints = Array.from({ length: 6 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    delay: Math.random() * 2,
  }));

  // Reduced geometric shapes
  const geometricShapes = Array.from({ length: 4 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: 15 + Math.random() * 20,
    rotation: Math.random() * 360,
    delay: Math.random() * 3,
  }));

  // Reduced splitting line paths
  const splittingLinePaths = [
    "M0,15 Q20,5 40,15 Q60,25 80,15 Q90,10 100,15",
    "M0,55 Q25,45 50,55 Q75,65 100,55",
    "M20,0 Q30,20 40,40 Q50,60 60,80 Q70,90 80,100",
  ];

  // Reduced circuit paths
  const circuitPaths = [
    "M10,10 L30,10 L30,30 L50,30 L50,50 L70,50",
    "M90,20 L70,20 L70,40 L50,40 L50,60 L30,60",
  ];

  return (
    <div ref={containerRef} className={`absolute inset-0 overflow-hidden ${className}`}>
      {/* Simplified Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-800" />
      <div className="absolute inset-0 bg-gradient-radial from-primary/15 via-transparent to-accent/15" />

      {/* Optimized Grid Pattern */}
      <svg className="absolute inset-0 w-full h-full opacity-50">
        <defs>
          <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="hsl(217, 91%, 60%)" strokeWidth="0.2" />
          </pattern>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="hsl(217, 91%, 60%)" stopOpacity="0" />
            <stop offset="50%" stopColor="hsl(217, 91%, 60%)" stopOpacity="0.8" />
            <stop offset="100%" stopColor="hsl(262, 83%, 65%)" stopOpacity="0" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
            <feMerge> 
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      {/* Optimized Splitting Lines */}
      <svg className="absolute inset-0 w-full h-full opacity-80">
        {splittingLinePaths.map((path, index) => (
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
              opacity: [0, 0.8, 0],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              delay: index * 2,
              ease: "easeInOut",
            }}
          />
        ))}
      </svg>

      {/* Simplified Connection Network */}
      <svg className="absolute inset-0 w-full h-full opacity-70">
        {connectionPoints.map((point, i) => 
          connectionPoints.slice(i + 1).map((otherPoint, j) => {
            const distance = Math.sqrt(
              Math.pow(point.x - otherPoint.x, 2) + Math.pow(point.y - otherPoint.y, 2)
            );
            if (distance < 40) {
              return (
                <motion.line
                  key={`conn-${i}-${j}`}
                  x1={`${point.x}%`}
                  y1={`${point.y}%`}
                  x2={`${otherPoint.x}%`}
                  y2={`${otherPoint.y}%`}
                  stroke="hsl(217, 91%, 60%)"
                  strokeWidth="0.8"
                  opacity="0"
                  animate={{
                    opacity: [0, 0.6, 0],
                  }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    delay: point.delay + j,
                    ease: "easeInOut",
                  }}
                />
              );
            }
            return null;
          })
        )}

        {/* Connection Points */}
        {connectionPoints.map((point) => (
          <motion.circle
            key={`point-${point.id}`}
            cx={`${point.x}%`}
            cy={`${point.y}%`}
            r="1.5"
            fill="hsl(217, 91%, 60%)"
            animate={{
              r: [1, 2.5, 1],
              opacity: [0.4, 0.8, 0.4],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              delay: point.delay,
              ease: "easeInOut",
            }}
          />
        ))}
      </svg>

      {/* Floating Organic Shapes */}
      <div className="absolute inset-0 opacity-60">
        {geometricShapes.map((shape) => (
          <motion.div
            key={`shape-${shape.id}`}
            className="absolute rounded-full bg-gradient-to-br from-primary/10 to-accent/10 blur-sm"
            style={{
              left: `${shape.x}%`,
              top: `${shape.y}%`,
              width: `${shape.size}px`,
              height: `${shape.size}px`,
            }}
            animate={{
              x: [0, 30, -20, 15, 0],
              y: [0, -25, 20, -10, 0],
              scale: [0.6, 1.4, 0.8, 1.2, 0.6],
              opacity: [0.2, 0.6, 0.3, 0.8, 0.2],
            }}
            transition={{
              duration: 12 + shape.delay * 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: shape.delay,
            }}
          />
        ))}
        
        {/* Additional Floating Particles */}
        {Array.from({ length: 8 }).map((_, i) => (
          <motion.div
            key={`floating-${i}`}
            className="absolute rounded-full bg-primary/20"
            style={{
              left: `${10 + (i * 12)}%`,
              top: `${20 + Math.random() * 60}%`,
              width: `${4 + Math.random() * 8}px`,
              height: `${4 + Math.random() * 8}px`,
            }}
            animate={{
              x: [0, 40, -30, 20, 0],
              y: [0, -40, 30, -20, 0],
              scale: [0.5, 1.5, 0.7, 1.3, 0.5],
              opacity: [0.1, 0.7, 0.2, 0.9, 0.1],
            }}
            transition={{
              duration: 8 + i,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.5,
            }}
          />
        ))}
      </div>

      {/* Enhanced Floating Particles */}
      <div className="absolute inset-0 opacity-70">
        {Array.from({ length: 12 }).map((_, i) => (
          <motion.div
            key={`particle-${i}`}
            className="absolute rounded-full bg-gradient-to-r from-primary to-accent"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${2 + Math.random() * 4}px`,
              height: `${2 + Math.random() * 4}px`,
            }}
            animate={{
              x: [0, 60, -40, 30, 0],
              y: [0, -60, 40, -30, 0],
              scale: [0.3, 1.2, 0.6, 1.5, 0.3],
              opacity: [0.1, 0.9, 0.3, 0.8, 0.1],
            }}
            transition={{
              duration: 15 + Math.random() * 10,
              repeat: Infinity,
              delay: Math.random() * 8,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Simplified Gradient Overlays */}
      <div className="absolute inset-0 pointer-events-none opacity-50">
        <motion.div
          className="absolute top-10 left-10 w-32 h-32 bg-primary/10 rounded-full blur-xl"
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-40 h-40 bg-accent/10 rounded-full blur-xl"
          animate={{
            scale: [1.2, 0.8, 1.2],
            opacity: [0.1, 0.25, 0.1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
        />
      </div>

      {/* Single Scanning Line */}
      <motion.div
        className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent opacity-60"
        animate={{
          y: ["-100%", "100vh"],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "linear",
        }}
      />
    </div>
  );
}