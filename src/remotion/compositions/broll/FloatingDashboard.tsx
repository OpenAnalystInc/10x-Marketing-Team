import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from 'remotion';
import type { FloatingDashboardProps } from '../../schemas';

interface DashboardCard {
  id: number;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  delay: number;
  type: 'chart' | 'metric' | 'list' | 'graph';
}

export const FloatingDashboard: React.FC<FloatingDashboardProps> = ({
  primaryColor,
  accentColor,
  backgroundColor,
  cardCount,
  floatAmplitude,
  rotationAmount,
  perspectiveDepth,
  showGlow,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Generate dashboard cards
  const cards: DashboardCard[] = React.useMemo(() => {
    const types: Array<'chart' | 'metric' | 'list' | 'graph'> = ['chart', 'metric', 'list', 'graph'];
    const result: DashboardCard[] = [];

    for (let i = 0; i < cardCount; i++) {
      const row = Math.floor(i / 3);
      const col = i % 3;
      result.push({
        id: i,
        x: width * 0.15 + col * width * 0.25,
        y: height * 0.2 + row * height * 0.25,
        width: width * 0.2,
        height: height * 0.18,
        rotation: (i - cardCount / 2) * 3,
        delay: i * 8,
        type: types[i % types.length],
      });
    }
    return result;
  }, [cardCount, width, height]);

  // Render card content based on type
  const renderCardContent = (card: DashboardCard, progress: number) => {
    switch (card.type) {
      case 'chart':
        return (
          <div style={{ padding: 12, height: '100%', display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.6)', marginBottom: 8 }}>
              PERFORMANCE
            </div>
            <div style={{ flex: 1, display: 'flex', alignItems: 'flex-end', gap: 4 }}>
              {[0.6, 0.8, 0.5, 0.9, 0.7, 0.85, 0.95].map((h, i) => (
                <div
                  key={i}
                  style={{
                    flex: 1,
                    height: `${h * 100 * progress}%`,
                    background: `linear-gradient(to top, ${primaryColor}, ${accentColor})`,
                    borderRadius: 2,
                  }}
                />
              ))}
            </div>
          </div>
        );

      case 'metric':
        const value = Math.floor(interpolate(progress, [0, 1], [0, 98]));
        return (
          <div style={{ padding: 12, textAlign: 'center' }}>
            <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.6)', marginBottom: 4 }}>
              EFFICIENCY
            </div>
            <div
              style={{
                fontSize: 36,
                fontWeight: 700,
                background: `linear-gradient(135deg, ${primaryColor}, ${accentColor})`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              {value}%
            </div>
            <div style={{ fontSize: 10, color: '#22c55e', marginTop: 4 }}>
              ↑ +12% vs last week
            </div>
          </div>
        );

      case 'list':
        return (
          <div style={{ padding: 12 }}>
            <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.6)', marginBottom: 8 }}>
              TASKS AUTOMATED
            </div>
            {['Email responses', 'Data entry', 'Report generation'].map((item, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  marginBottom: 6,
                  opacity: progress > (i + 1) * 0.3 ? 1 : 0,
                }}
              >
                <div
                  style={{
                    width: 16,
                    height: 16,
                    borderRadius: 4,
                    background: primaryColor,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 10,
                  }}
                >
                  ✓
                </div>
                <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.9)' }}>{item}</span>
              </div>
            ))}
          </div>
        );

      case 'graph':
        return (
          <div style={{ padding: 12, height: '100%', position: 'relative' }}>
            <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.6)', marginBottom: 8 }}>
              TIME SAVED
            </div>
            <svg width="100%" height="60" viewBox="0 0 100 40">
              <path
                d={`M 0 35 Q 25 ${35 - 20 * progress} 50 ${35 - 30 * progress} T 100 ${35 - 35 * progress}`}
                fill="none"
                stroke={primaryColor}
                strokeWidth="2"
              />
              <path
                d={`M 0 35 Q 25 ${35 - 20 * progress} 50 ${35 - 30 * progress} T 100 ${35 - 35 * progress} L 100 40 L 0 40 Z`}
                fill={`${primaryColor}33`}
              />
            </svg>
          </div>
        );
    }
  };

  return (
    <AbsoluteFill
      style={{
        backgroundColor,
        perspective: perspectiveDepth,
        overflow: 'hidden',
      }}
    >
      {/* Background gradient */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(ellipse at 50% 30%, ${primaryColor}22 0%, transparent 60%)`,
        }}
      />

      {/* Grid lines */}
      <svg width={width} height={height} style={{ position: 'absolute', opacity: 0.1 }}>
        {[...Array(20)].map((_, i) => (
          <React.Fragment key={i}>
            <line
              x1={0}
              y1={i * (height / 20)}
              x2={width}
              y2={i * (height / 20)}
              stroke={primaryColor}
              strokeWidth={1}
            />
            <line
              x1={i * (width / 20)}
              y1={0}
              x2={i * (width / 20)}
              y2={height}
              stroke={primaryColor}
              strokeWidth={1}
            />
          </React.Fragment>
        ))}
      </svg>

      {/* Floating Cards */}
      {cards.map((card) => {
        const entrance = spring({
          frame: frame - card.delay,
          fps,
          from: 0,
          to: 1,
          durationInFrames: 30,
          config: { damping: 12 },
        });

        const floatY = Math.sin((frame + card.delay) * 0.03) * floatAmplitude;
        const floatX = Math.cos((frame + card.delay) * 0.02) * (floatAmplitude * 0.5);
        const cardRotation = card.rotation + Math.sin((frame + card.delay) * 0.02) * rotationAmount;

        return (
          <div
            key={card.id}
            style={{
              position: 'absolute',
              left: card.x + floatX,
              top: card.y + floatY,
              width: card.width,
              height: card.height,
              transform: `
                scale(${entrance})
                rotateY(${cardRotation}deg)
                rotateX(${-5 + Math.sin(frame * 0.01) * 3}deg)
              `,
              transformStyle: 'preserve-3d',
              opacity: entrance,
            }}
          >
            {/* Card glow */}
            {showGlow && (
              <div
                style={{
                  position: 'absolute',
                  inset: -20,
                  background: `radial-gradient(ellipse, ${primaryColor}44 0%, transparent 70%)`,
                  filter: 'blur(20px)',
                  zIndex: -1,
                }}
              />
            )}

            {/* Card body */}
            <div
              style={{
                width: '100%',
                height: '100%',
                background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)',
                backdropFilter: 'blur(10px)',
                borderRadius: 12,
                border: '1px solid rgba(255,255,255,0.2)',
                overflow: 'hidden',
                boxShadow: showGlow
                  ? `0 20px 40px rgba(0,0,0,0.3), 0 0 30px ${primaryColor}33`
                  : '0 20px 40px rgba(0,0,0,0.3)',
              }}
            >
              {renderCardContent(card, entrance)}
            </div>
          </div>
        );
      })}

      {/* Floating particles */}
      {[...Array(15)].map((_, i) => {
        const particleY = interpolate(
          (frame + i * 40) % 300,
          [0, 300],
          [height + 20, -20]
        );
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: `${10 + (i * 7) % 80}%`,
              top: particleY,
              width: 4 + (i % 3) * 2,
              height: 4 + (i % 3) * 2,
              borderRadius: '50%',
              background: i % 2 === 0 ? primaryColor : accentColor,
              opacity: 0.4,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};
