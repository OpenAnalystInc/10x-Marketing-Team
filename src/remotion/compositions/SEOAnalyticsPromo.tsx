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

// ============================================================================
// SEO ANALYTICS PROMO - 15 Second Instagram Video (9:16)
// Clean White Minimal Style - Production Quality
// ============================================================================

// Colors
const BACKGROUND = '#fafafa';
const TEXT_BLACK = '#000000';
const TEXT_GRAY = '#6b7280';
const PURPLE = '#9333ea';
const GREEN = '#22c55e';
const CARD_BG = 'rgba(255, 255, 255, 0.9)';
const CARD_SHADOW = '0 20px 60px rgba(0, 0, 0, 0.08), 0 8px 20px rgba(0, 0, 0, 0.04)';
const CARD_BORDER = 'rgba(0, 0, 0, 0.06)';

// ============================================================================
// SCENE 1: THE HOOK (0-45 frames / 1.5 seconds)
// "Traffic" + "Dropped" slide in, snap together → "Traffic Dropped Now What?"
// ============================================================================
const HookScene: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  // "Traffic" slides from left
  const trafficX = interpolate(frame, [0, 18], [-400, 0], {
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // "Dropped" slides from right
  const droppedX = interpolate(frame, [0, 18], [400, 0], {
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // Snap together effect
  const snapProgress = spring({
    frame: frame - 22,
    fps,
    from: 0,
    to: 1,
    durationInFrames: 12,
    config: { damping: 8, stiffness: 200 },
  });

  const showFullSentence = frame > 22;

  // "Now What?" appears
  const nowWhatOpacity = interpolate(frame, [28, 35], [0, 1], { extrapolateRight: 'clamp' });
  const nowWhatY = interpolate(frame, [28, 38], [30, 0], {
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.back(2)),
  });

  return (
    <AbsoluteFill
      style={{
        background: BACKGROUND,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 50,
      }}
    >
      <div style={{ textAlign: 'center' }}>
        {!showFullSentence ? (
          // Split words sliding in
          <div style={{ display: 'flex', justifyContent: 'center', gap: 20 }}>
            <span
              style={{
                fontSize: 72,
                fontWeight: 800,
                color: TEXT_BLACK,
                transform: `translateX(${trafficX}px)`,
                fontFamily: 'system-ui, -apple-system, sans-serif',
                letterSpacing: '-0.03em',
              }}
            >
              Traffic
            </span>
            <span
              style={{
                fontSize: 72,
                fontWeight: 800,
                color: TEXT_BLACK,
                transform: `translateX(${droppedX}px)`,
                fontFamily: 'system-ui, -apple-system, sans-serif',
                letterSpacing: '-0.03em',
              }}
            >
              Dropped
            </span>
          </div>
        ) : (
          // Full sentence with "Now What?"
          <div>
            <div
              style={{
                fontSize: 68,
                fontWeight: 800,
                color: TEXT_BLACK,
                transform: `scale(${0.95 + snapProgress * 0.05})`,
                fontFamily: 'system-ui, -apple-system, sans-serif',
                letterSpacing: '-0.03em',
                lineHeight: 1.1,
              }}
            >
              Traffic Dropped
            </div>
            <div
              style={{
                fontSize: 72,
                fontWeight: 800,
                color: PURPLE,
                marginTop: 10,
                opacity: nowWhatOpacity,
                transform: `translateY(${nowWhatY}px)`,
                fontFamily: 'system-ui, -apple-system, sans-serif',
                letterSpacing: '-0.03em',
              }}
            >
              Now What?
            </div>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 2: THE UNLOCK (45-120 frames / 2.5 seconds)
// Glassmorphism card, cursor clicks "Unlock Skill", card shrinks to left
// ============================================================================
const UnlockScene: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  // Card entrance
  const cardEntrance = spring({
    frame,
    fps,
    from: 0,
    to: 1,
    durationInFrames: 18,
    config: { damping: 12, stiffness: 120 },
  });

  // Card position - starts center, moves to left after unlock
  const isUnlocked = frame > 45;
  const cardX = interpolate(frame, [50, 70], [0, -350], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const cardScale = interpolate(frame, [50, 70], [1, 0.55], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Cursor animation
  const cursorVisible = frame > 20 && frame < 50;
  const cursorX = interpolate(frame, [20, 38], [800, 540], {
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const cursorY = interpolate(frame, [20, 38], [600, 1280], {
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // Button click effect
  const buttonClicked = frame > 40;
  const buttonScale = buttonClicked
    ? spring({ frame: frame - 40, fps, from: 0.9, to: 1, durationInFrames: 10 })
    : 1;

  // Chat interface fades in
  const chatOpacity = interpolate(frame, [55, 70], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill
      style={{
        background: BACKGROUND,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 40,
      }}
    >
      {/* Main Card */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '45%',
          transform: `translate(-50%, -50%) translateX(${cardX}px) scale(${cardEntrance * cardScale})`,
          width: 420,
          background: CARD_BG,
          backdropFilter: 'blur(20px)',
          borderRadius: 28,
          border: `1px solid ${CARD_BORDER}`,
          boxShadow: CARD_SHADOW,
          padding: 32,
          opacity: cardEntrance,
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 16,
              background: `linear-gradient(135deg, ${PURPLE}, #7c3aed)`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 28,
              boxShadow: `0 8px 24px ${PURPLE}33`,
            }}
          >
            📊
          </div>
          <div>
            <div style={{ fontSize: 24, fontWeight: 700, color: TEXT_BLACK }}>
              SEO Analytics
            </div>
            <div style={{ fontSize: 14, color: TEXT_GRAY }}>
              Bundled Skill
            </div>
          </div>
        </div>

        {/* Body */}
        <p
          style={{
            fontSize: 16,
            color: TEXT_GRAY,
            lineHeight: 1.6,
            marginBottom: 24,
          }}
        >
          Complete SEO workflow: keyword research, content briefs, on-page optimization...
        </p>

        {/* Button */}
        <button
          style={{
            width: '100%',
            padding: '18px 24px',
            fontSize: 18,
            fontWeight: 700,
            color: 'white',
            background: buttonClicked
              ? `linear-gradient(135deg, ${GREEN}, #16a34a)`
              : `linear-gradient(135deg, ${PURPLE}, #7c3aed)`,
            border: 'none',
            borderRadius: 14,
            cursor: 'pointer',
            transform: `scale(${buttonScale})`,
            boxShadow: buttonClicked
              ? `0 8px 24px ${GREEN}33`
              : `0 8px 24px ${PURPLE}33`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 10,
          }}
        >
          {buttonClicked ? (
            <>
              <span>✓</span>
              <span>Unlocked</span>
            </>
          ) : (
            <>
              <span>Unlock Skill</span>
              <span>→</span>
            </>
          )}
        </button>
      </div>

      {/* Cursor */}
      {cursorVisible && (
        <div
          style={{
            position: 'absolute',
            left: cursorX,
            top: cursorY,
            zIndex: 100,
            filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))',
            transform: frame > 38 && frame < 43 ? 'scale(0.9)' : 'scale(1)',
          }}
        >
          <svg width="32" height="32" viewBox="0 0 24 24" fill={TEXT_BLACK}>
            <path d="M4 4l16 8-7 2-2 7z" />
          </svg>
        </div>
      )}

      {/* Chat Interface (fades in) */}
      <div
        style={{
          position: 'absolute',
          right: 40,
          top: 200,
          bottom: 200,
          width: 500,
          opacity: chatOpacity,
        }}
      >
        {/* Chat header */}
        <div
          style={{
            background: 'white',
            borderRadius: 20,
            padding: 24,
            boxShadow: CARD_SHADOW,
            marginBottom: 20,
          }}
        >
          <div style={{ fontSize: 18, color: TEXT_BLACK, fontWeight: 500 }}>
            Hi there! How can I help?
          </div>
        </div>

        {/* Chat input */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            background: 'white',
            borderRadius: 16,
            padding: '16px 20px',
            boxShadow: CARD_SHADOW,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <div
            style={{
              flex: 1,
              fontSize: 16,
              color: TEXT_GRAY,
            }}
          >
            Ask anything...
          </div>
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 10,
              background: PURPLE,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: 16,
            }}
          >
            ↑
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 3: THE FIRST QUERY (120-270 frames / 5 seconds)
// Type query, show report with 94% confidence
// ============================================================================
const QueryScene: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const query = "Why did organic traffic drop?";

  // Typing animation
  const typedChars = Math.floor(interpolate(frame, [10, 50], [0, query.length], {
    extrapolateRight: 'clamp',
  }));
  const displayQuery = query.slice(0, typedChars);
  const showCursor = frame < 55;
  const cursorBlink = frame % 16 < 8;

  // Report appears
  const showReport = frame > 55;
  const reportEntrance = spring({
    frame: frame - 55,
    fps,
    from: 0,
    to: 1,
    durationInFrames: 20,
    config: { damping: 14 },
  });

  // Report scroll
  const reportScroll = interpolate(frame, [70, 140], [0, 200], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // 94% slam
  const show94 = frame > 100;
  const scoreSlam = spring({
    frame: frame - 100,
    fps,
    from: 2.5,
    to: 1,
    durationInFrames: 10,
    config: { damping: 6, stiffness: 300 },
  });
  const scoreShake = show94 && frame < 112
    ? Math.sin((frame - 100) * 4) * interpolate(frame, [100, 112], [6, 0], { extrapolateRight: 'clamp' })
    : 0;

  return (
    <AbsoluteFill
      style={{
        background: BACKGROUND,
        padding: 40,
      }}
    >
      {/* Chat input with typing */}
      <div
        style={{
          position: 'absolute',
          top: 100,
          left: 40,
          right: 40,
        }}
      >
        <div
          style={{
            background: 'white',
            borderRadius: 20,
            padding: '20px 24px',
            boxShadow: CARD_SHADOW,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <span style={{ fontSize: 20 }}>🔍</span>
          <div style={{ flex: 1 }}>
            <span
              style={{
                fontSize: 20,
                color: TEXT_BLACK,
                fontWeight: 500,
              }}
            >
              {displayQuery}
            </span>
            {showCursor && (
              <span
                style={{
                  display: 'inline-block',
                  width: 3,
                  height: 24,
                  background: PURPLE,
                  marginLeft: 2,
                  opacity: cursorBlink ? 1 : 0,
                  verticalAlign: 'middle',
                }}
              />
            )}
          </div>
        </div>
      </div>

      {/* Report */}
      {showReport && (
        <div
          style={{
            position: 'absolute',
            top: 200,
            left: 40,
            right: 40,
            bottom: 100,
            opacity: reportEntrance,
            transform: `translateY(${(1 - reportEntrance) * 40}px)`,
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              background: 'white',
              borderRadius: 24,
              padding: 28,
              boxShadow: CARD_SHADOW,
              transform: `translateY(-${reportScroll}px)`,
            }}
          >
            {/* Report header */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                marginBottom: 24,
                paddingBottom: 20,
                borderBottom: '1px solid #e5e7eb',
              }}
            >
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 12,
                  background: `linear-gradient(135deg, ${PURPLE}, #7c3aed)`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 22,
                }}
              >
                📋
              </div>
              <div>
                <div style={{ fontSize: 20, fontWeight: 700, color: TEXT_BLACK }}>
                  Diagnostic Report
                </div>
                <div style={{ fontSize: 13, color: TEXT_GRAY }}>
                  Systematic Analysis Complete
                </div>
              </div>
            </div>

            {/* Sections */}
            {[
              { num: '1', title: 'Traffic & Revenue Impact', desc: 'Quantified business impact analysis' },
              { num: '2', title: 'Systematic Diagnosis Framework', desc: 'Root cause identification' },
            ].map((section, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  gap: 16,
                  marginBottom: 20,
                  opacity: interpolate(frame, [70 + i * 10, 80 + i * 10], [0, 1], {
                    extrapolateRight: 'clamp',
                  }),
                }}
              >
                <div
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: 8,
                    background: `${PURPLE}15`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 14,
                    fontWeight: 700,
                    color: PURPLE,
                    flexShrink: 0,
                  }}
                >
                  {section.num}
                </div>
                <div>
                  <div style={{ fontSize: 17, fontWeight: 600, color: TEXT_BLACK }}>
                    {section.title}
                  </div>
                  <div style={{ fontSize: 14, color: TEXT_GRAY }}>
                    {section.desc}
                  </div>
                </div>
              </div>
            ))}

            {/* 94% Confidence Score - SLAM */}
            {show94 && (
              <div
                style={{
                  marginTop: 24,
                  background: `linear-gradient(135deg, ${PURPLE}08, ${PURPLE}15)`,
                  borderRadius: 20,
                  padding: 28,
                  textAlign: 'center',
                  border: `2px solid ${PURPLE}20`,
                  transform: `scale(${scoreSlam}) translateX(${scoreShake}px)`,
                  boxShadow: `0 10px 40px ${PURPLE}15`,
                }}
              >
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 600,
                    color: TEXT_GRAY,
                    textTransform: 'uppercase',
                    letterSpacing: 2,
                    marginBottom: 10,
                  }}
                >
                  Root-cause Confidence Score
                </div>
                <div
                  style={{
                    fontSize: 88,
                    fontWeight: 900,
                    color: PURPLE,
                    letterSpacing: '-0.03em',
                    lineHeight: 1,
                  }}
                >
                  94%
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 4: THE STRATEGIC INSIGHT (270-375 frames / 3.5 seconds)
// Second query, insightful text scrolls up
// ============================================================================
const InsightScene: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const query = "Why do revenue pages lose traffic first?";

  // Typing animation
  const typedChars = Math.floor(interpolate(frame, [5, 40], [0, query.length], {
    extrapolateRight: 'clamp',
  }));
  const displayQuery = query.slice(0, typedChars);
  const showCursor = frame < 45;
  const cursorBlink = frame % 16 < 8;

  // Insight text appears
  const showInsight = frame > 45;
  const insightEntrance = spring({
    frame: frame - 45,
    fps,
    from: 0,
    to: 1,
    durationInFrames: 20,
    config: { damping: 14 },
  });

  // Slow scroll for impact
  const insightScroll = interpolate(frame, [55, 100], [0, 80], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.quad),
  });

  return (
    <AbsoluteFill
      style={{
        background: BACKGROUND,
        padding: 40,
      }}
    >
      {/* Chat input with typing */}
      <div
        style={{
          position: 'absolute',
          top: 100,
          left: 40,
          right: 40,
        }}
      >
        <div
          style={{
            background: 'white',
            borderRadius: 20,
            padding: '20px 24px',
            boxShadow: CARD_SHADOW,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <span style={{ fontSize: 20 }}>💡</span>
          <div style={{ flex: 1 }}>
            <span
              style={{
                fontSize: 19,
                color: TEXT_BLACK,
                fontWeight: 500,
              }}
            >
              {displayQuery}
            </span>
            {showCursor && (
              <span
                style={{
                  display: 'inline-block',
                  width: 3,
                  height: 22,
                  background: PURPLE,
                  marginLeft: 2,
                  opacity: cursorBlink ? 1 : 0,
                  verticalAlign: 'middle',
                }}
              />
            )}
          </div>
        </div>
      </div>

      {/* Insight Response */}
      {showInsight && (
        <div
          style={{
            position: 'absolute',
            top: 220,
            left: 40,
            right: 40,
            bottom: 100,
            opacity: insightEntrance,
            transform: `translateY(${(1 - insightEntrance) * 30}px)`,
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              background: 'white',
              borderRadius: 24,
              padding: 28,
              boxShadow: CARD_SHADOW,
              transform: `translateY(-${insightScroll}px)`,
            }}
          >
            {/* Header */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                marginBottom: 20,
              }}
            >
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 10,
                  background: `linear-gradient(135deg, ${PURPLE}, #7c3aed)`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 18,
                }}
              >
                🧠
              </div>
              <div style={{ fontSize: 17, fontWeight: 600, color: TEXT_BLACK }}>
                Strategic Insight
              </div>
            </div>

            {/* Insight text */}
            <div
              style={{
                fontSize: 22,
                fontWeight: 500,
                color: TEXT_BLACK,
                lineHeight: 1.6,
                marginBottom: 24,
              }}
            >
              Early SEO failures rarely appear as sudden crashes.
            </div>

            {/* Highlighted quote */}
            <div
              style={{
                background: `linear-gradient(135deg, ${PURPLE}10, ${PURPLE}05)`,
                borderLeft: `4px solid ${PURPLE}`,
                borderRadius: 12,
                padding: 20,
              }}
            >
              <div
                style={{
                  fontSize: 19,
                  fontWeight: 500,
                  color: TEXT_BLACK,
                  lineHeight: 1.6,
                  fontStyle: 'italic',
                }}
              >
                "They emerge as small, statistically subtle deviations that compound over time..."
              </div>
            </div>

            {/* Conclusion */}
            <div
              style={{
                marginTop: 24,
                fontSize: 20,
                fontWeight: 700,
                color: PURPLE,
              }}
            >
              Revenue pages lose traffic first.
            </div>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 5: THE OUTRO (375-450 frames / 2.5 seconds)
// "This is not a tool" → "This is an SEO Analytics skill"
// ============================================================================
const OutroScene: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  // Line 1: "This is not a tool"
  const line1Opacity = interpolate(frame, [5, 15, 35, 42], [0, 1, 1, 0], {
    extrapolateRight: 'clamp',
  });
  const line1Scale = interpolate(frame, [5, 20], [0.95, 1], { extrapolateRight: 'clamp' });

  // Line 2: "This is an SEO Analytics skill"
  const showLine2 = frame > 40;
  const line2Entrance = spring({
    frame: frame - 40,
    fps,
    from: 0,
    to: 1,
    durationInFrames: 18,
    config: { damping: 12 },
  });

  // Logo
  const logoOpacity = interpolate(frame, [60, 72], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill
      style={{
        background: BACKGROUND,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 50,
      }}
    >
      {/* Line 1 */}
      <div
        style={{
          position: 'absolute',
          opacity: line1Opacity,
          transform: `scale(${line1Scale})`,
        }}
      >
        <div
          style={{
            fontSize: 32,
            fontWeight: 500,
            color: TEXT_GRAY,
            fontFamily: 'system-ui, -apple-system, sans-serif',
          }}
        >
          This is not a tool
        </div>
      </div>

      {/* Line 2 */}
      {showLine2 && (
        <div
          style={{
            textAlign: 'center',
            opacity: line2Entrance,
            transform: `scale(${0.9 + line2Entrance * 0.1})`,
          }}
        >
          <div
            style={{
              fontSize: 28,
              fontWeight: 500,
              color: TEXT_GRAY,
              marginBottom: 10,
            }}
          >
            This is an
          </div>
          <div
            style={{
              fontSize: 56,
              fontWeight: 800,
              color: PURPLE,
              fontFamily: 'system-ui, -apple-system, sans-serif',
              letterSpacing: '-0.02em',
              lineHeight: 1.2,
            }}
          >
            SEO Analytics
          </div>
          <div
            style={{
              fontSize: 56,
              fontWeight: 800,
              color: TEXT_BLACK,
              fontFamily: 'system-ui, -apple-system, sans-serif',
              letterSpacing: '-0.02em',
            }}
          >
            skill
          </div>
        </div>
      )}

      {/* Logo */}
      <div
        style={{
          position: 'absolute',
          bottom: 120,
          opacity: logoOpacity,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 10,
        }}
      >
        <div
          style={{
            width: 52,
            height: 52,
            borderRadius: 14,
            background: `linear-gradient(135deg, ${PURPLE}, #7c3aed)`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 20,
            fontWeight: 800,
            color: 'white',
            boxShadow: `0 8px 24px ${PURPLE}33`,
          }}
        >
          10x
        </div>
        <div style={{ fontSize: 14, color: TEXT_GRAY, fontWeight: 500 }}>
          10x.in
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// MAIN COMPONENT - 15 seconds (450 frames at 30fps)
// ============================================================================
export const SEOAnalyticsPromo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Scene timing (15 seconds = 450 frames)
  // Scene 1 (Hook): 0-45 (1.5s)
  // Scene 2 (Unlock): 45-120 (2.5s)
  // Scene 3 (Query): 120-270 (5s)
  // Scene 4 (Insight): 270-375 (3.5s)
  // Scene 5 (Outro): 375-450 (2.5s)

  return (
    <AbsoluteFill style={{ background: BACKGROUND }}>
      <Sequence from={0} durationInFrames={45}>
        <HookScene frame={frame} fps={fps} />
      </Sequence>

      <Sequence from={45} durationInFrames={75}>
        <UnlockScene frame={frame - 45} fps={fps} />
      </Sequence>

      <Sequence from={120} durationInFrames={150}>
        <QueryScene frame={frame - 120} fps={fps} />
      </Sequence>

      <Sequence from={270} durationInFrames={105}>
        <InsightScene frame={frame - 270} fps={fps} />
      </Sequence>

      <Sequence from={375} durationInFrames={75}>
        <OutroScene frame={frame - 375} fps={fps} />
      </Sequence>
    </AbsoluteFill>
  );
};
