import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from 'remotion';
import type { DataFlowNetworkProps } from '../../schemas';

interface Node {
  x: number;
  y: number;
  size: number;
  delay: number;
}

interface Connection {
  from: number;
  to: number;
  delay: number;
}

export const DataFlowNetwork: React.FC<DataFlowNetworkProps> = ({
  primaryColor,
  secondaryColor,
  backgroundColor,
  nodeCount,
  connectionDensity,
  flowSpeed,
  glowIntensity,
  pulseEnabled,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Generate deterministic nodes based on count
  const nodes: Node[] = React.useMemo(() => {
    const result: Node[] = [];
    const centerX = width / 2;
    const centerY = height / 2;
    const maxRadius = Math.min(width, height) * 0.4;

    for (let i = 0; i < nodeCount; i++) {
      const angle = (i / nodeCount) * Math.PI * 2;
      const radius = maxRadius * (0.3 + (i % 3) * 0.25);
      result.push({
        x: centerX + Math.cos(angle) * radius,
        y: centerY + Math.sin(angle) * radius,
        size: 8 + (i % 4) * 6,
        delay: i * 3,
      });
    }
    // Add center node
    result.push({
      x: centerX,
      y: centerY,
      size: 24,
      delay: 0,
    });
    return result;
  }, [nodeCount, width, height]);

  // Generate connections based on density
  const connections: Connection[] = React.useMemo(() => {
    const result: Connection[] = [];
    const connectCount = Math.floor(nodeCount * connectionDensity);

    for (let i = 0; i < connectCount; i++) {
      result.push({
        from: i % nodes.length,
        to: (i + 1 + Math.floor(i / 2)) % nodes.length,
        delay: i * 5,
      });
    }
    // Connect all to center
    for (let i = 0; i < nodeCount; i++) {
      result.push({
        from: i,
        to: nodes.length - 1,
        delay: i * 2,
      });
    }
    return result;
  }, [nodes, nodeCount, connectionDensity]);

  // Pulse animation
  const pulse = pulseEnabled
    ? interpolate(frame % 60, [0, 30, 60], [1, 1.1, 1])
    : 1;

  return (
    <AbsoluteFill
      style={{
        backgroundColor,
        overflow: 'hidden',
      }}
    >
      {/* Background glow */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          width: Math.min(width, height) * 0.8,
          height: Math.min(width, height) * 0.8,
          transform: `translate(-50%, -50%) scale(${pulse})`,
          background: `radial-gradient(circle, ${primaryColor}${Math.round(glowIntensity * 40).toString(16).padStart(2, '0')} 0%, transparent 70%)`,
          filter: 'blur(60px)',
        }}
      />

      {/* SVG Layer for connections and nodes */}
      <svg
        width={width}
        height={height}
        style={{ position: 'absolute', top: 0, left: 0 }}
      >
        {/* Connections */}
        {connections.map((conn, i) => {
          const fromNode = nodes[conn.from];
          const toNode = nodes[conn.to];

          // Animate the data flow along the connection
          const flowProgress = interpolate(
            (frame * flowSpeed + conn.delay) % 120,
            [0, 120],
            [0, 1]
          );

          const lineOpacity = interpolate(
            spring({ frame: frame - conn.delay * 0.5, fps, from: 0, to: 1, durationInFrames: 30 }),
            [0, 1],
            [0, 0.3]
          );

          // Calculate point along the line for the traveling dot
          const dotX = fromNode.x + (toNode.x - fromNode.x) * flowProgress;
          const dotY = fromNode.y + (toNode.y - fromNode.y) * flowProgress;

          return (
            <g key={`conn-${i}`}>
              {/* Connection line */}
              <line
                x1={fromNode.x}
                y1={fromNode.y}
                x2={toNode.x}
                y2={toNode.y}
                stroke={primaryColor}
                strokeWidth={2}
                opacity={lineOpacity}
              />
              {/* Traveling data particle */}
              <circle
                cx={dotX}
                cy={dotY}
                r={4}
                fill={secondaryColor}
                opacity={0.8}
              >
                <animate
                  attributeName="r"
                  values="3;5;3"
                  dur="0.5s"
                  repeatCount="indefinite"
                />
              </circle>
            </g>
          );
        })}

        {/* Nodes */}
        {nodes.map((node, i) => {
          const nodeEntrance = spring({
            frame: frame - node.delay,
            fps,
            from: 0,
            to: 1,
            durationInFrames: 20,
          });

          const nodePulse = pulseEnabled
            ? interpolate((frame + node.delay) % 90, [0, 45, 90], [1, 1.2, 1])
            : 1;

          return (
            <g key={`node-${i}`}>
              {/* Glow effect */}
              <circle
                cx={node.x}
                cy={node.y}
                r={node.size * 2 * nodeEntrance * nodePulse}
                fill={primaryColor}
                opacity={0.2 * glowIntensity}
                filter="url(#glow)"
              />
              {/* Main node */}
              <circle
                cx={node.x}
                cy={node.y}
                r={node.size * nodeEntrance * nodePulse}
                fill={i === nodes.length - 1 ? secondaryColor : primaryColor}
                opacity={nodeEntrance}
              />
              {/* Inner highlight */}
              <circle
                cx={node.x}
                cy={node.y}
                r={node.size * 0.4 * nodeEntrance}
                fill="white"
                opacity={0.6 * nodeEntrance}
              />
            </g>
          );
        })}

        {/* Glow filter definition */}
        <defs>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="8" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
      </svg>

      {/* Floating binary/data text effect */}
      <AbsoluteFill style={{ overflow: 'hidden', opacity: 0.1 }}>
        {[...Array(20)].map((_, i) => {
          const yPos = interpolate(
            (frame * 0.5 + i * 50) % (height + 100),
            [0, height + 100],
            [-50, height + 50]
          );
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: `${(i * 5) % 100}%`,
                top: yPos,
                fontFamily: 'monospace',
                fontSize: 12,
                color: primaryColor,
                whiteSpace: 'nowrap',
              }}
            >
              {i % 2 === 0 ? '01101001' : '10110010'}
            </div>
          );
        })}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
