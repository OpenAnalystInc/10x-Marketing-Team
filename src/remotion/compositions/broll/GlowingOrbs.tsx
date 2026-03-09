import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from 'remotion';
import type { GlowingOrbsProps } from '../../schemas';

interface Orb {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  speed: number;
  phase: number;
}

export const GlowingOrbs: React.FC<GlowingOrbsProps> = ({
  color1,
  color2,
  color3,
  backgroundColor,
  orbCount,
  orbSize,
  floatAmplitude,
  connectionOpacity,
  blurAmount,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  const colors = [color1, color2, color3];

  // Generate orbs
  const orbs: Orb[] = React.useMemo(() => {
    return [...Array(orbCount)].map((_, i) => ({
      id: i,
      x: width * (0.15 + (i % 5) * 0.18),
      y: height * (0.2 + Math.floor(i / 5) * 0.25),
      size: orbSize * (0.6 + (i % 4) * 0.2),
      color: colors[i % colors.length],
      speed: 0.8 + (i % 3) * 0.2,
      phase: (i * Math.PI) / 4,
    }));
  }, [orbCount, orbSize, width, height, colors]);

  // Calculate orb position with floating animation
  const getOrbPosition = (orb: Orb) => {
    const floatX = Math.sin(frame * 0.02 * orb.speed + orb.phase) * floatAmplitude;
    const floatY = Math.cos(frame * 0.015 * orb.speed + orb.phase) * floatAmplitude * 0.8;
    return {
      x: orb.x + floatX,
      y: orb.y + floatY,
    };
  };

  // Calculate distance between two orbs
  const getDistance = (orb1: Orb, orb2: Orb) => {
    const pos1 = getOrbPosition(orb1);
    const pos2 = getOrbPosition(orb2);
    return Math.sqrt(Math.pow(pos1.x - pos2.x, 2) + Math.pow(pos1.y - pos2.y, 2));
  };

  // Connection threshold
  const maxConnectionDistance = Math.min(width, height) * 0.3;

  return (
    <AbsoluteFill
      style={{
        backgroundColor,
        overflow: 'hidden',
      }}
    >
      {/* Background gradient */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `
            radial-gradient(ellipse at 30% 20%, ${color1}15 0%, transparent 50%),
            radial-gradient(ellipse at 70% 80%, ${color2}15 0%, transparent 50%),
            radial-gradient(ellipse at 50% 50%, ${color3}10 0%, transparent 60%)
          `,
        }}
      />

      {/* Connection lines */}
      <svg width={width} height={height} style={{ position: 'absolute' }}>
        <defs>
          <filter id="connection-blur">
            <feGaussianBlur stdDeviation="2" />
          </filter>
        </defs>
        {orbs.map((orb1, i) =>
          orbs.slice(i + 1).map((orb2, j) => {
            const distance = getDistance(orb1, orb2);
            if (distance > maxConnectionDistance) return null;

            const pos1 = getOrbPosition(orb1);
            const pos2 = getOrbPosition(orb2);
            const opacity = interpolate(
              distance,
              [0, maxConnectionDistance],
              [connectionOpacity, 0]
            );

            // Gradient ID for this connection
            const gradientId = `conn-${i}-${j}`;

            return (
              <g key={`${i}-${j}`}>
                <defs>
                  <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor={orb1.color} />
                    <stop offset="100%" stopColor={orb2.color} />
                  </linearGradient>
                </defs>
                <line
                  x1={pos1.x}
                  y1={pos1.y}
                  x2={pos2.x}
                  y2={pos2.y}
                  stroke={`url(#${gradientId})`}
                  strokeWidth={2}
                  opacity={opacity}
                  filter="url(#connection-blur)"
                />
              </g>
            );
          })
        )}
      </svg>

      {/* Orbs */}
      {orbs.map((orb) => {
        const pos = getOrbPosition(orb);
        const entrance = spring({
          frame: frame - orb.id * 5,
          fps,
          from: 0,
          to: 1,
          durationInFrames: 30,
        });

        const pulse = interpolate(
          (frame + orb.id * 20) % 90,
          [0, 45, 90],
          [1, 1.15, 1]
        );

        return (
          <div
            key={orb.id}
            style={{
              position: 'absolute',
              left: pos.x,
              top: pos.y,
              transform: `translate(-50%, -50%) scale(${entrance * pulse})`,
            }}
          >
            {/* Outer glow */}
            <div
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                width: orb.size * 3,
                height: orb.size * 3,
                transform: 'translate(-50%, -50%)',
                background: `radial-gradient(circle, ${orb.color}66 0%, transparent 70%)`,
                filter: `blur(${blurAmount}px)`,
              }}
            />

            {/* Middle glow */}
            <div
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                width: orb.size * 1.8,
                height: orb.size * 1.8,
                transform: 'translate(-50%, -50%)',
                background: `radial-gradient(circle, ${orb.color}88 0%, transparent 60%)`,
                filter: `blur(${blurAmount * 0.5}px)`,
              }}
            />

            {/* Core */}
            <div
              style={{
                width: orb.size,
                height: orb.size,
                borderRadius: '50%',
                background: `radial-gradient(circle at 30% 30%, white 0%, ${orb.color} 50%, ${orb.color}88 100%)`,
                boxShadow: `0 0 ${orb.size}px ${orb.color}`,
              }}
            />

            {/* Highlight */}
            <div
              style={{
                position: 'absolute',
                left: '25%',
                top: '20%',
                width: orb.size * 0.3,
                height: orb.size * 0.3,
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.8)',
                filter: 'blur(2px)',
              }}
            />
          </div>
        );
      })}

      {/* Sparkle particles */}
      {[...Array(15)].map((_, i) => {
        const sparkleX = (width * ((i * 7 + frame * 0.5) % 100)) / 100;
        const sparkleY = (height * ((i * 11 + frame * 0.3) % 100)) / 100;
        const sparkleOpacity = interpolate(
          (frame + i * 15) % 60,
          [0, 20, 40, 60],
          [0, 1, 1, 0]
        );

        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: sparkleX,
              top: sparkleY,
              width: 4,
              height: 4,
              borderRadius: '50%',
              background: 'white',
              opacity: sparkleOpacity * 0.6,
              boxShadow: '0 0 6px white',
            }}
          />
        );
      })}

      {/* Subtle noise texture */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.03,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />
    </AbsoluteFill>
  );
};
