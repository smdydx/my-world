
import { motion } from "framer-motion";
import { useEffect, useRef } from "react";

interface AnimatedBackgroundProps {
  className?: string;
}

export default function AnimatedBackground({ className = "" }: AnimatedBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  // Generate random points for connections
  const connectionPoints = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    delay: Math.random() * 2,
  }));

  // Generate geometric patterns
  const geometricShapes = Array.from({ length: 8 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: 15 + Math.random() * 30,
    rotation: Math.random() * 360,
    delay: Math.random() * 3,
  }));

  // Splitting line paths - more dynamic and futuristic
  const splittingLinePaths = [
    "M0,15 Q20,5 40,15 Q60,25 80,15 Q90,10 100,15",
    "M0,35 Q15,25 30,35 Q50,45 70,35 Q85,25 100,35",
    "M0,55 Q25,45 50,55 Q75,65 100,55",
    "M0,75 Q30,65 60,75 Q80,85 100,75",
    "M20,0 Q30,20 40,40 Q50,60 60,80 Q70,90 80,100",
    "M80,0 Q70,25 60,50 Q50,75 40,100",
  ];

  // Circuit board patterns
  const circuitPaths = [
    "M10,10 L30,10 L30,30 L50,30 L50,50 L70,50",
    "M90,20 L70,20 L70,40 L50,40 L50,60 L30,60",
    "M20,80 L40,80 L40,60 L60,60 L60,40 L80,40",
    "M85,85 L65,85 L65,70 L45,70 L45,55 L25,55",
  ];

  return (
    <div ref={containerRef} className={`absolute inset-0 overflow-hidden ${className}`}>
      {/* Enhanced Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background/98 to-background/95" />
      <div className="absolute inset-0 bg-gradient-radial from-primary/5 via-transparent to-accent/5" />
      
      {/* Dynamic Grid Pattern */}
      <svg className="absolute inset-0 w-full h-full opacity-15">
        <defs>
          <pattern id="dynamicGrid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="hsl(217, 91%, 60%)" strokeWidth="0.3" />
            <circle cx="0" cy="0" r="1" fill="hsl(217, 91%, 60%)" opacity="0.5" />
            <circle cx="60" cy="60" r="1" fill="hsl(262, 83%, 65%)" opacity="0.5" />
          </pattern>
          <pattern id="hexGrid" width="50" height="43.3" patternUnits="userSpaceOnUse">
            <path d="M25,0 L50,14.43 L50,28.87 L25,43.3 L0,28.87 L0,14.43 Z" 
                  fill="none" stroke="hsl(217, 91%, 60%)" strokeWidth="0.2" opacity="0.3" />
          </pattern>
          <linearGradient id="splittingGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="hsl(217, 91%, 60%)" stopOpacity="0" />
            <stop offset="30%" stopColor="hsl(217, 91%, 60%)" stopOpacity="1" />
            <stop offset="70%" stopColor="hsl(262, 83%, 65%)" stopOpacity="1" />
            <stop offset="100%" stopColor="hsl(262, 83%, 65%)" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="circuitGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="hsl(200, 100%, 50%)" stopOpacity="0.8" />
            <stop offset="50%" stopColor="hsl(217, 91%, 60%)" stopOpacity="0.6" />
            <stop offset="100%" stopColor="hsl(262, 83%, 65%)" stopOpacity="0.4" />
          </linearGradient>
          <filter id="enhancedGlow">
            <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
            <feMerge> 
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
          <filter id="lightGlow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
            <feMerge> 
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        <rect width="100%" height="100%" fill="url(#dynamicGrid)" />
        <rect width="100%" height="100%" fill="url(#hexGrid)" opacity="0.3" />
      </svg>

      {/* Splitting Animated Lines */}
      <svg className="absolute inset-0 w-full h-full">
        {splittingLinePaths.map((path, index) => (
          <motion.path
            key={`splitting-line-${index}`}
            d={path}
            fill="none"
            stroke="url(#splittingGradient)"
            strokeWidth="1.5"
            filter="url(#enhancedGlow)"
            pathLength="0"
            animate={{
              pathLength: [0, 1, 0],
              opacity: [0, 1, 0.5, 1, 0],
            }}
            transition={{
              duration: 5 + index * 0.5,
              repeat: Infinity,
              delay: index * 1.2,
              ease: "easeInOut",
            }}
          />
        ))}
      </svg>

      {/* Circuit Board Patterns */}
      <svg className="absolute inset-0 w-full h-full opacity-40">
        {circuitPaths.map((path, index) => (
          <motion.path
            key={`circuit-${index}`}
            d={path}
            fill="none"
            stroke="url(#circuitGradient)"
            strokeWidth="1"
            filter="url(#lightGlow)"
            pathLength="0"
            animate={{
              pathLength: [0, 1],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: 3 + index * 0.8,
              repeat: Infinity,
              delay: index * 0.5,
              ease: "easeInOut",
            }}
          />
        ))}
      </svg>

      {/* Enhanced Connection Points Network */}
      <svg className="absolute inset-0 w-full h-full">
        {/* Dynamic Connection Lines */}
        {connectionPoints.map((point, i) => 
          connectionPoints.slice(i + 1).map((otherPoint, j) => {
            const distance = Math.sqrt(
              Math.pow(point.x - otherPoint.x, 2) + Math.pow(point.y - otherPoint.y, 2)
            );
            if (distance < 35) {
              return (
                <motion.line
                  key={`connection-${i}-${j}`}
                  x1={`${point.x}%`}
                  y1={`${point.y}%`}
                  x2={`${otherPoint.x}%`}
                  y2={`${otherPoint.y}%`}
                  stroke="hsl(217, 91%, 60%)"
                  strokeWidth="0.8"
                  filter="url(#lightGlow)"
                  opacity="0"
                  animate={{
                    opacity: [0, 0.8, 0],
                    strokeWidth: [0.5, 1.2, 0.5],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    delay: point.delay + j * 0.3,
                    ease: "easeInOut",
                  }}
                />
              );
            }
            return null;
          })
        )}

        {/* Pulsing Connection Points */}
        {connectionPoints.map((point) => (
          <motion.circle
            key={`point-${point.id}`}
            cx={`${point.x}%`}
            cy={`${point.y}%`}
            r="2"
            fill="hsl(217, 91%, 60%)"
            filter="url(#enhancedGlow)"
            animate={{
              r: [1.5, 4, 1.5],
              opacity: [0.6, 1, 0.6],
            }}
            transition={{
              duration: 3 + point.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </svg>

      {/* Enhanced Geometric Patterns */}
      <div className="absolute inset-0">
        {geometricShapes.map((shape) => (
          <motion.div
            key={`shape-${shape.id}`}
            className="absolute border border-primary/30"
            style={{
              left: `${shape.x}%`,
              top: `${shape.y}%`,
              width: `${shape.size}px`,
              height: `${shape.size}px`,
              filter: 'drop-shadow(0 0 8px rgba(59, 130, 246, 0.3))',
            }}
            animate={{
              rotate: [shape.rotation, shape.rotation + 360],
              scale: [0.7, 1.3, 0.7],
              opacity: [0.1, 0.4, 0.1],
              borderColor: [
                'rgba(59, 130, 246, 0.3)',
                'rgba(139, 92, 246, 0.3)',
                'rgba(59, 130, 246, 0.3)'
              ],
            }}
            transition={{
              duration: 10 + shape.delay,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ))}
      </div>

      {/* Enhanced Floating Particles */}
      <div className="absolute inset-0">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={`particle-${i}`}
            className="absolute w-1 h-1 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              background: i % 2 === 0 ? 'hsl(217, 91%, 60%)' : 'hsl(262, 83%, 65%)',
              boxShadow: `0 0 6px ${i % 2 === 0 ? 'hsl(217, 91%, 60%)' : 'hsl(262, 83%, 65%)'}`,
            }}
            animate={{
              y: [-30, -120, -30],
              x: [0, Math.random() * 60 - 30, 0],
              opacity: [0, 1, 0],
              scale: [0.5, 1.5, 0.5],
            }}
            transition={{
              duration: 8 + Math.random() * 6,
              repeat: Infinity,
              delay: Math.random() * 4,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Enhanced Radial Gradient Overlays */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-10 left-10 w-40 h-40 bg-primary/15 rounded-full blur-2xl"
          animate={{
            scale: [1, 1.8, 1],
            opacity: [0.2, 0.5, 0.2],
            x: [0, 20, 0],
            y: [0, -10, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-48 h-48 bg-accent/15 rounded-full blur-2xl"
          animate={{
            scale: [1.3, 0.7, 1.3],
            opacity: [0.15, 0.4, 0.15],
            x: [0, -15, 0],
            y: [0, 15, 0],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1.5,
          }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 w-32 h-32 bg-blue-400/10 rounded-full blur-xl transform -translate-x-1/2 -translate-y-1/2"
          animate={{
            scale: [0.8, 1.6, 0.8],
            opacity: [0.1, 0.3, 0.1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "linear",
            delay: 3,
          }}
        />
      </div>

      {/* Multiple Scanning Line Effects */}
      <motion.div
        className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-primary/90 to-transparent"
        animate={{
          y: ["-100%", "100vh"],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "linear",
        }}
      />
      <motion.div
        className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-accent/70 to-transparent"
        animate={{
          y: ["-100%", "100vh"],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "linear",
          delay: 4,
        }}
      />

      {/* Digital Rain Effect */}
      <div className="absolute inset-0 opacity-20">
        {Array.from({ length: 8 }).map((_, i) => (
          <motion.div
            key={`rain-${i}`}
            className="absolute w-px h-16 bg-gradient-to-b from-primary/80 to-transparent"
            style={{
              left: `${10 + i * 12}%`,
            }}
            animate={{
              y: [-64, window.innerHeight + 64],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 3,
              ease: "linear",
            }}
          />
        ))}
      </div>
    </div>
  );
}
