import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
} from 'remotion';
import type { GradientWavesProps } from '../../schemas';

export const GradientWaves: React.FC<GradientWavesProps> = ({
  color1,
  color2,
  color3,
  waveCount,
  waveSpeed,
  waveAmplitude,
  noiseIntensity,
  blurAmount,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  // Generate wave paths
  const generateWavePath = (
    waveIndex: number,
    yOffset: number,
    amplitude: number,
    frequency: number,
    phase: number
  ): string => {
    const points: string[] = [];
    const segments = 50;

    for (let i = 0; i <= segments; i++) {
      const x = (i / segments) * width;
      const noise = Math.sin(i * 0.3 + frame * 0.02 * waveIndex) * noiseIntensity * 20;
      const y =
        yOffset +
        Math.sin((i / segments) * Math.PI * frequency + phase + frame * waveSpeed * 0.02) *
          amplitude +
        noise;

      if (i === 0) {
        points.push(`M ${x} ${y}`);
      } else {
        points.push(`L ${x} ${y}`);
      }
    }

    // Close the path at the bottom
    points.push(`L ${width} ${height}`);
    points.push(`L 0 ${height}`);
    points.push('Z');

    return points.join(' ');
  };

  // Color interpolation based on frame
  const colorShift = interpolate(frame % 300, [0, 150, 300], [0, 1, 0]);

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${color1} 0%, ${color2} 50%, ${color3} 100%)`,
        overflow: 'hidden',
      }}
    >
      {/* Animated gradient overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `
            radial-gradient(ellipse at ${30 + Math.sin(frame * 0.01) * 20}% ${40 + Math.cos(frame * 0.015) * 20}%,
              ${color2}88 0%, transparent 50%),
            radial-gradient(ellipse at ${70 + Math.cos(frame * 0.012) * 20}% ${60 + Math.sin(frame * 0.018) * 20}%,
              ${color3}66 0%, transparent 50%)
          `,
        }}
      />

      {/* Wave layers */}
      <svg
        width={width}
        height={height}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          filter: blurAmount > 0 ? `blur(${blurAmount}px)` : undefined,
        }}
      >
        <defs>
          {/* Gradient definitions for waves */}
          <linearGradient id="wave-gradient-1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={color1} stopOpacity={0.8} />
            <stop offset="100%" stopColor={color2} stopOpacity={0.6} />
          </linearGradient>
          <linearGradient id="wave-gradient-2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={color2} stopOpacity={0.7} />
            <stop offset="100%" stopColor={color3} stopOpacity={0.5} />
          </linearGradient>
          <linearGradient id="wave-gradient-3" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={color3} stopOpacity={0.6} />
            <stop offset="100%" stopColor={color1} stopOpacity={0.4} />
          </linearGradient>

          {/* Glow filter */}
          <filter id="wave-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="10" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Render waves from back to front */}
        {[...Array(waveCount)].map((_, i) => {
          const wavePhase = (i / waveCount) * Math.PI * 2;
          const baseY = height * (0.4 + i * 0.15);
          const amplitude = waveAmplitude * (1 - i * 0.1);
          const frequency = 2 + i * 0.5;
          const opacity = interpolate(i, [0, waveCount - 1], [0.3, 0.8]);

          const gradientId = `wave-gradient-${(i % 3) + 1}`;

          return (
            <path
              key={i}
              d={generateWavePath(i, baseY, amplitude, frequency, wavePhase)}
              fill={`url(#${gradientId})`}
              opacity={opacity}
              filter="url(#wave-glow)"
            />
          );
        })}
      </svg>

      {/* Floating orbs */}
      {[...Array(8)].map((_, i) => {
        const orbX = interpolate(
          (frame * (0.3 + i * 0.1) + i * 100) % (width + 200),
          [0, width + 200],
          [-100, width + 100]
        );
        const orbY =
          height * (0.3 + (i % 3) * 0.2) +
          Math.sin((frame + i * 50) * 0.03) * 50;
        const orbSize = 30 + (i % 4) * 20;
        const orbColor = [color1, color2, color3][i % 3];

        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: orbX,
              top: orbY,
              width: orbSize,
              height: orbSize,
              borderRadius: '50%',
              background: `radial-gradient(circle at 30% 30%, ${orbColor}cc, ${orbColor}44)`,
              filter: 'blur(8px)',
              opacity: 0.6,
            }}
          />
        );
      })}

      {/* Shimmer effect */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `linear-gradient(
            ${45 + frame * 0.5}deg,
            transparent 40%,
            rgba(255,255,255,0.1) 50%,
            transparent 60%
          )`,
        }}
      />

      {/* Grain texture overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.05,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />
    </AbsoluteFill>
  );
};
