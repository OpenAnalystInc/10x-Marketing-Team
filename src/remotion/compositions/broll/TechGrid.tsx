import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from 'remotion';
import type { TechGridProps } from '../../schemas';

export const TechGrid: React.FC<TechGridProps> = ({
  primaryColor,
  accentColor,
  backgroundColor,
  gridSize,
  perspectiveAngle,
  scanlineEnabled,
  scanlineSpeed,
  nodeHighlights,
  pulseWave,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  const cols = Math.ceil(width / gridSize) + 2;
  const rows = Math.ceil(height / gridSize) + 2;

  // Scanline position
  const scanlineY = scanlineEnabled
    ? interpolate((frame * scanlineSpeed) % (height + 100), [0, height + 100], [-50, height + 50])
    : -1000;

  // Pulse wave from center
  const pulseRadius = pulseWave
    ? interpolate((frame * 2) % 300, [0, 300], [0, Math.max(width, height)])
    : 0;

  // Generate random highlight nodes
  const highlightNodes = React.useMemo(() => {
    const nodes: { row: number; col: number; delay: number }[] = [];
    for (let i = 0; i < nodeHighlights; i++) {
      nodes.push({
        row: Math.floor((i * 7 + 3) % rows),
        col: Math.floor((i * 11 + 5) % cols),
        delay: i * 15,
      });
    }
    return nodes;
  }, [nodeHighlights, rows, cols]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor,
        overflow: 'hidden',
        perspective: '1000px',
      }}
    >
      {/* 3D Grid container */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transformStyle: 'preserve-3d',
          transform: `rotateX(${perspectiveAngle}deg)`,
          transformOrigin: 'center center',
        }}
      >
        {/* Grid SVG */}
        <svg
          width={width * 1.5}
          height={height * 2}
          style={{
            position: 'absolute',
            left: -width * 0.25,
            top: -height * 0.3,
          }}
        >
          <defs>
            {/* Grid line gradient */}
            <linearGradient id="grid-line-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={primaryColor} stopOpacity={0} />
              <stop offset="50%" stopColor={primaryColor} stopOpacity={0.5} />
              <stop offset="100%" stopColor={primaryColor} stopOpacity={0} />
            </linearGradient>

            {/* Node glow */}
            <filter id="node-glow">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            {/* Scanline gradient */}
            <linearGradient id="scanline-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={accentColor} stopOpacity={0} />
              <stop offset="50%" stopColor={accentColor} stopOpacity={0.8} />
              <stop offset="100%" stopColor={accentColor} stopOpacity={0} />
            </linearGradient>
          </defs>

          {/* Horizontal grid lines */}
          {[...Array(rows)].map((_, i) => {
            const y = i * gridSize;
            const distFromScanline = Math.abs(y - scanlineY);
            const scanlineGlow = scanlineEnabled
              ? interpolate(distFromScanline, [0, 100], [1, 0], { extrapolateRight: 'clamp' })
              : 0;

            const lineOpacity = 0.2 + scanlineGlow * 0.6;

            return (
              <line
                key={`h-${i}`}
                x1={0}
                y1={y}
                x2={width * 1.5}
                y2={y}
                stroke={primaryColor}
                strokeWidth={1 + scanlineGlow}
                opacity={lineOpacity}
              />
            );
          })}

          {/* Vertical grid lines */}
          {[...Array(cols)].map((_, i) => {
            const x = i * gridSize;
            return (
              <line
                key={`v-${i}`}
                x1={x}
                y1={0}
                x2={x}
                y2={height * 2}
                stroke={primaryColor}
                strokeWidth={1}
                opacity={0.2}
              />
            );
          })}

          {/* Grid intersection nodes */}
          {[...Array(rows)].map((_, row) =>
            [...Array(cols)].map((_, col) => {
              const x = col * gridSize;
              const y = row * gridSize;

              // Check if this is a highlight node
              const isHighlight = highlightNodes.some(
                (n) => n.row === row && n.col === col
              );
              const highlightNode = highlightNodes.find(
                (n) => n.row === row && n.col === col
              );

              // Distance from center for pulse wave
              const centerX = (cols * gridSize) / 2;
              const centerY = (rows * gridSize) / 2;
              const distFromCenter = Math.sqrt(
                Math.pow(x - centerX, 2) + Math.pow(y - centerY, 2)
              );

              // Pulse wave effect
              const pulseActive = pulseWave && Math.abs(distFromCenter - pulseRadius) < 50;
              const pulseIntensity = pulseActive
                ? interpolate(Math.abs(distFromCenter - pulseRadius), [0, 50], [1, 0])
                : 0;

              // Scanline proximity
              const scanlineProximity = scanlineEnabled
                ? interpolate(Math.abs(y - scanlineY), [0, 50], [1, 0], {
                    extrapolateRight: 'clamp',
                  })
                : 0;

              // Highlight animation
              const highlightAnim = isHighlight && highlightNode
                ? spring({
                    frame: frame - highlightNode.delay,
                    fps,
                    from: 0,
                    to: 1,
                    durationInFrames: 20,
                  })
                : 0;

              const nodeSize =
                2 +
                scanlineProximity * 4 +
                pulseIntensity * 6 +
                (isHighlight ? highlightAnim * 8 : 0);

              const nodeOpacity =
                0.3 +
                scanlineProximity * 0.7 +
                pulseIntensity * 0.7 +
                (isHighlight ? highlightAnim * 0.7 : 0);

              if (nodeSize < 2.5 && !isHighlight) return null;

              return (
                <g key={`node-${row}-${col}`}>
                  {/* Glow for active nodes */}
                  {(scanlineProximity > 0.3 || pulseIntensity > 0.3 || isHighlight) && (
                    <circle
                      cx={x}
                      cy={y}
                      r={nodeSize * 3}
                      fill={isHighlight ? accentColor : primaryColor}
                      opacity={nodeOpacity * 0.3}
                      filter="url(#node-glow)"
                    />
                  )}
                  {/* Main node */}
                  <circle
                    cx={x}
                    cy={y}
                    r={nodeSize}
                    fill={isHighlight ? accentColor : primaryColor}
                    opacity={nodeOpacity}
                  />
                </g>
              );
            })
          )}

          {/* Scanline */}
          {scanlineEnabled && (
            <rect
              x={0}
              y={scanlineY - 25}
              width={width * 1.5}
              height={50}
              fill="url(#scanline-gradient)"
            />
          )}

          {/* Pulse wave ring */}
          {pulseWave && pulseRadius > 0 && (
            <circle
              cx={(cols * gridSize) / 2}
              cy={(rows * gridSize) / 2}
              r={pulseRadius}
              fill="none"
              stroke={accentColor}
              strokeWidth={3}
              opacity={interpolate(pulseRadius, [0, Math.max(width, height)], [0.8, 0])}
            />
          )}
        </svg>
      </div>

      {/* Vignette overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(ellipse at center, transparent 30%, ${backgroundColor} 100%)`,
          pointerEvents: 'none',
        }}
      />

      {/* Data stream effect on sides */}
      {[...Array(10)].map((_, i) => {
        const streamY = interpolate(
          (frame * 2 + i * 40) % (height + 100),
          [0, height + 100],
          [-50, height + 50]
        );
        const isLeft = i % 2 === 0;

        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: isLeft ? 20 + (i % 3) * 15 : undefined,
              right: isLeft ? undefined : 20 + (i % 3) * 15,
              top: streamY,
              fontSize: 10,
              fontFamily: 'monospace',
              color: primaryColor,
              opacity: 0.4,
              whiteSpace: 'nowrap',
            }}
          >
            {i % 2 === 0 ? '█░░█' : '░██░'}
          </div>
        );
      })}

      {/* Corner brackets */}
      {['top-left', 'top-right', 'bottom-left', 'bottom-right'].map((corner) => {
        const isTop = corner.includes('top');
        const isLeft = corner.includes('left');

        return (
          <div
            key={corner}
            style={{
              position: 'absolute',
              top: isTop ? 40 : undefined,
              bottom: isTop ? undefined : 40,
              left: isLeft ? 40 : undefined,
              right: isLeft ? undefined : 40,
              width: 40,
              height: 40,
              borderTop: isTop ? `2px solid ${primaryColor}` : 'none',
              borderBottom: isTop ? 'none' : `2px solid ${primaryColor}`,
              borderLeft: isLeft ? `2px solid ${primaryColor}` : 'none',
              borderRight: isLeft ? 'none' : `2px solid ${primaryColor}`,
              opacity: 0.5,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};
