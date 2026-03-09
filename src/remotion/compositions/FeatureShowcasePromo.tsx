import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Easing,
  Sequence,
} from 'remotion';

// =============================================================================
// 10x.in FEATURE SHOWCASE PROMO
// 30 seconds | 16:9 Landscape | Clean Minimal Style
// Focus: 710+ Skills Marketplace & Tool Agnosticism
// =============================================================================

// Scene timings (30 seconds = 900 frames at 30fps)
const SCENE_1_HOOK = { start: 0, duration: 150 }; // 0-5 sec - Hook
const SCENE_2_SKILLS = { start: 150, duration: 210 }; // 5-12 sec - Skills Marketplace
const SCENE_3_AGNOSTIC = { start: 360, duration: 180 }; // 12-18 sec - Tool Agnostic
const SCENE_4_VIBE = { start: 540, duration: 180 }; // 18-24 sec - Vibe Marketing
const SCENE_5_CTA = { start: 720, duration: 180 }; // 24-30 sec - CTA

// Colors
const COLORS = {
  background: '#fafafa',
  text: '#000000',
  textMuted: '#4a4a4a',
  purple: '#9333ea',
  purpleLight: '#a855f7',
  success: '#22c55e',
  gray: '#e5e5e5',
};

// =============================================================================
// SCENE 1: HOOK - "Most AI Tools Are Generic / 10x.in Is Different"
// =============================================================================
const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // "Most AI Tools Are Generic" enters
  const genericEnter = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 100, mass: 1 },
  });

  // Strike-through animation
  const strikeProgress = interpolate(
    frame,
    [60, 90],
    [0, 100],
    { extrapolateRight: 'clamp' }
  );

  // "10x.in Is Different" enters after strike
  const differentEnter = spring({
    frame: frame - 75,
    fps,
    config: { damping: 12, stiffness: 80, mass: 1.2 },
  });

  // Fade out entire scene
  const sceneOpacity = interpolate(
    frame,
    [130, 150],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        opacity: sceneOpacity,
      }}
    >
      <div style={{ textAlign: 'center' }}>
        {/* First line - gets struck through */}
        <div
          style={{
            position: 'relative',
            display: 'inline-block',
            opacity: genericEnter,
            transform: `translateY(${interpolate(genericEnter, [0, 1], [60, 0])}px)`,
          }}
        >
          <p
            style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 72,
              fontWeight: 500,
              color: frame > 60 ? COLORS.textMuted : COLORS.text,
              margin: 0,
              letterSpacing: '-0.02em',
              transition: 'color 0.3s',
            }}
          >
            Most AI Tools Are Generic
          </p>
          {/* Strike-through line */}
          <div
            style={{
              position: 'absolute',
              top: '55%',
              left: 0,
              height: 6,
              backgroundColor: COLORS.purple,
              width: `${strikeProgress}%`,
              borderRadius: 3,
            }}
          />
        </div>

        {/* Second line - "10x.in Is Different" */}
        {frame > 70 && (
          <p
            style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 96,
              fontWeight: 700,
              color: COLORS.text,
              margin: 0,
              marginTop: 40,
              letterSpacing: '-0.03em',
              opacity: Math.max(0, differentEnter),
              transform: `translateY(${interpolate(Math.max(0, differentEnter), [0, 1], [80, 0])}px) scale(${interpolate(Math.max(0, differentEnter), [0, 1], [0.8, 1])})`,
            }}
          >
            <span style={{ color: COLORS.purple }}>10x.in</span> Is Different
          </p>
        )}
      </div>
    </AbsoluteFill>
  );
};

// =============================================================================
// SCENE 2: SKILLS MARKETPLACE - "710+ Pre-Built Skills"
// =============================================================================
const Scene2Skills: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Main number animation
  const numberEnter = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 60, mass: 1.5 },
  });

  // Count up animation for 710
  const countValue = Math.floor(interpolate(
    frame,
    [0, 90],
    [0, 710],
    { extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) }
  ));

  // Subtitle enters
  const subtitleEnter = spring({
    frame: frame - 30,
    fps,
    config: { damping: 15, stiffness: 100, mass: 1 },
  });

  // Category pills
  const categories = [
    { name: 'Brainstorming', delay: 60 },
    { name: 'Strategy', delay: 75 },
    { name: 'Content Creation', delay: 90 },
    { name: 'SEO', delay: 105 },
    { name: 'Research', delay: 120 },
  ];

  // Scene transition
  const sceneOpacity = interpolate(
    frame,
    [0, 20, 190, 210],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        opacity: sceneOpacity,
      }}
    >
      <div style={{ textAlign: 'center' }}>
        {/* Big number */}
        <div
          style={{
            opacity: numberEnter,
            transform: `scale(${interpolate(numberEnter, [0, 1], [0.5, 1])})`,
          }}
        >
          <p
            style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 200,
              fontWeight: 800,
              color: COLORS.purple,
              margin: 0,
              letterSpacing: '-0.04em',
              lineHeight: 1,
            }}
          >
            {countValue}+
          </p>
        </div>

        {/* Subtitle */}
        <p
          style={{
            fontFamily: 'Inter, system-ui, sans-serif',
            fontSize: 64,
            fontWeight: 600,
            color: COLORS.text,
            margin: 0,
            marginTop: 20,
            letterSpacing: '-0.02em',
            opacity: Math.max(0, subtitleEnter),
            transform: `translateY(${interpolate(Math.max(0, subtitleEnter), [0, 1], [40, 0])}px)`,
          }}
        >
          Pre-Built AI Skills
        </p>

        {/* Category pills */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: 20,
            marginTop: 60,
            flexWrap: 'wrap',
            maxWidth: 1200,
          }}
        >
          {categories.map((cat, i) => {
            const pillEnter = spring({
              frame: frame - cat.delay,
              fps,
              config: { damping: 12, stiffness: 120, mass: 0.8 },
            });
            return (
              <div
                key={cat.name}
                style={{
                  padding: '20px 40px',
                  backgroundColor: COLORS.gray,
                  borderRadius: 50,
                  opacity: Math.max(0, pillEnter),
                  transform: `translateY(${interpolate(Math.max(0, pillEnter), [0, 1], [30, 0])}px) scale(${interpolate(Math.max(0, pillEnter), [0, 1], [0.8, 1])})`,
                }}
              >
                <span
                  style={{
                    fontFamily: 'Inter, system-ui, sans-serif',
                    fontSize: 32,
                    fontWeight: 500,
                    color: COLORS.text,
                  }}
                >
                  {cat.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// =============================================================================
// SCENE 3: TOOL AGNOSTIC - "Works With Your Favorite AI"
// =============================================================================
const Scene3Agnostic: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Title enter
  const titleEnter = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 100, mass: 1 },
  });

  // AI platform cards
  const platforms = [
    { name: 'Claude', icon: '🧠', delay: 40 },
    { name: 'ChatGPT', icon: '💬', delay: 60 },
    { name: 'Gemini', icon: '✨', delay: 80 },
  ];

  // "No Lock-In" badge
  const badgeEnter = spring({
    frame: frame - 100,
    fps,
    config: { damping: 10, stiffness: 150, mass: 0.6 },
  });

  // Scene transition
  const sceneOpacity = interpolate(
    frame,
    [0, 20, 160, 180],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        opacity: sceneOpacity,
      }}
    >
      <div style={{ textAlign: 'center' }}>
        {/* Title */}
        <p
          style={{
            fontFamily: 'Inter, system-ui, sans-serif',
            fontSize: 72,
            fontWeight: 700,
            color: COLORS.text,
            margin: 0,
            letterSpacing: '-0.02em',
            opacity: titleEnter,
            transform: `translateY(${interpolate(titleEnter, [0, 1], [50, 0])}px)`,
          }}
        >
          Works With <span style={{ color: COLORS.purple }}>Your Favorite AI</span>
        </p>

        {/* Platform cards */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: 50,
            marginTop: 80,
          }}
        >
          {platforms.map((platform) => {
            const cardEnter = spring({
              frame: frame - platform.delay,
              fps,
              config: { damping: 12, stiffness: 100, mass: 1 },
            });
            return (
              <div
                key={platform.name}
                style={{
                  width: 280,
                  height: 200,
                  backgroundColor: '#ffffff',
                  borderRadius: 24,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  alignItems: 'center',
                  boxShadow: '0 8px 40px rgba(0,0,0,0.08)',
                  border: '2px solid #e5e5e5',
                  opacity: Math.max(0, cardEnter),
                  transform: `translateY(${interpolate(Math.max(0, cardEnter), [0, 1], [60, 0])}px) scale(${interpolate(Math.max(0, cardEnter), [0, 1], [0.8, 1])})`,
                }}
              >
                <span style={{ fontSize: 64, marginBottom: 16 }}>{platform.icon}</span>
                <span
                  style={{
                    fontFamily: 'Inter, system-ui, sans-serif',
                    fontSize: 36,
                    fontWeight: 600,
                    color: COLORS.text,
                  }}
                >
                  {platform.name}
                </span>
              </div>
            );
          })}
        </div>

        {/* No Lock-In badge */}
        {frame > 95 && (
          <div
            style={{
              marginTop: 60,
              opacity: Math.max(0, badgeEnter),
              transform: `scale(${interpolate(Math.max(0, badgeEnter), [0, 1], [0.5, 1])})`,
            }}
          >
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 12,
                padding: '16px 32px',
                backgroundColor: COLORS.success,
                borderRadius: 50,
              }}
            >
              <span style={{ fontSize: 28 }}>✓</span>
              <span
                style={{
                  fontFamily: 'Inter, system-ui, sans-serif',
                  fontSize: 28,
                  fontWeight: 600,
                  color: '#ffffff',
                }}
              >
                No Lock-In
              </span>
            </div>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

// =============================================================================
// SCENE 4: VIBE MARKETING - "Shape the Feeling People Remember"
// =============================================================================
const Scene4Vibe: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // "Vibe Marketing" title - letter by letter spring
  const title = 'Vibe Marketing';
  const titleLetters = title.split('');

  // Tagline enter
  const taglineEnter = spring({
    frame: frame - 60,
    fps,
    config: { damping: 15, stiffness: 80, mass: 1.2 },
  });

  // Subtitle points
  const points = [
    { text: 'Emotional Resonance', delay: 90 },
    { text: 'Cultural Intelligence', delay: 110 },
    { text: 'Human-AI Collaboration', delay: 130 },
  ];

  // Scene transition
  const sceneOpacity = interpolate(
    frame,
    [0, 20, 160, 180],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        opacity: sceneOpacity,
      }}
    >
      <div style={{ textAlign: 'center' }}>
        {/* Vibe Marketing - letter by letter */}
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          {titleLetters.map((letter, i) => {
            const letterSpring = spring({
              frame: frame - i * 3,
              fps,
              config: { damping: 10, stiffness: 150, mass: 0.5 },
            });
            return (
              <span
                key={i}
                style={{
                  fontFamily: 'Inter, system-ui, sans-serif',
                  fontSize: 120,
                  fontWeight: 800,
                  color: i < 4 ? COLORS.purple : COLORS.text, // "Vibe" in purple
                  letterSpacing: '-0.03em',
                  display: 'inline-block',
                  opacity: Math.max(0, letterSpring),
                  transform: `translateY(${interpolate(Math.max(0, letterSpring), [0, 1], [-80, 0])}px)`,
                }}
              >
                {letter === ' ' ? '\u00A0' : letter}
              </span>
            );
          })}
        </div>

        {/* Tagline */}
        <p
          style={{
            fontFamily: 'Inter, system-ui, sans-serif',
            fontSize: 48,
            fontWeight: 500,
            color: COLORS.textMuted,
            margin: 0,
            marginTop: 40,
            letterSpacing: '-0.01em',
            opacity: Math.max(0, taglineEnter),
            transform: `translateY(${interpolate(Math.max(0, taglineEnter), [0, 1], [40, 0])}px)`,
          }}
        >
          "Shape the feeling people remember"
        </p>

        {/* Feature points */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: 60,
            marginTop: 80,
          }}
        >
          {points.map((point) => {
            const pointEnter = spring({
              frame: frame - point.delay,
              fps,
              config: { damping: 12, stiffness: 100, mass: 0.8 },
            });
            return (
              <div
                key={point.text}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 16,
                  opacity: Math.max(0, pointEnter),
                  transform: `translateX(${interpolate(Math.max(0, pointEnter), [0, 1], [-30, 0])}px)`,
                }}
              >
                <div
                  style={{
                    width: 16,
                    height: 16,
                    backgroundColor: COLORS.purple,
                    borderRadius: '50%',
                  }}
                />
                <span
                  style={{
                    fontFamily: 'Inter, system-ui, sans-serif',
                    fontSize: 32,
                    fontWeight: 500,
                    color: COLORS.text,
                  }}
                >
                  {point.text}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// =============================================================================
// SCENE 5: CTA - "Start Free Today"
// =============================================================================
const Scene5CTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Logo/brand enter
  const logoEnter = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 80, mass: 1.2 },
  });

  // CTA text enter
  const ctaEnter = spring({
    frame: frame - 40,
    fps,
    config: { damping: 15, stiffness: 100, mass: 1 },
  });

  // Button pulse
  const buttonPulse = interpolate(
    Math.sin(frame * 0.1),
    [-1, 1],
    [1, 1.05]
  );

  // Subtext enter
  const subtextEnter = spring({
    frame: frame - 70,
    fps,
    config: { damping: 15, stiffness: 100, mass: 0.8 },
  });

  // Scene fade in
  const sceneOpacity = interpolate(
    frame,
    [0, 20],
    [0, 1],
    { extrapolateRight: 'clamp' }
  );

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        opacity: sceneOpacity,
      }}
    >
      <div style={{ textAlign: 'center' }}>
        {/* 10x.in Logo */}
        <div
          style={{
            opacity: logoEnter,
            transform: `scale(${interpolate(logoEnter, [0, 1], [0.5, 1])})`,
          }}
        >
          <p
            style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 100,
              fontWeight: 800,
              color: COLORS.purple,
              margin: 0,
              letterSpacing: '-0.04em',
            }}
          >
            10x.in
          </p>
        </div>

        {/* CTA */}
        <p
          style={{
            fontFamily: 'Inter, system-ui, sans-serif',
            fontSize: 56,
            fontWeight: 600,
            color: COLORS.text,
            margin: 0,
            marginTop: 40,
            letterSpacing: '-0.02em',
            opacity: Math.max(0, ctaEnter),
            transform: `translateY(${interpolate(Math.max(0, ctaEnter), [0, 1], [40, 0])}px)`,
          }}
        >
          710+ Skills. One Platform.
        </p>

        {/* Button */}
        <div
          style={{
            marginTop: 50,
            opacity: Math.max(0, ctaEnter),
            transform: `scale(${frame > 60 ? buttonPulse : interpolate(Math.max(0, ctaEnter), [0, 1], [0.8, 1])})`,
          }}
        >
          <div
            style={{
              display: 'inline-block',
              padding: '24px 64px',
              backgroundColor: COLORS.purple,
              borderRadius: 16,
              boxShadow: '0 8px 30px rgba(147, 51, 234, 0.4)',
            }}
          >
            <span
              style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: 36,
                fontWeight: 700,
                color: '#ffffff',
              }}
            >
              Start Free Today
            </span>
          </div>
        </div>

        {/* Subtext */}
        <p
          style={{
            fontFamily: 'Inter, system-ui, sans-serif',
            fontSize: 28,
            fontWeight: 400,
            color: COLORS.textMuted,
            margin: 0,
            marginTop: 30,
            opacity: Math.max(0, subtextEnter),
          }}
        >
          13 Free Skills Included
        </p>
      </div>
    </AbsoluteFill>
  );
};

// =============================================================================
// MAIN COMPOSITION
// =============================================================================
export const FeatureShowcasePromo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.background }}>
      {/* Scene 1: Hook */}
      <Sequence from={SCENE_1_HOOK.start} durationInFrames={SCENE_1_HOOK.duration}>
        <Scene1Hook />
      </Sequence>

      {/* Scene 2: Skills Marketplace */}
      <Sequence from={SCENE_2_SKILLS.start} durationInFrames={SCENE_2_SKILLS.duration}>
        <Scene2Skills />
      </Sequence>

      {/* Scene 3: Tool Agnostic */}
      <Sequence from={SCENE_3_AGNOSTIC.start} durationInFrames={SCENE_3_AGNOSTIC.duration}>
        <Scene3Agnostic />
      </Sequence>

      {/* Scene 4: Vibe Marketing */}
      <Sequence from={SCENE_4_VIBE.start} durationInFrames={SCENE_4_VIBE.duration}>
        <Scene4Vibe />
      </Sequence>

      {/* Scene 5: CTA */}
      <Sequence from={SCENE_5_CTA.start} durationInFrames={SCENE_5_CTA.duration}>
        <Scene5CTA />
      </Sequence>
    </AbsoluteFill>
  );
};
