import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Easing,
} from 'remotion';
import type { StatsCounterProps } from '../../schemas';

interface StatItem {
  value: number;
  suffix: string;
  label: string;
}

export const StatsCounter: React.FC<StatsCounterProps> = ({
  primaryColor,
  accentColor,
  backgroundColor,
  stats,
  layout,
  animationStyle,
  showDecorations,
  glowEnabled,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Parse stats into structured data
  const parsedStats: StatItem[] = React.useMemo(() => {
    return stats.map((stat) => {
      const match = stat.value.match(/^([\d.]+)(.*)$/);
      return {
        value: match ? parseFloat(match[1]) : 0,
        suffix: match ? match[2] : '',
        label: stat.label,
      };
    });
  }, [stats]);

  // Get layout positioning
  const getStatPosition = (index: number, total: number) => {
    switch (layout) {
      case 'horizontal':
        const hSpacing = width / (total + 1);
        return { x: hSpacing * (index + 1), y: height / 2 };

      case 'vertical':
        const vSpacing = height / (total + 1);
        return { x: width / 2, y: vSpacing * (index + 1) };

      case 'grid':
        const cols = Math.ceil(Math.sqrt(total));
        const rows = Math.ceil(total / cols);
        const col = index % cols;
        const row = Math.floor(index / cols);
        const gWidth = width / (cols + 1);
        const gHeight = height / (rows + 1);
        return { x: gWidth * (col + 1), y: gHeight * (row + 1) };

      case 'circular':
        const angle = (index / total) * Math.PI * 2 - Math.PI / 2;
        const radius = Math.min(width, height) * 0.3;
        return {
          x: width / 2 + Math.cos(angle) * radius,
          y: height / 2 + Math.sin(angle) * radius,
        };

      default:
        return { x: width / 2, y: height / 2 };
    }
  };

  // Animation timing per stat
  const getAnimatedValue = (stat: StatItem, index: number) => {
    const delay = index * 15;
    const adjustedFrame = frame - delay;

    if (adjustedFrame < 0) return 0;

    switch (animationStyle) {
      case 'countUp':
        return interpolate(
          adjustedFrame,
          [0, 60],
          [0, stat.value],
          { extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) }
        );

      case 'spring':
        const springValue = spring({
          frame: adjustedFrame,
          fps,
          from: 0,
          to: stat.value,
          durationInFrames: 45,
          config: { damping: 15, stiffness: 100 },
        });
        return springValue;

      case 'typewriter':
        const digitCount = stat.value.toString().length;
        const revealedDigits = Math.floor(
          interpolate(adjustedFrame, [0, 40], [0, digitCount], {
            extrapolateRight: 'clamp',
          })
        );
        const valueStr = stat.value.toString();
        return parseFloat(valueStr.slice(0, revealedDigits) || '0');

      case 'flip':
        // Simulated flip animation
        const flipProgress = interpolate(adjustedFrame, [0, 50], [0, 1], {
          extrapolateRight: 'clamp',
        });
        return Math.floor(stat.value * flipProgress);

      default:
        return stat.value;
    }
  };

  // Format number with commas
  const formatNumber = (num: number, decimals: number = 0) => {
    return num.toLocaleString('en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });
  };

  return (
    <AbsoluteFill
      style={{
        backgroundColor,
        overflow: 'hidden',
      }}
    >
      {/* Background decorations */}
      {showDecorations && (
        <>
          {/* Floating circles */}
          {[...Array(8)].map((_, i) => {
            const floatY = Math.sin((frame + i * 40) * 0.02) * 30;
            const baseX = (i + 1) * (width / 9);
            const baseY = height * (0.2 + (i % 3) * 0.3);

            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  left: baseX,
                  top: baseY + floatY,
                  width: 60 + (i % 3) * 40,
                  height: 60 + (i % 3) * 40,
                  borderRadius: '50%',
                  border: `2px solid ${primaryColor}22`,
                  opacity: 0.3,
                }}
              />
            );
          })}

          {/* Grid pattern */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundImage: `
                linear-gradient(${primaryColor}08 1px, transparent 1px),
                linear-gradient(90deg, ${primaryColor}08 1px, transparent 1px)
              `,
              backgroundSize: '40px 40px',
            }}
          />
        </>
      )}

      {/* Stats */}
      {parsedStats.map((stat, index) => {
        const pos = getStatPosition(index, parsedStats.length);
        const delay = index * 15;

        const entrance = spring({
          frame: frame - delay,
          fps,
          from: 0,
          to: 1,
          durationInFrames: 30,
          config: { damping: 12 },
        });

        const animatedValue = getAnimatedValue(stat, index);
        const hasDecimal = stat.value % 1 !== 0;
        const displayValue = formatNumber(animatedValue, hasDecimal ? 1 : 0);

        // Determine scale based on position
        const scaleY = animationStyle === 'flip'
          ? interpolate((frame - delay) % 10, [0, 5, 10], [1, 0.8, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })
          : 1;

        return (
          <div
            key={index}
            style={{
              position: 'absolute',
              left: pos.x,
              top: pos.y,
              transform: `translate(-50%, -50%) scale(${entrance})`,
              textAlign: 'center',
              opacity: entrance,
            }}
          >
            {/* Glow effect */}
            {glowEnabled && (
              <div
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: '50%',
                  width: 200,
                  height: 200,
                  transform: 'translate(-50%, -50%)',
                  background: `radial-gradient(circle, ${primaryColor}33 0%, transparent 70%)`,
                  filter: 'blur(30px)',
                  zIndex: -1,
                }}
              />
            )}

            {/* Value */}
            <div
              style={{
                fontSize: Math.min(width, height) * 0.12,
                fontWeight: 800,
                fontFamily: 'system-ui, -apple-system, sans-serif',
                fontVariantNumeric: 'tabular-nums',
                background: `linear-gradient(135deg, ${primaryColor} 0%, ${accentColor} 100%)`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                textShadow: glowEnabled ? `0 0 40px ${primaryColor}66` : undefined,
                transform: `scaleY(${scaleY})`,
                lineHeight: 1,
              }}
            >
              {displayValue}
              <span style={{ fontSize: '0.6em' }}>{stat.suffix}</span>
            </div>

            {/* Label */}
            <div
              style={{
                marginTop: 12,
                fontSize: Math.min(width, height) * 0.025,
                fontWeight: 500,
                color: 'rgba(255,255,255,0.7)',
                textTransform: 'uppercase',
                letterSpacing: 2,
              }}
            >
              {stat.label}
            </div>

            {/* Underline decoration */}
            {showDecorations && (
              <div
                style={{
                  marginTop: 16,
                  height: 3,
                  width: interpolate(entrance, [0, 1], [0, 80]),
                  background: `linear-gradient(90deg, transparent, ${primaryColor}, transparent)`,
                  marginLeft: 'auto',
                  marginRight: 'auto',
                  borderRadius: 2,
                }}
              />
            )}
          </div>
        );
      })}

      {/* Center decoration for circular layout */}
      {layout === 'circular' && showDecorations && (
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
          }}
        >
          <div
            style={{
              width: 100,
              height: 100,
              borderRadius: '50%',
              border: `3px solid ${primaryColor}44`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <div
              style={{
                width: 60,
                height: 60,
                borderRadius: '50%',
                background: `linear-gradient(135deg, ${primaryColor}44, ${accentColor}44)`,
              }}
            />
          </div>
          {/* Rotating ring */}
          <div
            style={{
              position: 'absolute',
              inset: -20,
              border: `2px dashed ${primaryColor}33`,
              borderRadius: '50%',
              transform: `rotate(${frame}deg)`,
            }}
          />
        </div>
      )}

      {/* Animated plus signs */}
      {showDecorations &&
        [...Array(4)].map((_, i) => {
          const pulseScale = interpolate((frame + i * 20) % 60, [0, 30, 60], [0.8, 1.2, 0.8]);
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: `${20 + i * 20}%`,
                top: `${15 + (i % 2) * 70}%`,
                fontSize: 24,
                color: accentColor,
                opacity: 0.3,
                transform: `scale(${pulseScale})`,
              }}
            >
              +
            </div>
          );
        })}
    </AbsoluteFill>
  );
};
