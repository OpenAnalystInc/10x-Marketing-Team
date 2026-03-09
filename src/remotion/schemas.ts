// Shared Zod schemas for Remotion composition props
// Single source of truth — used by Root.tsx, dashboard, and video-generator
//
// These schemas power the Remotion Studio right-panel props editor.
// Using z.describe() for labels, @remotion/zod-types for rich controls,
// and .min()/.max()/.step() for number sliders.

import { z } from 'zod';
import { zColor, zTextarea } from '@remotion/zod-types';

// =============================================================================
// SOCIAL MEDIA VIDEO (9:16 vertical — TikTok, Reels, Shorts)
// =============================================================================

export const socialMediaVideoSchema = z.object({
  headline: z
    .string()
    .min(1)
    .max(100)
    .describe('Headline — the main hook text shown on screen'),
  subheadline: zTextarea()
    .describe('Subheadline — supporting text below the headline'),
  cta: z
    .string()
    .min(1)
    .max(40)
    .describe('Call to Action — e.g. "Link in bio"'),
  brandColor: zColor().describe('Brand Color — primary gradient color'),
  accentColor: zColor().describe('Accent Color — secondary gradient color'),
  // Typography controls
  headlineFontSize: z.number().min(24).max(120).step(2).describe('Headline Font Size'),
  subheadlineFontSize: z.number().min(16).max(72).step(2).describe('Subheadline Font Size'),
  ctaFontSize: z.number().min(16).max(64).step(2).describe('CTA Font Size'),
  // Animation controls
  particleCount: z.number().min(0).max(50).step(1).describe('Particle Count — floating dots'),
  hookDurationFrames: z.number().min(30).max(300).step(10).describe('Hook Duration (frames)'),
  gradientAngle: z.number().min(0).max(360).step(5).describe('Gradient Angle (degrees)'),
});

// =============================================================================
// PRODUCT DEMO (16:9 landscape — YouTube, Website, LinkedIn)
// =============================================================================

export const productDemoSchema = z.object({
  productName: z
    .string()
    .min(1)
    .max(60)
    .describe('Product Name — shown in intro and outro'),
  tagline: z
    .string()
    .min(1)
    .max(120)
    .describe('Tagline — subtitle under the product name'),
  features: z
    .array(
      z.object({
        title: z.string().min(1).describe('Feature Title'),
        description: zTextarea().describe('Feature Description'),
      })
    )
    .min(1)
    .max(5)
    .describe('Features — each gets its own scene section'),
  brandColor: zColor().describe('Brand Color'),
  // Typography controls
  productNameFontSize: z.number().min(48).max(200).step(4).describe('Product Name Font Size'),
  featureTitleFontSize: z.number().min(32).max(120).step(4).describe('Feature Title Font Size'),
  // Timing controls (in seconds — multiplied by fps in component)
  introSeconds: z.number().min(2).max(15).step(1).describe('Intro Duration (seconds)'),
  featureSeconds: z.number().min(4).max(30).step(1).describe('Per-Feature Duration (seconds)'),
  outroSeconds: z.number().min(2).max(15).step(1).describe('Outro Duration (seconds)'),
  // Visual controls
  gridOpacity: z.number().min(0).max(1).step(0.05).describe('Background Grid Opacity'),
});

// =============================================================================
// AD CREATIVE (1:1 square — Facebook/Instagram feed ads)
// =============================================================================

export const adCreativeSchema = z.object({
  headline: z
    .string()
    .min(1)
    .max(80)
    .describe('Headline — attention-grabbing hook'),
  benefit: zTextarea().describe('Benefit — the value proposition'),
  cta: z
    .string()
    .min(1)
    .max(40)
    .describe('CTA Button Text — e.g. "Start Free Trial"'),
  urgency: z
    .string()
    .min(1)
    .max(60)
    .describe('Urgency Badge — e.g. "Limited time offer"'),
  brandColor: zColor().describe('Brand Color'),
  accentColor: zColor().describe('Accent Color'),
  // Typography controls
  headlineFontSize: z.number().min(24).max(96).step(2).describe('Headline Font Size'),
  benefitFontSize: z.number().min(24).max(80).step(2).describe('Benefit Text Font Size'),
  ctaFontSize: z.number().min(24).max(80).step(2).describe('CTA Font Size'),
  // Timing controls (in seconds)
  hookSeconds: z.number().min(2).max(15).step(1).describe('Hook Scene Duration (seconds)'),
  benefitSeconds: z.number().min(4).max(20).step(1).describe('Benefit Scene Duration (seconds)'),
  ctaStartSeconds: z.number().min(10).max(50).step(1).describe('CTA Scene Start (seconds)'),
});

// =============================================================================
// TRANSITION SHOWCASE (demonstrates @remotion/transitions)
// =============================================================================

export const transitionShowcaseSchema = z.object({
  scenes: z
    .array(
      z.object({
        title: z.string().min(1).describe('Scene Title'),
        subtitle: z.string().describe('Scene Subtitle'),
        backgroundColor: zColor().describe('Scene Background Color'),
      })
    )
    .min(2)
    .max(6)
    .describe('Scenes — each scene transitions to the next'),
  transitionType: z
    .enum(['slide', 'fade', 'wipe', 'flip'])
    .describe('Transition Type — animation between scenes'),
  sceneDurationFrames: z.number().min(30).max(200).step(5).describe('Scene Duration (frames)'),
  transitionDurationFrames: z.number().min(5).max(60).step(5).describe('Transition Duration (frames)'),
  titleFontSize: z.number().min(32).max(120).step(4).describe('Title Font Size'),
});

// =============================================================================
// SHAPES DEMO (demonstrates @remotion/shapes)
// =============================================================================

export const shapesDemoSchema = z.object({
  title: z.string().min(1).describe('Title — displayed at the top'),
  shapes: z
    .array(z.enum(['rect', 'circle', 'triangle', 'star', 'polygon']))
    .min(1)
    .max(6)
    .describe('Shapes — which shapes to display'),
  brandColor: zColor().describe('Brand Color'),
  titleFontSize: z.number().min(24).max(96).step(4).describe('Title Font Size'),
  shapeSize: z.number().min(40).max(200).step(10).describe('Shape Size (px)'),
  shapeGap: z.number().min(20).max(160).step(10).describe('Gap Between Shapes (px)'),
});

// =============================================================================
// B-ROLL LIBRARY - Reusable visual backgrounds for AI Automation Marketing
// =============================================================================

// Data Flow Network - Neural network / AI processing visualization
export const dataFlowNetworkSchema = z.object({
  primaryColor: zColor().describe('Primary Color — nodes and connections'),
  secondaryColor: zColor().describe('Secondary Color — accent highlights'),
  backgroundColor: zColor().describe('Background Color'),
  nodeCount: z.number().min(5).max(30).step(1).describe('Node Count — network nodes'),
  connectionDensity: z.number().min(0.5).max(3).step(0.1).describe('Connection Density — links per node'),
  flowSpeed: z.number().min(0.5).max(3).step(0.1).describe('Flow Speed — data particle speed'),
  glowIntensity: z.number().min(0).max(1).step(0.1).describe('Glow Intensity — node glow effect'),
  pulseEnabled: z.boolean().describe('Pulse Enabled — breathing animation'),
});

// Floating Dashboard - Glassmorphism UI cards
export const floatingDashboardSchema = z.object({
  primaryColor: zColor().describe('Primary Color — card accents'),
  accentColor: zColor().describe('Accent Color — highlights'),
  backgroundColor: zColor().describe('Background Color'),
  cardCount: z.number().min(3).max(9).step(1).describe('Card Count — dashboard cards'),
  floatAmplitude: z.number().min(0).max(30).step(1).describe('Float Amplitude — hover movement'),
  rotationAmount: z.number().min(0).max(10).step(0.5).describe('Rotation Amount — card tilt'),
  perspectiveDepth: z.number().min(500).max(2000).step(100).describe('Perspective Depth — 3D effect'),
  showGlow: z.boolean().describe('Show Glow — card glow effect'),
});

// Gradient Waves - Flowing abstract gradients
export const gradientWavesSchema = z.object({
  color1: zColor().describe('Color 1 — top gradient'),
  color2: zColor().describe('Color 2 — middle gradient'),
  color3: zColor().describe('Color 3 — bottom gradient'),
  waveCount: z.number().min(2).max(8).step(1).describe('Wave Count — number of waves'),
  waveSpeed: z.number().min(0.5).max(3).step(0.1).describe('Wave Speed — animation speed'),
  waveAmplitude: z.number().min(20).max(150).step(5).describe('Wave Amplitude — wave height'),
  noiseIntensity: z.number().min(0).max(2).step(0.1).describe('Noise Intensity — organic movement'),
  blurAmount: z.number().min(0).max(20).step(1).describe('Blur Amount — softness'),
});

// Particle Burst - Explosion/implosion particle effects
export const particleBurstSchema = z.object({
  primaryColor: zColor().describe('Primary Color — main particles'),
  secondaryColor: zColor().describe('Secondary Color — accent particles'),
  backgroundColor: zColor().describe('Background Color'),
  particleCount: z.number().min(20).max(150).step(5).describe('Particle Count'),
  burstMode: z.enum(['explode', 'implode', 'pulse', 'orbit']).describe('Burst Mode — animation type'),
  burstIntensity: z.number().min(0.5).max(2).step(0.1).describe('Burst Intensity — animation speed'),
  trailLength: z.number().min(0).max(10).step(1).describe('Trail Length — particle trails'),
  centerGlow: z.boolean().describe('Center Glow — glowing core'),
  rotationSpeed: z.number().min(0).max(5).step(0.5).describe('Rotation Speed — orbital spin'),
});

// Tech Grid - Sci-fi matrix/grid background
export const techGridSchema = z.object({
  primaryColor: zColor().describe('Primary Color — grid lines'),
  accentColor: zColor().describe('Accent Color — highlights'),
  backgroundColor: zColor().describe('Background Color'),
  gridSize: z.number().min(20).max(100).step(5).describe('Grid Size — cell size in pixels'),
  perspectiveAngle: z.number().min(0).max(60).step(5).describe('Perspective Angle — 3D tilt'),
  scanlineEnabled: z.boolean().describe('Scanline Enabled — moving scan effect'),
  scanlineSpeed: z.number().min(1).max(5).step(0.5).describe('Scanline Speed'),
  nodeHighlights: z.number().min(0).max(20).step(1).describe('Node Highlights — glowing intersections'),
  pulseWave: z.boolean().describe('Pulse Wave — expanding ring effect'),
});

// Stats Counter - Animated number statistics
export const statsCounterSchema = z.object({
  primaryColor: zColor().describe('Primary Color — numbers'),
  accentColor: zColor().describe('Accent Color — gradient end'),
  backgroundColor: zColor().describe('Background Color'),
  stats: z
    .array(
      z.object({
        value: z.string().describe('Value — e.g. "10x", "90%", "500+"'),
        label: z.string().describe('Label — description text'),
      })
    )
    .min(1)
    .max(6)
    .describe('Stats — values to animate'),
  layout: z.enum(['horizontal', 'vertical', 'grid', 'circular']).describe('Layout — arrangement'),
  animationStyle: z.enum(['countUp', 'spring', 'typewriter', 'flip']).describe('Animation Style'),
  showDecorations: z.boolean().describe('Show Decorations — background elements'),
  glowEnabled: z.boolean().describe('Glow Enabled — number glow effect'),
});

// Code Rain - Matrix-style falling code effect
export const codeRainSchema = z.object({
  primaryColor: zColor().describe('Primary Color — text color'),
  backgroundColor: zColor().describe('Background Color'),
  columnCount: z.number().min(10).max(60).step(1).describe('Column Count — number of falling streams'),
  fallSpeed: z.number().min(1).max(10).step(0.5).describe('Fall Speed — how fast characters fall'),
  characterSet: z.enum(['binary', 'matrix', 'code', 'hex', 'ai']).describe('Character Set — type of characters'),
  glowIntensity: z.number().min(0).max(1).step(0.1).describe('Glow Intensity — text glow effect'),
  fadeLength: z.number().min(3).max(15).step(1).describe('Fade Length — trail fade distance'),
});

// Circuit Board - Animated circuit paths with data flow
export const circuitBoardSchema = z.object({
  primaryColor: zColor().describe('Primary Color — circuit lines'),
  accentColor: zColor().describe('Accent Color — data signals'),
  backgroundColor: zColor().describe('Background Color'),
  pathCount: z.number().min(5).max(25).step(1).describe('Path Count — number of circuits'),
  nodeSize: z.number().min(3).max(12).step(1).describe('Node Size — connection point size'),
  animationSpeed: z.number().min(0.5).max(3).step(0.1).describe('Animation Speed'),
  glowEnabled: z.boolean().describe('Glow Enabled — node glow effect'),
  pulseNodes: z.boolean().describe('Pulse Nodes — breathing animation'),
});

// Glowing Orbs - Abstract floating orbs with connections
export const glowingOrbsSchema = z.object({
  color1: zColor().describe('Color 1 — first orb color'),
  color2: zColor().describe('Color 2 — second orb color'),
  color3: zColor().describe('Color 3 — third orb color'),
  backgroundColor: zColor().describe('Background Color'),
  orbCount: z.number().min(3).max(15).step(1).describe('Orb Count'),
  orbSize: z.number().min(20).max(80).step(5).describe('Orb Size — base size in pixels'),
  floatAmplitude: z.number().min(10).max(50).step(5).describe('Float Amplitude — movement range'),
  connectionOpacity: z.number().min(0).max(1).step(0.1).describe('Connection Opacity — line visibility'),
  blurAmount: z.number().min(5).max(30).step(1).describe('Blur Amount — glow softness'),
});

// AI Loader - Processing/loading animations
export const aiLoaderSchema = z.object({
  primaryColor: zColor().describe('Primary Color — main loader color'),
  secondaryColor: zColor().describe('Secondary Color — accent highlights'),
  backgroundColor: zColor().describe('Background Color'),
  loaderStyle: z.enum(['brain', 'neural', 'pulse', 'orbit', 'dna']).describe('Loader Style — animation type'),
  size: z.number().min(100).max(400).step(20).describe('Size — loader size in pixels'),
  speed: z.number().min(0.5).max(3).step(0.1).describe('Speed — animation speed'),
  showText: z.boolean().describe('Show Text — display loading text'),
  textContent: z.string().max(30).describe('Text Content — loading message'),
});

// Waveform Pulse - Audio/signal visualization
export const waveformPulseSchema = z.object({
  primaryColor: zColor().describe('Primary Color — waveform bars'),
  secondaryColor: zColor().describe('Secondary Color — accent bars'),
  backgroundColor: zColor().describe('Background Color'),
  barCount: z.number().min(20).max(100).step(5).describe('Bar Count — number of bars'),
  waveformStyle: z.enum(['audio', 'spectrum', 'heartbeat', 'sine', 'random']).describe('Waveform Style'),
  animationSpeed: z.number().min(0.5).max(3).step(0.1).describe('Animation Speed'),
  mirrorEnabled: z.boolean().describe('Mirror Enabled — reflect waveform'),
  glowIntensity: z.number().min(0).max(1).step(0.1).describe('Glow Intensity'),
});

// =============================================================================
// OPENANALYST PROMO VIDEO
// =============================================================================

export const openAnalystPromoSchema = z.object({
  headline: z.string().min(1).max(60).describe('Headline — main hook text'),
  subheadline: z.string().min(1).max(120).describe('Subheadline — supporting text'),
  features: z
    .array(
      z.object({
        icon: z.string().describe('Icon emoji'),
        title: z.string().describe('Feature title'),
        description: z.string().describe('Feature description'),
      })
    )
    .min(1)
    .max(4)
    .describe('Features — key selling points'),
  demoText: zTextarea().describe('Demo Text — terminal output animation'),
  ctaText: z.string().min(1).max(30).describe('CTA Button Text'),
  ctaSubtext: z.string().min(1).max(100).describe('CTA Subtext'),
  primaryColor: zColor().describe('Primary Color'),
  accentColor: zColor().describe('Accent Color — brand highlight'),
  backgroundColor: zColor().describe('Background Color'),
  hookDuration: z.number().min(30).max(300).step(10).describe('Hook Duration (frames)'),
  featureDuration: z.number().min(60).max(600).step(10).describe('Feature Duration (frames)'),
  demoDuration: z.number().min(60).max(600).step(10).describe('Demo Duration (frames)'),
  ctaDuration: z.number().min(30).max(300).step(10).describe('CTA Duration (frames)'),
});

// =============================================================================
// INFERRED TYPES
// =============================================================================

export type SocialMediaVideoProps = z.infer<typeof socialMediaVideoSchema>;
export type ProductDemoProps = z.infer<typeof productDemoSchema>;
export type AdCreativeProps = z.infer<typeof adCreativeSchema>;
export type TransitionShowcaseProps = z.infer<typeof transitionShowcaseSchema>;
export type ShapesDemoProps = z.infer<typeof shapesDemoSchema>;
export type OpenAnalystPromoProps = z.infer<typeof openAnalystPromoSchema>;

// B-Roll Types
export type DataFlowNetworkProps = z.infer<typeof dataFlowNetworkSchema>;
export type FloatingDashboardProps = z.infer<typeof floatingDashboardSchema>;
export type GradientWavesProps = z.infer<typeof gradientWavesSchema>;
export type ParticleBurstProps = z.infer<typeof particleBurstSchema>;
export type TechGridProps = z.infer<typeof techGridSchema>;
export type StatsCounterProps = z.infer<typeof statsCounterSchema>;

// New B-Roll Types
export type CodeRainProps = z.infer<typeof codeRainSchema>;
export type CircuitBoardProps = z.infer<typeof circuitBoardSchema>;
export type GlowingOrbsProps = z.infer<typeof glowingOrbsSchema>;
export type AILoaderProps = z.infer<typeof aiLoaderSchema>;
export type WaveformPulseProps = z.infer<typeof waveformPulseSchema>;
