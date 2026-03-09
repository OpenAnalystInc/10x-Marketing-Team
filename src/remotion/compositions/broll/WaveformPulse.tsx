import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
} from 'remotion';
import type { WaveformPulseProps } from '../../schemas';

export const WaveformPulse: React.FC<WaveformPulseProps> = ({
  primaryColor,
  secondaryColor,
  backgroundColor,
  barCount,
  waveformStyle,
  animationSpeed,
  mirrorEnabled,
  glowIntensity,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const centerY = height / 2;
  const barWidth = (width * 0.8) / barCount;
  const startX = width * 0.1;
  const maxBarHeight = height * 0.35;

  // Generate bar heights based on style
  const getBarHeight = (index: number, frame: number): number => {
    const normalizedIndex = index / barCount;
    const time = frame * animationSpeed * 0.05;

    switch (waveformStyle) {
      case 'audio':
        // Simulated audio waveform with multiple frequencies
        const freq1 = Math.sin(normalizedIndex * Math.PI * 4 + time) * 0.4;
        const freq2 = Math.sin(normalizedIndex * Math.PI * 8 + time * 1.5) * 0.3;
        const freq3 = Math.sin(normalizedIndex * Math.PI * 2 + time * 0.5) * 0.3;
        return Math.abs(freq1 + freq2 + freq3) * maxBarHeight;

      case 'spectrum':
        // Frequency spectrum style
        const centerDist = Math.abs(normalizedIndex - 0.5) * 2;
        const spectrumBase = 1 - centerDist * 0.5;
        const spectrumWave = Math.sin(normalizedIndex * Math.PI * 6 + time);
        return (spectrumBase + spectrumWave * 0.3) * maxBarHeight * 0.8;

      case 'heartbeat':
        // ECG-style heartbeat
        const beatCycle = (time + normalizedIndex * 0.5) % 3;
        if (beatCycle < 0.3) {
          return interpolate(beatCycle, [0, 0.15, 0.3], [0.1, 1, 0.1]) * maxBarHeight;
        } else if (beatCycle < 0.5) {
          return interpolate(beatCycle, [0.3, 0.4, 0.5], [0.1, 0.5, 0.1]) * maxBarHeight;
        }
        return maxBarHeight * 0.1;

      case 'sine':
        // Clean sine wave
        return (Math.sin(normalizedIndex * Math.PI * 2 + time) * 0.5 + 0.5) * maxBarHeight;

      case 'random':
        // Pseudo-random based on index and frame
        const seed = Math.sin(index * 12.9898 + Math.floor(frame / 3) * 78.233) * 43758.5453;
        return (Math.abs(seed % 1) * 0.8 + 0.2) * maxBarHeight;

      default:
        return maxBarHeight * 0.5;
    }
  };

  // Color interpolation for gradient effect
  const getBarColor = (index: number): string => {
    const progress = index / barCount;
    // Simple color interpolation
    if (progress < 0.5) {
      return primaryColor;
    }
    return secondaryColor;
  };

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
            radial-gradient(ellipse at 50% 50%, ${primaryColor}15 0%, transparent 50%),
            linear-gradient(180deg, ${backgroundColor} 0%, ${primaryColor}08 50%, ${backgroundColor} 100%)
          `,
        }}
      />

      {/* Center line */}
      <div
        style={{
          position: 'absolute',
          left: startX,
          top: centerY,
          width: width * 0.8,
          height: 2,
          background: `linear-gradient(90deg, transparent, ${primaryColor}44, transparent)`,
        }}
      />

      {/* Waveform bars */}
      <svg
        width={width}
        height={height}
        style={{ position: 'absolute' }}
      >
        <defs>
          {/* Glow filter */}
          <filter id="waveform-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation={glowIntensity * 4} result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Gradient for bars */}
          <linearGradient id="bar-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={primaryColor} />
            <stop offset="50%" stopColor={secondaryColor} />
            <stop offset="100%" stopColor={primaryColor} />
          </linearGradient>
        </defs>

        {[...Array(barCount)].map((_, i) => {
          const barHeight = getBarHeight(i, frame);
          const x = startX + i * barWidth;
          const barColor = getBarColor(i);

          // Intensity based on height
          const intensity = barHeight / maxBarHeight;

          return (
            <g key={i}>
              {/* Upper bar */}
              <rect
                x={x + barWidth * 0.15}
                y={centerY - barHeight}
                width={barWidth * 0.7}
                height={barHeight}
                fill={barColor}
                opacity={0.6 + intensity * 0.4}
                rx={barWidth * 0.2}
                filter={glowIntensity > 0 ? 'url(#waveform-glow)' : undefined}
              />

              {/* Lower bar (mirrored) */}
              {mirrorEnabled && (
                <rect
                  x={x + barWidth * 0.15}
                  y={centerY}
                  width={barWidth * 0.7}
                  height={barHeight}
                  fill={barColor}
                  opacity={(0.6 + intensity * 0.4) * 0.6}
                  rx={barWidth * 0.2}
                  filter={glowIntensity > 0 ? 'url(#waveform-glow)' : undefined}
                />
              )}

              {/* Peak indicator */}
              {intensity > 0.8 && (
                <circle
                  cx={x + barWidth * 0.5}
                  cy={centerY - barHeight - 10}
                  r={3}
                  fill={secondaryColor}
                  opacity={intensity}
                />
              )}
            </g>
          );
        })}

        {/* Scanning line */}
        {waveformStyle === 'heartbeat' && (
          <line
            x1={startX + ((frame * animationSpeed * 2) % (width * 0.8))}
            y1={centerY - maxBarHeight - 20}
            x2={startX + ((frame * animationSpeed * 2) % (width * 0.8))}
            y2={centerY + maxBarHeight + 20}
            stroke={secondaryColor}
            strokeWidth={2}
            opacity={0.6}
          />
        )}
      </svg>

      {/* Side decorations */}
      {['left', 'right'].map((side) => (
        <div
          key={side}
          style={{
            position: 'absolute',
            [side]: 30,
            top: '50%',
            transform: 'translateY(-50%)',
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
            opacity: 0.4,
          }}
        >
          {[...Array(5)].map((_, i) => {
            const dotPulse = interpolate(
              (frame + i * 10) % 40,
              [0, 20, 40],
              [0.4, 1, 0.4]
            );
            return (
              <div
                key={i}
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: '50%',
                  background: primaryColor,
                  opacity: dotPulse,
                }}
              />
            );
          })}
        </div>
      ))}

      {/* Top/bottom frequency labels */}
      <div
        style={{
          position: 'absolute',
          left: startX,
          bottom: height * 0.15,
          display: 'flex',
          justifyContent: 'space-between',
          width: width * 0.8,
          opacity: 0.3,
        }}
      >
        {['20Hz', '100Hz', '1kHz', '10kHz', '20kHz'].map((label, i) => (
          <span
            key={i}
            style={{
              fontSize: 10,
              fontFamily: 'monospace',
              color: primaryColor,
            }}
          >
            {label}
          </span>
        ))}
      </div>

      {/* Corner brackets */}
      {['top-left', 'top-right', 'bottom-left', 'bottom-right'].map((corner) => (
        <div
          key={corner}
          style={{
            position: 'absolute',
            top: corner.includes('top') ? 30 : undefined,
            bottom: corner.includes('bottom') ? 30 : undefined,
            left: corner.includes('left') ? 30 : undefined,
            right: corner.includes('right') ? 30 : undefined,
            width: 40,
            height: 40,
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
