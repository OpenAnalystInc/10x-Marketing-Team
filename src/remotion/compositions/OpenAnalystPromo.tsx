import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Sequence,
  Easing,
} from 'remotion';
import type { OpenAnalystPromoProps } from '../schemas';

// Utility: Split text into characters for animation
const AnimatedText: React.FC<{
  text: string;
  frame: number;
  fps: number;
  delay?: number;
  fontSize?: number;
  color?: string;
  gradient?: string;
  staggerDelay?: number;
  animationType?: 'fadeUp' | 'scaleIn' | 'blurIn' | 'slideIn' | 'typewriter';
  fontWeight?: number;
  letterSpacing?: number;
}> = ({
  text,
  frame,
  fps,
  delay = 0,
  fontSize = 72,
  color = 'white',
  gradient,
  staggerDelay = 2,
  animationType = 'fadeUp',
  fontWeight = 800,
  letterSpacing = -2,
}) => {
  const chars = text.split('');
  const adjustedFrame = frame - delay;

  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        fontSize,
        fontWeight,
        letterSpacing,
        lineHeight: 1.1,
      }}
    >
      {chars.map((char, i) => {
        const charDelay = i * staggerDelay;
        const charFrame = adjustedFrame - charDelay;

        let opacity = 0;
        let translateY = 0;
        let translateX = 0;
        let scale = 1;
        let blur = 0;
        let rotateX = 0;

        switch (animationType) {
          case 'fadeUp':
            opacity = interpolate(charFrame, [0, 12], [0, 1], { extrapolateRight: 'clamp' });
            translateY = interpolate(charFrame, [0, 12], [40, 0], {
              extrapolateRight: 'clamp',
              easing: Easing.out(Easing.cubic),
            });
            break;

          case 'scaleIn':
            opacity = interpolate(charFrame, [0, 10], [0, 1], { extrapolateRight: 'clamp' });
            scale = interpolate(charFrame, [0, 15], [0, 1], {
              extrapolateRight: 'clamp',
              easing: Easing.out(Easing.back(2)),
            });
            break;

          case 'blurIn':
            opacity = interpolate(charFrame, [0, 15], [0, 1], { extrapolateRight: 'clamp' });
            blur = interpolate(charFrame, [0, 15], [20, 0], { extrapolateRight: 'clamp' });
            scale = interpolate(charFrame, [0, 15], [1.2, 1], { extrapolateRight: 'clamp' });
            break;

          case 'slideIn':
            opacity = interpolate(charFrame, [0, 8], [0, 1], { extrapolateRight: 'clamp' });
            translateX = interpolate(charFrame, [0, 15], [50, 0], {
              extrapolateRight: 'clamp',
              easing: Easing.out(Easing.cubic),
            });
            rotateX = interpolate(charFrame, [0, 15], [-90, 0], { extrapolateRight: 'clamp' });
            break;

          case 'typewriter':
            opacity = charFrame >= 0 ? 1 : 0;
            break;
        }

        const isSpace = char === ' ';

        return (
          <span
            key={i}
            style={{
              display: 'inline-block',
              opacity,
              transform: `translateY(${translateY}px) translateX(${translateX}px) scale(${scale}) rotateX(${rotateX}deg)`,
              filter: blur > 0 ? `blur(${blur}px)` : undefined,
              color: gradient ? 'transparent' : color,
              background: gradient ? gradient : undefined,
              WebkitBackgroundClip: gradient ? 'text' : undefined,
              backgroundClip: gradient ? 'text' : undefined,
              minWidth: isSpace ? '0.3em' : undefined,
              textShadow: !gradient ? `0 0 40px ${color}44` : undefined,
            }}
          >
            {char}
          </span>
        );
      })}
    </div>
  );
};

// Animated Line decoration
const AnimatedLine: React.FC<{
  frame: number;
  delay?: number;
  width: number;
  color: string;
  direction?: 'left' | 'right' | 'center';
}> = ({ frame, delay = 0, width, color, direction = 'center' }) => {
  const progress = interpolate(frame - delay, [0, 20], [0, 1], {
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  return (
    <div
      style={{
        height: 3,
        width: width * progress,
        background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
        borderRadius: 2,
        marginLeft: direction === 'right' ? 'auto' : direction === 'center' ? 'auto' : 0,
        marginRight: direction === 'left' ? 'auto' : direction === 'center' ? 'auto' : 0,
      }}
    />
  );
};

// Floating particles background
const FloatingParticles: React.FC<{
  frame: number;
  color: string;
  count?: number;
  width: number;
  height: number;
}> = ({ frame, color, count = 30, width, height }) => {
  return (
    <AbsoluteFill style={{ overflow: 'hidden', opacity: 0.6 }}>
      {[...Array(count)].map((_, i) => {
        const baseX = (i * 127) % width;
        const speed = 0.5 + (i % 5) * 0.3;
        const size = 3 + (i % 4) * 2;
        const yOffset = ((frame * speed + i * 50) % (height + 100)) - 50;
        const xWobble = Math.sin(frame * 0.02 + i) * 20;

        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: baseX + xWobble,
              top: yOffset,
              width: size,
              height: size,
              borderRadius: '50%',
              background: color,
              opacity: 0.3 + (i % 3) * 0.2,
              boxShadow: `0 0 ${size * 2}px ${color}`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

// Scene: Epic Hook
const HookScene: React.FC<{
  frame: number;
  fps: number;
  headline: string;
  subheadline: string;
  accentColor: string;
  width: number;
  height: number;
}> = ({ frame, fps, headline, subheadline, accentColor, width, height }) => {
  // Background pulse
  const pulse = interpolate(frame % 90, [0, 45, 90], [1, 1.2, 1]);

  // Glow animation
  const glowSize = interpolate(frame, [0, 60], [200, 500], { extrapolateRight: 'clamp' });
  const glowOpacity = interpolate(frame, [0, 30], [0, 0.4], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center' }}>
      {/* Animated glow */}
      <div
        style={{
          position: 'absolute',
          width: glowSize,
          height: glowSize,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${accentColor}66 0%, transparent 70%)`,
          transform: `scale(${pulse})`,
          filter: 'blur(60px)',
          opacity: glowOpacity,
        }}
      />

      {/* Secondary glow */}
      <div
        style={{
          position: 'absolute',
          width: glowSize * 1.5,
          height: glowSize * 1.5,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${accentColor}22 0%, transparent 60%)`,
          filter: 'blur(100px)',
          opacity: glowOpacity * 0.5,
        }}
      />

      {/* Content */}
      <div style={{ textAlign: 'center', zIndex: 10, padding: 40 }}>
        {/* Pre-headline badge */}
        <div
          style={{
            opacity: interpolate(frame, [5, 20], [0, 1], { extrapolateRight: 'clamp' }),
            transform: `translateY(${interpolate(frame, [5, 20], [20, 0], { extrapolateRight: 'clamp' })}px)`,
            marginBottom: 30,
          }}
        >
          <span
            style={{
              display: 'inline-block',
              padding: '10px 24px',
              background: `${accentColor}22`,
              border: `1px solid ${accentColor}44`,
              borderRadius: 100,
              fontSize: 16,
              color: accentColor,
              fontWeight: 600,
              letterSpacing: 2,
              textTransform: 'uppercase',
            }}
          >
            ✨ Introducing
          </span>
        </div>

        {/* Main headline with character animation */}
        <AnimatedText
          text={headline}
          frame={frame}
          fps={fps}
          delay={15}
          fontSize={Math.min(width * 0.065, 120)}
          gradient={`linear-gradient(135deg, #ffffff 0%, ${accentColor} 50%, #ffffff 100%)`}
          animationType="blurIn"
          staggerDelay={3}
          fontWeight={900}
          letterSpacing={-4}
        />

        {/* Animated underline */}
        <div style={{ marginTop: 30, marginBottom: 30 }}>
          <AnimatedLine frame={frame} delay={50} width={300} color={accentColor} />
        </div>

        {/* Subheadline */}
        <div
          style={{
            opacity: interpolate(frame, [45, 65], [0, 1], { extrapolateRight: 'clamp' }),
            transform: `translateY(${interpolate(frame, [45, 65], [30, 0], { extrapolateRight: 'clamp' })}px)`,
          }}
        >
          <p
            style={{
              fontSize: Math.min(width * 0.022, 32),
              color: 'rgba(255,255,255,0.7)',
              fontWeight: 400,
              maxWidth: 700,
              margin: '0 auto',
              lineHeight: 1.5,
            }}
          >
            {subheadline}
          </p>
        </div>
      </div>

      {/* Animated rings */}
      {[1, 2, 3].map((ring) => {
        const ringProgress = interpolate(
          (frame + ring * 30) % 120,
          [0, 120],
          [0, 1]
        );
        const ringScale = interpolate(ringProgress, [0, 1], [0.5, 2]);
        const ringOpacity = interpolate(ringProgress, [0, 0.3, 1], [0, 0.3, 0]);

        return (
          <div
            key={ring}
            style={{
              position: 'absolute',
              width: 200,
              height: 200,
              borderRadius: '50%',
              border: `2px solid ${accentColor}`,
              transform: `scale(${ringScale})`,
              opacity: ringOpacity,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

// Scene: Features with cards
const FeatureScene: React.FC<{
  frame: number;
  fps: number;
  features: Array<{ icon: string; title: string; description: string }>;
  accentColor: string;
  width: number;
  height: number;
}> = ({ frame, fps, features, accentColor, width, height }) => {
  const isVertical = height > width;
  const cardWidth = isVertical ? width * 0.8 : Math.min(320, width * 0.25);

  return (
    <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', padding: 40 }}>
      {/* Section title */}
      <div
        style={{
          position: 'absolute',
          top: isVertical ? 100 : 60,
          textAlign: 'center',
          width: '100%',
        }}
      >
        <AnimatedText
          text="Why OpenAnalyst?"
          frame={frame}
          fps={fps}
          delay={0}
          fontSize={isVertical ? 48 : 56}
          gradient={`linear-gradient(90deg, ${accentColor}, #ffffff, ${accentColor})`}
          animationType="scaleIn"
          staggerDelay={2}
        />
      </div>

      {/* Feature cards */}
      <div
        style={{
          display: 'flex',
          flexDirection: isVertical ? 'column' : 'row',
          gap: isVertical ? 24 : 32,
          marginTop: isVertical ? 80 : 40,
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        {features.map((feature, i) => {
          const cardDelay = 20 + i * 15;
          const entrance = spring({
            frame: frame - cardDelay,
            fps,
            from: 0,
            to: 1,
            durationInFrames: 30,
            config: { damping: 12, stiffness: 100 },
          });

          const hover = interpolate(
            Math.sin((frame + i * 20) * 0.05),
            [-1, 1],
            [0, 8]
          );

          const glowIntensity = interpolate(
            (frame + i * 30) % 90,
            [0, 45, 90],
            [0.3, 0.6, 0.3]
          );

          return (
            <div
              key={i}
              style={{
                width: cardWidth,
                padding: 32,
                background: 'rgba(255,255,255,0.03)',
                backdropFilter: 'blur(20px)',
                borderRadius: 24,
                border: `1px solid rgba(255,255,255,0.1)`,
                transform: `
                  scale(${entrance})
                  translateY(${(1 - entrance) * 60 + hover}px)
                  rotateX(${(1 - entrance) * -20}deg)
                `,
                opacity: entrance,
                boxShadow: `
                  0 20px 60px rgba(0,0,0,0.4),
                  0 0 40px ${accentColor}${Math.round(glowIntensity * 30).toString(16).padStart(2, '0')},
                  inset 0 1px 0 rgba(255,255,255,0.1)
                `,
              }}
            >
              {/* Icon with glow */}
              <div
                style={{
                  width: 70,
                  height: 70,
                  borderRadius: 20,
                  background: `linear-gradient(135deg, ${accentColor}33, ${accentColor}11)`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 32,
                  marginBottom: 20,
                  boxShadow: `0 0 30px ${accentColor}44`,
                }}
              >
                {feature.icon}
              </div>

              {/* Title */}
              <h3
                style={{
                  fontSize: 22,
                  fontWeight: 700,
                  color: 'white',
                  margin: 0,
                  marginBottom: 12,
                }}
              >
                {feature.title}
              </h3>

              {/* Description */}
              <p
                style={{
                  fontSize: 15,
                  color: 'rgba(255,255,255,0.6)',
                  margin: 0,
                  lineHeight: 1.6,
                }}
              >
                {feature.description}
              </p>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// Scene: Demo showcase
const DemoScene: React.FC<{
  frame: number;
  fps: number;
  demoText: string;
  accentColor: string;
  width: number;
  height: number;
}> = ({ frame, fps, demoText, accentColor, width, height }) => {
  const windowEntrance = spring({
    frame,
    fps,
    from: 0,
    to: 1,
    durationInFrames: 35,
    config: { damping: 15, stiffness: 80 },
  });

  const windowRotateY = interpolate(frame, [0, 35], [15, 0], {
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // Typing animation
  const typedChars = Math.floor(
    interpolate(frame, [30, 140], [0, demoText.length], { extrapolateRight: 'clamp' })
  );

  // Chart bars animation
  const bars = [0.6, 0.85, 0.45, 0.9, 0.55, 0.78, 0.92, 0.68];

  const isVertical = height > width;

  return (
    <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', padding: 40 }}>
      {/* Title */}
      <div
        style={{
          position: 'absolute',
          top: isVertical ? 80 : 50,
          textAlign: 'center',
          width: '100%',
        }}
      >
        <AnimatedText
          text="See It In Action"
          frame={frame}
          fps={fps}
          fontSize={isVertical ? 42 : 48}
          gradient={`linear-gradient(90deg, #ffffff, ${accentColor})`}
          animationType="fadeUp"
          staggerDelay={2}
        />
      </div>

      {/* App window */}
      <div
        style={{
          width: isVertical ? '95%' : '80%',
          maxWidth: 1100,
          background: 'rgba(15,15,20,0.95)',
          borderRadius: 20,
          border: '1px solid rgba(255,255,255,0.1)',
          overflow: 'hidden',
          transform: `
            scale(${windowEntrance})
            perspective(1500px)
            rotateY(${windowRotateY}deg)
            rotateX(${(1 - windowEntrance) * 10}deg)
          `,
          opacity: windowEntrance,
          boxShadow: `
            0 50px 100px rgba(0,0,0,0.5),
            0 0 80px ${accentColor}22,
            inset 0 1px 0 rgba(255,255,255,0.1)
          `,
          marginTop: isVertical ? 60 : 30,
        }}
      >
        {/* Window header */}
        <div
          style={{
            padding: '14px 20px',
            borderBottom: '1px solid rgba(255,255,255,0.1)',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            background: 'rgba(0,0,0,0.3)',
          }}
        >
          <div style={{ display: 'flex', gap: 8 }}>
            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ff5f56' }} />
            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ffbd2e' }} />
            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#27ca3f' }} />
          </div>
          <div
            style={{
              flex: 1,
              textAlign: 'center',
              color: 'rgba(255,255,255,0.5)',
              fontSize: 13,
              fontFamily: 'monospace',
            }}
          >
            OpenAnalyst — Live Analysis
          </div>
        </div>

        {/* Window content */}
        <div
          style={{
            padding: isVertical ? 20 : 30,
            display: 'flex',
            flexDirection: isVertical ? 'column' : 'row',
            gap: 24,
          }}
        >
          {/* Terminal panel */}
          <div style={{ flex: 1 }}>
            <div
              style={{
                background: 'rgba(0,0,0,0.5)',
                borderRadius: 12,
                padding: 20,
                height: isVertical ? 180 : 220,
                fontFamily: 'monospace',
                fontSize: isVertical ? 12 : 14,
                border: '1px solid rgba(255,255,255,0.05)',
              }}
            >
              <div style={{ color: accentColor, marginBottom: 12, fontWeight: 600 }}>
                {'>'} openanalyst run analysis.py
              </div>
              <div style={{ color: 'rgba(255,255,255,0.8)', whiteSpace: 'pre-wrap', lineHeight: 1.8 }}>
                {demoText.slice(0, typedChars)}
                <span
                  style={{
                    display: 'inline-block',
                    width: 10,
                    height: 18,
                    background: accentColor,
                    marginLeft: 2,
                    opacity: frame % 30 < 15 ? 1 : 0,
                    verticalAlign: 'middle',
                  }}
                />
              </div>
            </div>
          </div>

          {/* Chart panel */}
          <div style={{ flex: 1 }}>
            <div
              style={{
                background: 'rgba(0,0,0,0.5)',
                borderRadius: 12,
                padding: 20,
                height: isVertical ? 180 : 220,
                border: '1px solid rgba(255,255,255,0.05)',
              }}
            >
              <div
                style={{
                  fontSize: 11,
                  color: 'rgba(255,255,255,0.5)',
                  marginBottom: 16,
                  textTransform: 'uppercase',
                  letterSpacing: 2,
                  fontWeight: 600,
                }}
              >
                📊 Real-time Analytics
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-end',
                  gap: 8,
                  height: isVertical ? 120 : 160,
                  paddingTop: 10,
                }}
              >
                {bars.map((h, i) => {
                  const barDelay = 50 + i * 8;
                  const barProgress = spring({
                    frame: frame - barDelay,
                    fps,
                    from: 0,
                    to: 1,
                    durationInFrames: 25,
                    config: { damping: 12 },
                  });

                  const barHeight = h * barProgress * 100;
                  const barHue = interpolate(i, [0, bars.length - 1], [190, 280]);

                  return (
                    <div
                      key={i}
                      style={{
                        flex: 1,
                        height: `${barHeight}%`,
                        background: `linear-gradient(to top, hsl(${barHue}, 80%, 50%), hsl(${barHue}, 80%, 70%))`,
                        borderRadius: 6,
                        minHeight: 4,
                        boxShadow: `0 0 20px hsl(${barHue}, 80%, 50%, 0.4)`,
                      }}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Scene: CTA
const CTAScene: React.FC<{
  frame: number;
  fps: number;
  ctaText: string;
  ctaSubtext: string;
  accentColor: string;
  width: number;
  height: number;
}> = ({ frame, fps, ctaText, ctaSubtext, accentColor, width, height }) => {
  const isVertical = height > width;

  const logoScale = spring({
    frame,
    fps,
    from: 0,
    to: 1,
    durationInFrames: 30,
    config: { damping: 10, stiffness: 80 },
  });

  const buttonEntrance = spring({
    frame: frame - 40,
    fps,
    from: 0,
    to: 1,
    durationInFrames: 25,
  });

  const buttonPulse = interpolate(frame % 50, [0, 25, 50], [1, 1.05, 1]);
  const buttonGlow = interpolate(frame % 60, [0, 30, 60], [30, 50, 30]);

  // Rotating border animation
  const borderRotation = frame * 2;

  return (
    <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', padding: 40 }}>
      {/* Background effects */}
      <div
        style={{
          position: 'absolute',
          width: 600,
          height: 600,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${accentColor}22 0%, transparent 60%)`,
          filter: 'blur(80px)',
          transform: `scale(${1 + Math.sin(frame * 0.03) * 0.1})`,
        }}
      />

      <div style={{ textAlign: 'center', zIndex: 10 }}>
        {/* Logo */}
        <div
          style={{
            transform: `scale(${logoScale})`,
            marginBottom: 30,
          }}
        >
          <AnimatedText
            text="OpenAnalyst"
            frame={frame}
            fps={fps}
            fontSize={isVertical ? 56 : 80}
            gradient={`linear-gradient(135deg, #ffffff 0%, ${accentColor} 100%)`}
            animationType="scaleIn"
            staggerDelay={3}
            fontWeight={900}
          />
        </div>

        {/* Subtext */}
        <p
          style={{
            fontSize: isVertical ? 20 : 26,
            color: 'rgba(255,255,255,0.7)',
            marginBottom: 50,
            maxWidth: 600,
            opacity: interpolate(frame, [25, 45], [0, 1], { extrapolateRight: 'clamp' }),
            transform: `translateY(${interpolate(frame, [25, 45], [20, 0], { extrapolateRight: 'clamp' })}px)`,
            lineHeight: 1.5,
          }}
        >
          {ctaSubtext}
        </p>

        {/* CTA Button with animated border */}
        <div
          style={{
            position: 'relative',
            display: 'inline-block',
            transform: `scale(${buttonEntrance * buttonPulse})`,
            opacity: buttonEntrance,
          }}
        >
          {/* Animated gradient border */}
          <div
            style={{
              position: 'absolute',
              inset: -3,
              borderRadius: 18,
              background: `conic-gradient(from ${borderRotation}deg, ${accentColor}, #8b5cf6, #ec4899, ${accentColor})`,
              filter: `blur(${buttonGlow * 0.3}px)`,
              opacity: 0.8,
            }}
          />

          <div
            style={{
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: '22px 48px',
              background: '#0a0a0a',
              borderRadius: 15,
              boxShadow: `0 0 ${buttonGlow}px ${accentColor}66`,
            }}
          >
            <span
              style={{
                fontSize: isVertical ? 20 : 24,
                fontWeight: 700,
                color: 'white',
              }}
            >
              {ctaText}
            </span>
            <span
              style={{
                fontSize: 24,
                transform: `translateX(${Math.sin(frame * 0.1) * 5}px)`,
              }}
            >
              →
            </span>
          </div>
        </div>

        {/* Website URL */}
        <div
          style={{
            marginTop: 40,
            fontSize: 18,
            color: 'rgba(255,255,255,0.4)',
            fontFamily: 'monospace',
            opacity: interpolate(frame, [50, 70], [0, 1], { extrapolateRight: 'clamp' }),
          }}
        >
          openanalyst.10x.in
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Main Component
export const OpenAnalystPromo: React.FC<OpenAnalystPromoProps> = ({
  headline,
  subheadline,
  features,
  demoText,
  ctaText,
  ctaSubtext,
  primaryColor,
  accentColor,
  backgroundColor,
  hookDuration,
  featureDuration,
  demoDuration,
  ctaDuration,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Scene timing
  const hookEnd = hookDuration;
  const featureEnd = hookEnd + featureDuration;
  const demoEnd = featureEnd + demoDuration;

  return (
    <AbsoluteFill style={{ backgroundColor }}>
      {/* Animated gradient mesh background */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `
            radial-gradient(ellipse at 20% 20%, ${accentColor}15 0%, transparent 50%),
            radial-gradient(ellipse at 80% 80%, ${accentColor}10 0%, transparent 50%),
            radial-gradient(ellipse at 50% 50%, ${accentColor}08 0%, transparent 70%)
          `,
        }}
      />

      {/* Subtle grid */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
        }}
      />

      {/* Floating particles */}
      <FloatingParticles frame={frame} color={accentColor} count={25} width={width} height={height} />

      {/* Corner brackets */}
      {['top-left', 'top-right', 'bottom-left', 'bottom-right'].map((corner) => (
        <div
          key={corner}
          style={{
            position: 'absolute',
            top: corner.includes('top') ? 25 : undefined,
            bottom: corner.includes('bottom') ? 25 : undefined,
            left: corner.includes('left') ? 25 : undefined,
            right: corner.includes('right') ? 25 : undefined,
            width: 40,
            height: 40,
            borderTop: corner.includes('top') ? `2px solid ${accentColor}44` : 'none',
            borderBottom: corner.includes('bottom') ? `2px solid ${accentColor}44` : 'none',
            borderLeft: corner.includes('left') ? `2px solid ${accentColor}44` : 'none',
            borderRight: corner.includes('right') ? `2px solid ${accentColor}44` : 'none',
          }}
        />
      ))}

      {/* Scenes */}
      <Sequence from={0} durationInFrames={hookDuration}>
        <HookScene
          frame={frame}
          fps={fps}
          headline={headline}
          subheadline={subheadline}
          accentColor={accentColor}
          width={width}
          height={height}
        />
      </Sequence>

      <Sequence from={hookEnd} durationInFrames={featureDuration}>
        <FeatureScene
          frame={frame - hookEnd}
          fps={fps}
          features={features}
          accentColor={accentColor}
          width={width}
          height={height}
        />
      </Sequence>

      <Sequence from={featureEnd} durationInFrames={demoDuration}>
        <DemoScene
          frame={frame - featureEnd}
          fps={fps}
          demoText={demoText}
          accentColor={accentColor}
          width={width}
          height={height}
        />
      </Sequence>

      <Sequence from={demoEnd} durationInFrames={ctaDuration}>
        <CTAScene
          frame={frame - demoEnd}
          fps={fps}
          ctaText={ctaText}
          ctaSubtext={ctaSubtext}
          accentColor={accentColor}
          width={width}
          height={height}
        />
      </Sequence>

      {/* 10x watermark */}
      <div
        style={{
          position: 'absolute',
          bottom: 18,
          right: 25,
          fontSize: 13,
          color: 'rgba(255,255,255,0.25)',
          fontFamily: 'monospace',
          letterSpacing: 1,
        }}
      >
        10x.in
      </div>
    </AbsoluteFill>
  );
};
