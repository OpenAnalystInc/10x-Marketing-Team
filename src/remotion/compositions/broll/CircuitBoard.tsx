import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from 'remotion';
import type { CircuitBoardProps } from '../../schemas';

interface CircuitPath {
  points: { x: number; y: number }[];
  delay: number;
}

export const CircuitBoard: React.FC<CircuitBoardProps> = ({
  primaryColor,
  accentColor,
  backgroundColor,
  pathCount,
  nodeSize,
  animationSpeed,
  glowEnabled,
  pulseNodes,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Generate circuit paths
  const paths: CircuitPath[] = React.useMemo(() => {
    const result: CircuitPath[] = [];
    const gridSize = 60;

    for (let i = 0; i < pathCount; i++) {
      const points: { x: number; y: number }[] = [];
      let x = (i * 137) % width;
      let y = (i * 89) % height;

      // Create path with right angles
      const segments = 5 + (i % 4);
      for (let j = 0; j < segments; j++) {
        points.push({ x, y });

        // Move in grid-aligned directions
        const direction = (i + j) % 4;
        const distance = gridSize * (2 + (j % 3));

        switch (direction) {
          case 0: x = Math.min(width - 20, x + distance); break;
          case 1: y = Math.min(height - 20, y + distance); break;
          case 2: x = Math.max(20, x - distance); break;
          case 3: y = Math.max(20, y - distance); break;
        }
      }
      points.push({ x, y });

      result.push({
        points,
        delay: i * 10,
      });
    }
    return result;
  }, [pathCount, width, height]);

  // Generate path string for SVG
  const generatePathD = (points: { x: number; y: number }[]) => {
    if (points.length < 2) return '';
    let d = `M ${points[0].x} ${points[0].y}`;
    for (let i = 1; i < points.length; i++) {
      d += ` L ${points[i].x} ${points[i].y}`;
    }
    return d;
  };

  // Calculate path length for animation
  const getPathLength = (points: { x: number; y: number }[]) => {
    let length = 0;
    for (let i = 1; i < points.length; i++) {
      const dx = points[i].x - points[i - 1].x;
      const dy = points[i].y - points[i - 1].y;
      length += Math.sqrt(dx * dx + dy * dy);
    }
    return length;
  };

  return (
    <AbsoluteFill
      style={{
        backgroundColor,
        overflow: 'hidden',
      }}
    >
      {/* Grid pattern background */}
      <svg width={width} height={height} style={{ position: 'absolute', opacity: 0.1 }}>
        <defs>
          <pattern id="circuit-grid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path
              d="M 60 0 L 0 0 0 60"
              fill="none"
              stroke={primaryColor}
              strokeWidth="0.5"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#circuit-grid)" />
      </svg>

      {/* Circuit paths */}
      <svg width={width} height={height} style={{ position: 'absolute' }}>
        <defs>
          {/* Glow filter */}
          {glowEnabled && (
            <filter id="circuit-glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          )}

          {/* Animated gradient for data flow */}
          <linearGradient id="flow-gradient">
            <stop offset="0%" stopColor={primaryColor} stopOpacity="0" />
            <stop offset="50%" stopColor={accentColor} stopOpacity="1" />
            <stop offset="100%" stopColor={primaryColor} stopOpacity="0" />
          </linearGradient>
        </defs>

        {paths.map((path, i) => {
          const pathLength = getPathLength(path.points);
          const drawProgress = interpolate(
            frame - path.delay,
            [0, 60 / animationSpeed],
            [0, 1],
            { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
          );

          // Data flow animation along the path
          const flowOffset = ((frame * animationSpeed * 3 + path.delay) % 100) / 100;

          return (
            <g key={i}>
              {/* Base path */}
              <path
                d={generatePathD(path.points)}
                fill="none"
                stroke={primaryColor}
                strokeWidth={2}
                strokeDasharray={pathLength}
                strokeDashoffset={pathLength * (1 - drawProgress)}
                opacity={0.4}
              />

              {/* Animated data flow */}
              <path
                d={generatePathD(path.points)}
                fill="none"
                stroke={accentColor}
                strokeWidth={3}
                strokeDasharray={`${pathLength * 0.1} ${pathLength * 0.9}`}
                strokeDashoffset={-pathLength * flowOffset}
                opacity={drawProgress}
                filter={glowEnabled ? 'url(#circuit-glow)' : undefined}
              />

              {/* Nodes at each point */}
              {path.points.map((point, j) => {
                const nodeEntrance = spring({
                  frame: frame - path.delay - j * 5,
                  fps,
                  from: 0,
                  to: 1,
                  durationInFrames: 15,
                });

                const nodePulse = pulseNodes
                  ? interpolate((frame + j * 20) % 60, [0, 30, 60], [1, 1.3, 1])
                  : 1;

                const isEndpoint = j === 0 || j === path.points.length - 1;

                return (
                  <g key={j}>
                    {/* Node glow */}
                    {glowEnabled && (
                      <circle
                        cx={point.x}
                        cy={point.y}
                        r={nodeSize * nodePulse * 2}
                        fill={isEndpoint ? accentColor : primaryColor}
                        opacity={0.2 * nodeEntrance}
                        filter="url(#circuit-glow)"
                      />
                    )}
                    {/* Main node */}
                    <circle
                      cx={point.x}
                      cy={point.y}
                      r={nodeSize * nodeEntrance * nodePulse * (isEndpoint ? 1.5 : 1)}
                      fill={isEndpoint ? accentColor : primaryColor}
                      opacity={nodeEntrance}
                    />
                    {/* Inner highlight */}
                    <circle
                      cx={point.x}
                      cy={point.y}
                      r={nodeSize * nodeEntrance * 0.4}
                      fill="white"
                      opacity={0.6 * nodeEntrance}
                    />
                  </g>
                );
              })}
            </g>
          );
        })}
      </svg>

      {/* Floating chips */}
      {[...Array(5)].map((_, i) => {
        const chipX = width * (0.15 + (i * 0.2));
        const chipY = height * (0.2 + (i % 2) * 0.6) + Math.sin(frame * 0.02 + i) * 10;
        const chipRotation = Math.sin(frame * 0.01 + i) * 5;

        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: chipX,
              top: chipY,
              width: 40,
              height: 30,
              border: `2px solid ${primaryColor}`,
              borderRadius: 4,
              transform: `translate(-50%, -50%) rotate(${chipRotation}deg)`,
              opacity: 0.4,
            }}
          >
            {/* Chip pins */}
            {[...Array(4)].map((_, pin) => (
              <div
                key={pin}
                style={{
                  position: 'absolute',
                  left: 6 + pin * 8,
                  top: -6,
                  width: 2,
                  height: 6,
                  background: primaryColor,
                }}
              />
            ))}
          </div>
        );
      })}

      {/* Corner decorations */}
      {['top-left', 'top-right', 'bottom-left', 'bottom-right'].map((corner) => (
        <div
          key={corner}
          style={{
            position: 'absolute',
            top: corner.includes('top') ? 30 : undefined,
            bottom: corner.includes('bottom') ? 30 : undefined,
            left: corner.includes('left') ? 30 : undefined,
            right: corner.includes('right') ? 30 : undefined,
            width: 60,
            height: 60,
            borderTop: corner.includes('top') ? `2px solid ${primaryColor}44` : 'none',
            borderBottom: corner.includes('bottom') ? `2px solid ${primaryColor}44` : 'none',
            borderLeft: corner.includes('left') ? `2px solid ${primaryColor}44` : 'none',
            borderRight: corner.includes('right') ? `2px solid ${primaryColor}44` : 'none',
          }}
        />
      ))}
    </AbsoluteFill>
  );
};
