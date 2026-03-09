import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Easing,
} from 'remotion';
import type { ParticleBurstProps } from '../../schemas';

interface Particle {
  id: number;
  angle: number;
  distance: number;
  size: number;
  color: string;
  delay: number;
  speed: number;
}

export const ParticleBurst: React.FC<ParticleBurstProps> = ({
  primaryColor,
  secondaryColor,
  backgroundColor,
  particleCount,
  burstMode,
  burstIntensity,
  trailLength,
  centerGlow,
  rotationSpeed,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height, durationInFrames } = useVideoConfig();

  const centerX = width / 2;
  const centerY = height / 2;
  const maxDistance = Math.max(width, height) * 0.6;

  // Generate particles
  const particles: Particle[] = React.useMemo(() => {
    const result: Particle[] = [];
    const colors = [primaryColor, secondaryColor, '#ffffff'];

    for (let i = 0; i < particleCount; i++) {
      result.push({
        id: i,
        angle: (i / particleCount) * Math.PI * 2 + (i % 3) * 0.2,
        distance: maxDistance * (0.5 + Math.random() * 0.5),
        size: 4 + (i % 5) * 3,
        color: colors[i % colors.length],
        delay: (i % 10) * 2,
        speed: 0.8 + (i % 4) * 0.2,
      });
    }
    return result;
  }, [particleCount, primaryColor, secondaryColor, maxDistance]);

  // Calculate animation progress based on mode
  const getParticlePosition = (particle: Particle, frame: number) => {
    const adjustedFrame = frame - particle.delay;
    if (adjustedFrame < 0) return { x: centerX, y: centerY, opacity: 0, scale: 0 };

    let progress: number;
    const cycleLength = durationInFrames / 2;

    switch (burstMode) {
      case 'explode':
        progress = interpolate(
          adjustedFrame,
          [0, cycleLength * burstIntensity],
          [0, 1],
          { extrapolateRight: 'clamp' }
        );
        break;

      case 'implode':
        progress = interpolate(
          adjustedFrame,
          [0, cycleLength * burstIntensity],
          [1, 0],
          { extrapolateRight: 'clamp' }
        );
        break;

      case 'pulse':
        const pulseFrame = adjustedFrame % (cycleLength * 2);
        progress = pulseFrame < cycleLength
          ? interpolate(pulseFrame, [0, cycleLength], [0, 1])
          : interpolate(pulseFrame, [cycleLength, cycleLength * 2], [1, 0]);
        break;

      case 'orbit':
        progress = 0.5 + Math.sin(adjustedFrame * 0.05 * particle.speed) * 0.3;
        break;

      default:
        progress = 0;
    }

    // Apply rotation
    const rotatedAngle = particle.angle + (frame * rotationSpeed * 0.01);

    const distance = particle.distance * progress;
    const x = centerX + Math.cos(rotatedAngle) * distance;
    const y = centerY + Math.sin(rotatedAngle) * distance;

    const opacity = burstMode === 'explode'
      ? interpolate(progress, [0, 0.8, 1], [1, 1, 0])
      : burstMode === 'implode'
        ? interpolate(progress, [0, 0.2, 1], [0, 1, 1])
        : 1;

    const scale = spring({
      frame: adjustedFrame,
      fps,
      from: 0,
      to: 1,
      durationInFrames: 15,
    });

    return { x, y, opacity, scale };
  };

  // Center glow pulse
  const glowPulse = interpolate(frame % 60, [0, 30, 60], [0.8, 1.2, 0.8]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor,
        overflow: 'hidden',
      }}
    >
      {/* Background radial gradient */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(circle at center, ${primaryColor}22 0%, transparent 60%)`,
        }}
      />

      {/* Center glow effect */}
      {centerGlow && (
        <>
          <div
            style={{
              position: 'absolute',
              left: centerX,
              top: centerY,
              width: 200 * glowPulse,
              height: 200 * glowPulse,
              transform: 'translate(-50%, -50%)',
              background: `radial-gradient(circle, ${primaryColor}88 0%, ${secondaryColor}44 40%, transparent 70%)`,
              filter: 'blur(30px)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              left: centerX,
              top: centerY,
              width: 80 * glowPulse,
              height: 80 * glowPulse,
              transform: 'translate(-50%, -50%)',
              background: `radial-gradient(circle, white 0%, ${primaryColor} 50%, transparent 70%)`,
              filter: 'blur(10px)',
            }}
          />
        </>
      )}

      {/* Particle trails and particles */}
      <svg width={width} height={height} style={{ position: 'absolute' }}>
        <defs>
          <filter id="particle-glow">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {particles.map((particle) => {
          const pos = getParticlePosition(particle, frame);

          // Generate trail positions
          const trail: { x: number; y: number; opacity: number }[] = [];
          if (trailLength > 0 && burstMode !== 'orbit') {
            for (let t = 1; t <= trailLength; t++) {
              const trailPos = getParticlePosition(particle, frame - t * 2);
              trail.push({
                x: trailPos.x,
                y: trailPos.y,
                opacity: trailPos.opacity * (1 - t / (trailLength + 1)) * 0.5,
              });
            }
          }

          return (
            <g key={particle.id}>
              {/* Trail */}
              {trail.map((t, i) => (
                <circle
                  key={i}
                  cx={t.x}
                  cy={t.y}
                  r={particle.size * (1 - i / (trailLength + 1)) * 0.8}
                  fill={particle.color}
                  opacity={t.opacity}
                />
              ))}

              {/* Main particle */}
              <circle
                cx={pos.x}
                cy={pos.y}
                r={particle.size * pos.scale}
                fill={particle.color}
                opacity={pos.opacity}
                filter="url(#particle-glow)"
              />

              {/* Inner highlight */}
              <circle
                cx={pos.x}
                cy={pos.y}
                r={particle.size * pos.scale * 0.4}
                fill="white"
                opacity={pos.opacity * 0.8}
              />
            </g>
          );
        })}

        {/* Connecting lines for orbit mode */}
        {burstMode === 'orbit' && (
          <g opacity={0.2}>
            {particles.slice(0, Math.min(20, particleCount)).map((particle, i) => {
              const pos = getParticlePosition(particle, frame);
              const nextParticle = particles[(i + 1) % particles.length];
              const nextPos = getParticlePosition(nextParticle, frame);

              return (
                <line
                  key={`line-${i}`}
                  x1={pos.x}
                  y1={pos.y}
                  x2={nextPos.x}
                  y2={nextPos.y}
                  stroke={primaryColor}
                  strokeWidth={1}
                  opacity={pos.opacity * 0.5}
                />
              );
            })}
          </g>
        )}
      </svg>

      {/* Sparkle effects */}
      {[...Array(5)].map((_, i) => {
        const sparkleFrame = (frame + i * 30) % 90;
        const sparkleOpacity = interpolate(sparkleFrame, [0, 20, 40], [0, 1, 0], {
          extrapolateRight: 'clamp',
        });
        const sparkleX = centerX + Math.cos(i * 1.2 + frame * 0.02) * 150;
        const sparkleY = centerY + Math.sin(i * 1.5 + frame * 0.02) * 150;

        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: sparkleX,
              top: sparkleY,
              width: 20,
              height: 20,
              opacity: sparkleOpacity,
            }}
          >
            <div
              style={{
                position: 'absolute',
                left: '50%',
                top: 0,
                width: 2,
                height: 20,
                background: 'white',
                transform: 'translateX(-50%)',
              }}
            />
            <div
              style={{
                position: 'absolute',
                left: 0,
                top: '50%',
                width: 20,
                height: 2,
                background: 'white',
                transform: 'translateY(-50%)',
              }}
            />
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
