import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from 'remotion';
import type { AILoaderProps } from '../../schemas';

export const AILoader: React.FC<AILoaderProps> = ({
  primaryColor,
  secondaryColor,
  backgroundColor,
  loaderStyle,
  size,
  speed,
  showText,
  textContent,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  const centerX = width / 2;
  const centerY = height / 2;

  // Render different loader styles
  const renderLoader = () => {
    switch (loaderStyle) {
      case 'brain':
        return renderBrainLoader();
      case 'neural':
        return renderNeuralLoader();
      case 'pulse':
        return renderPulseLoader();
      case 'orbit':
        return renderOrbitLoader();
      case 'dna':
        return renderDNALoader();
      default:
        return renderPulseLoader();
    }
  };

  const renderBrainLoader = () => {
    const brainPulse = interpolate((frame * speed) % 60, [0, 30, 60], [0.95, 1.05, 0.95]);
    const synapseCount = 12;

    return (
      <div style={{ position: 'relative', width: size, height: size }}>
        {/* Brain outline */}
        <svg width={size} height={size} viewBox="0 0 100 100">
          <defs>
            <filter id="brain-glow">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Brain shape */}
          <ellipse
            cx="50"
            cy="50"
            rx={35 * brainPulse}
            ry={40 * brainPulse}
            fill="none"
            stroke={primaryColor}
            strokeWidth="2"
            filter="url(#brain-glow)"
          />

          {/* Brain fold lines */}
          <path
            d="M 30 40 Q 50 35 70 40 M 25 55 Q 50 50 75 55 M 35 70 Q 50 65 65 70"
            fill="none"
            stroke={primaryColor}
            strokeWidth="1.5"
            opacity="0.6"
          />

          {/* Synapses firing */}
          {[...Array(synapseCount)].map((_, i) => {
            const angle = (i / synapseCount) * Math.PI * 2;
            const radius = 25 + Math.sin(frame * speed * 0.1 + i) * 10;
            const x = 50 + Math.cos(angle) * radius;
            const y = 50 + Math.sin(angle) * radius;
            const isActive = (frame * speed + i * 5) % 30 < 15;

            return (
              <circle
                key={i}
                cx={x}
                cy={y}
                r={isActive ? 4 : 2}
                fill={isActive ? secondaryColor : primaryColor}
                opacity={isActive ? 1 : 0.4}
                filter={isActive ? 'url(#brain-glow)' : undefined}
              />
            );
          })}
        </svg>
      </div>
    );
  };

  const renderNeuralLoader = () => {
    const layers = 4;
    const nodesPerLayer = [3, 5, 5, 3];

    return (
      <svg width={size} height={size} viewBox="0 0 100 100">
        <defs>
          <filter id="neural-glow">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Connections */}
        {[...Array(layers - 1)].map((_, layerIdx) => {
          const x1 = 15 + layerIdx * 25;
          const x2 = 15 + (layerIdx + 1) * 25;

          return [...Array(nodesPerLayer[layerIdx])].map((_, nodeIdx1) => {
            const y1 = 20 + nodeIdx1 * (60 / (nodesPerLayer[layerIdx] - 1 || 1));

            return [...Array(nodesPerLayer[layerIdx + 1])].map((_, nodeIdx2) => {
              const y2 = 20 + nodeIdx2 * (60 / (nodesPerLayer[layerIdx + 1] - 1 || 1));
              const signalProgress = ((frame * speed + layerIdx * 10 + nodeIdx1 * 5) % 60) / 60;
              const signalX = x1 + (x2 - x1) * signalProgress;
              const signalY = y1 + (y2 - y1) * signalProgress;

              return (
                <g key={`${layerIdx}-${nodeIdx1}-${nodeIdx2}`}>
                  <line
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke={primaryColor}
                    strokeWidth="0.5"
                    opacity="0.3"
                  />
                  <circle
                    cx={signalX}
                    cy={signalY}
                    r="2"
                    fill={secondaryColor}
                    filter="url(#neural-glow)"
                  />
                </g>
              );
            });
          });
        })}

        {/* Nodes */}
        {[...Array(layers)].map((_, layerIdx) =>
          [...Array(nodesPerLayer[layerIdx])].map((_, nodeIdx) => {
            const x = 15 + layerIdx * 25;
            const y = 20 + nodeIdx * (60 / (nodesPerLayer[layerIdx] - 1 || 1));
            const pulse = interpolate(
              (frame * speed + layerIdx * 15 + nodeIdx * 10) % 45,
              [0, 22, 45],
              [1, 1.4, 1]
            );

            return (
              <circle
                key={`node-${layerIdx}-${nodeIdx}`}
                cx={x}
                cy={y}
                r={4 * pulse}
                fill={primaryColor}
                filter="url(#neural-glow)"
              />
            );
          })
        )}
      </svg>
    );
  };

  const renderPulseLoader = () => {
    const rings = 4;

    return (
      <div style={{ position: 'relative', width: size, height: size }}>
        {[...Array(rings)].map((_, i) => {
          const delay = i * 15;
          const progress = ((frame * speed + delay) % 90) / 90;
          const scale = interpolate(progress, [0, 1], [0.2, 1.2]);
          const opacity = interpolate(progress, [0, 0.5, 1], [0, 0.8, 0]);

          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                width: size * 0.8,
                height: size * 0.8,
                transform: `translate(-50%, -50%) scale(${scale})`,
                border: `3px solid ${primaryColor}`,
                borderRadius: '50%',
                opacity,
              }}
            />
          );
        })}

        {/* Center core */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            width: size * 0.2,
            height: size * 0.2,
            transform: 'translate(-50%, -50%)',
            background: `radial-gradient(circle, ${secondaryColor} 0%, ${primaryColor} 100%)`,
            borderRadius: '50%',
            boxShadow: `0 0 ${size * 0.2}px ${primaryColor}`,
          }}
        />
      </div>
    );
  };

  const renderOrbitLoader = () => {
    const orbitCount = 3;

    return (
      <div style={{ position: 'relative', width: size, height: size }}>
        {[...Array(orbitCount)].map((_, i) => {
          const orbitSize = size * (0.4 + i * 0.2);
          const rotation = frame * speed * (1 - i * 0.2);
          const tilt = 60 + i * 15;

          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                width: orbitSize,
                height: orbitSize,
                transform: `translate(-50%, -50%) rotateX(${tilt}deg) rotateZ(${rotation}deg)`,
                border: `2px solid ${primaryColor}44`,
                borderRadius: '50%',
              }}
            >
              {/* Orbiting particle */}
              <div
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: -6,
                  width: 12,
                  height: 12,
                  transform: 'translateX(-50%)',
                  background: i === 0 ? secondaryColor : primaryColor,
                  borderRadius: '50%',
                  boxShadow: `0 0 15px ${i === 0 ? secondaryColor : primaryColor}`,
                }}
              />
            </div>
          );
        })}

        {/* Center */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            width: size * 0.15,
            height: size * 0.15,
            transform: 'translate(-50%, -50%)',
            background: primaryColor,
            borderRadius: '50%',
            boxShadow: `0 0 ${size * 0.1}px ${primaryColor}`,
          }}
        />
      </div>
    );
  };

  const renderDNALoader = () => {
    const segments = 12;
    const helixWidth = size * 0.4;

    return (
      <svg width={size} height={size} viewBox="0 0 100 100">
        <defs>
          <filter id="dna-glow">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {[...Array(segments)].map((_, i) => {
          const y = 10 + i * (80 / segments);
          const phase = (frame * speed * 0.05 + i * 0.5);
          const x1 = 50 + Math.sin(phase) * 20;
          const x2 = 50 - Math.sin(phase) * 20;
          const depth = Math.cos(phase);

          return (
            <g key={i}>
              {/* Connection bar */}
              <line
                x1={x1}
                y1={y}
                x2={x2}
                y2={y}
                stroke={primaryColor}
                strokeWidth="1"
                opacity={0.3 + depth * 0.2}
              />
              {/* Left helix node */}
              <circle
                cx={x1}
                cy={y}
                r={3 + depth}
                fill={depth > 0 ? primaryColor : secondaryColor}
                filter="url(#dna-glow)"
                opacity={0.6 + depth * 0.4}
              />
              {/* Right helix node */}
              <circle
                cx={x2}
                cy={y}
                r={3 - depth}
                fill={depth < 0 ? primaryColor : secondaryColor}
                filter="url(#dna-glow)"
                opacity={0.6 - depth * 0.4}
              />
            </g>
          );
        })}
      </svg>
    );
  };

  // Text animation
  const textEntrance = spring({
    frame: frame - 30,
    fps,
    from: 0,
    to: 1,
    durationInFrames: 20,
  });

  const textPulse = interpolate((frame * speed) % 60, [0, 30, 60], [0.95, 1, 0.95]);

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
          width: size * 2,
          height: size * 2,
          transform: 'translate(-50%, -50%)',
          background: `radial-gradient(circle, ${primaryColor}22 0%, transparent 60%)`,
          filter: 'blur(40px)',
        }}
      />

      {/* Loader */}
      <div
        style={{
          position: 'absolute',
          left: centerX,
          top: centerY - (showText ? 30 : 0),
          transform: 'translate(-50%, -50%)',
        }}
      >
        {renderLoader()}
      </div>

      {/* Text */}
      {showText && (
        <div
          style={{
            position: 'absolute',
            left: centerX,
            top: centerY + size / 2 + 30,
            transform: `translate(-50%, 0) scale(${textEntrance * textPulse})`,
            opacity: textEntrance,
            textAlign: 'center',
          }}
        >
          <div
            style={{
              fontSize: 24,
              fontWeight: 600,
              color: 'white',
              letterSpacing: 4,
              textTransform: 'uppercase',
            }}
          >
            {textContent}
          </div>
          <div
            style={{
              marginTop: 8,
              display: 'flex',
              justifyContent: 'center',
              gap: 6,
            }}
          >
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  background: primaryColor,
                  opacity: interpolate(
                    (frame * speed + i * 10) % 30,
                    [0, 15, 30],
                    [0.3, 1, 0.3]
                  ),
                }}
              />
            ))}
          </div>
        </div>
      )}

      {/* Corner accents */}
      {['top-left', 'top-right', 'bottom-left', 'bottom-right'].map((corner) => (
        <div
          key={corner}
          style={{
            position: 'absolute',
            top: corner.includes('top') ? 40 : undefined,
            bottom: corner.includes('bottom') ? 40 : undefined,
            left: corner.includes('left') ? 40 : undefined,
            right: corner.includes('right') ? 40 : undefined,
            width: 30,
            height: 30,
            borderTop: corner.includes('top') ? `2px solid ${primaryColor}33` : 'none',
            borderBottom: corner.includes('bottom') ? `2px solid ${primaryColor}33` : 'none',
            borderLeft: corner.includes('left') ? `2px solid ${primaryColor}33` : 'none',
            borderRight: corner.includes('right') ? `2px solid ${primaryColor}33` : 'none',
          }}
        />
      ))}
    </AbsoluteFill>
  );
};
