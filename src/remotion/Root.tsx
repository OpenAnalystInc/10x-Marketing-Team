import React from 'react';
import { Composition, Folder } from 'remotion';
import { SocialMediaVideo } from './compositions/SocialMediaVideo';
import { ProductDemo } from './compositions/ProductDemo';
import { AdCreative } from './compositions/AdCreative';
import { TransitionShowcase } from './compositions/TransitionShowcase';
import { ShapesDemo } from './compositions/ShapesDemo';
import { OpenAnalystPromo } from './compositions/OpenAnalystPromo';
import { SEOAnalyticsPromo } from './compositions/SEOAnalyticsPromo';
import { FeatureShowcasePromo } from './compositions/FeatureShowcasePromo';
// B-Roll Library
import {
  DataFlowNetwork,
  FloatingDashboard,
  GradientWaves,
  ParticleBurst,
  TechGrid,
  StatsCounter,
  CodeRain,
  CircuitBoard,
  GlowingOrbs,
  AILoader,
  WaveformPulse,
} from './compositions/broll';
import {
  socialMediaVideoSchema,
  productDemoSchema,
  adCreativeSchema,
  transitionShowcaseSchema,
  shapesDemoSchema,
  openAnalystPromoSchema,
  // B-Roll Schemas
  dataFlowNetworkSchema,
  floatingDashboardSchema,
  gradientWavesSchema,
  particleBurstSchema,
  techGridSchema,
  statsCounterSchema,
  codeRainSchema,
  circuitBoardSchema,
  glowingOrbsSchema,
  aiLoaderSchema,
  waveformPulseSchema,
} from './schemas';

// =============================================================================
// ROOT COMPONENT - All compositions registered here
// All defaultProps are inlined so Remotion Studio can save edits back to code.
// =============================================================================

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* ============================================ */}
      {/* MAIN COMPOSITIONS - Production Ready */}
      {/* ============================================ */}

      {/* Social Media Videos - 9:16 Vertical (TikTok, Reels, Shorts) */}
      <Composition
        id="SocialMediaVideo"
        component={SocialMediaVideo}
        schema={socialMediaVideoSchema}
        durationInFrames={450}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{
          headline: 'This Product Changed Everything',
          subheadline: "Here's what happened...",
          cta: 'Link in bio',
          brandColor: '#0ea5e9',
          accentColor: '#d946ef',
          headlineFontSize: 72,
          subheadlineFontSize: 36,
          ctaFontSize: 32,
          particleCount: 20,
          hookDurationFrames: 150,
          gradientAngle: 135,
        }}
      />

      {/* Product Demo - 16:9 Landscape */}
      <Composition
        id="ProductDemo"
        component={ProductDemo}
        schema={productDemoSchema}
        durationInFrames={1800}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          productName: '10x Marketing',
          tagline: 'Create Videos 10x Faster',
          features: [
            { title: 'AI-Powered', description: 'Claude writes your scripts' },
            { title: 'Templates', description: '100+ ready-to-use designs' },
            { title: 'Export', description: '4K quality in any format' },
          ],
          brandColor: '#0ea5e9',
          productNameFontSize: 120,
          featureTitleFontSize: 72,
          introSeconds: 6,
          featureSeconds: 12,
          outroSeconds: 6,
          gridOpacity: 0.3,
        }}
      />

      {/* Ad Creative - 1:1 Square */}
      <Composition
        id="AdCreative"
        component={AdCreative}
        schema={adCreativeSchema}
        durationInFrames={900}
        fps={30}
        width={1080}
        height={1080}
        defaultProps={{
          headline: 'Stop Wasting Time on Video Editing',
          benefit: 'Create professional videos in minutes',
          cta: 'Start Free Trial',
          urgency: 'Limited time offer',
          brandColor: '#0ea5e9',
          accentColor: '#d946ef',
          headlineFontSize: 64,
          benefitFontSize: 48,
          ctaFontSize: 48,
          hookSeconds: 6,
          benefitSeconds: 12,
          ctaStartSeconds: 20,
        }}
      />

      {/* ============================================ */}
      {/* PROMO VIDEOS - Product/Tool Showcases */}
      {/* ============================================ */}

      <Folder name="PromoVideos">
        {/* OpenAnalyst Promo - 16:9 Landscape */}
        <Composition
          id="OpenAnalyst-Promo"
          component={OpenAnalystPromo}
          schema={openAnalystPromoSchema}
          durationInFrames={600}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            headline: 'Meet OpenAnalyst',
            subheadline: 'AI-Powered Data Analysis at Your Fingertips',
            features: [
              { icon: '🧠', title: 'AI Analysis', description: 'Advanced machine learning models analyze your data instantly' },
              { icon: '📊', title: 'Smart Insights', description: 'Get actionable insights without complex queries' },
              { icon: '⚡', title: 'Lightning Fast', description: 'Process millions of data points in seconds' },
            ],
            demoText: 'Analyzing dataset...\n✓ 1.2M rows processed\n✓ 47 patterns detected\n✓ 12 anomalies found\n✓ Report generated\n\nAnalysis complete in 2.3s',
            ctaText: 'Get Started Free',
            ctaSubtext: 'Transform your data workflow with intelligent automation',
            primaryColor: '#ffffff',
            accentColor: '#0ea5e9',
            backgroundColor: '#0a0a0a',
            hookDuration: 120,
            featureDuration: 180,
            demoDuration: 180,
            ctaDuration: 120,
          }}
        />

        {/* OpenAnalyst Promo - 9:16 Vertical (Reels/TikTok) */}
        <Composition
          id="OpenAnalyst-Promo-Vertical"
          component={OpenAnalystPromo}
          schema={openAnalystPromoSchema}
          durationInFrames={450}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{
            headline: 'OpenAnalyst',
            subheadline: 'AI Data Analysis in Seconds',
            features: [
              { icon: '🧠', title: 'AI Analysis', description: 'ML-powered instant analysis' },
              { icon: '📊', title: 'Smart Insights', description: 'Actionable insights instantly' },
              { icon: '⚡', title: 'Lightning Fast', description: 'Millions of rows in seconds' },
            ],
            demoText: '> Analyzing...\n✓ 1.2M rows\n✓ 47 patterns\n✓ Complete!',
            ctaText: 'Try Free',
            ctaSubtext: 'Transform your data workflow',
            primaryColor: '#ffffff',
            accentColor: '#0ea5e9',
            backgroundColor: '#0a0a0a',
            hookDuration: 90,
            featureDuration: 150,
            demoDuration: 120,
            ctaDuration: 90,
          }}
        />

        {/* OpenAnalyst Promo - 1:1 Square */}
        <Composition
          id="OpenAnalyst-Promo-Square"
          component={OpenAnalystPromo}
          schema={openAnalystPromoSchema}
          durationInFrames={450}
          fps={30}
          width={1080}
          height={1080}
          defaultProps={{
            headline: 'OpenAnalyst',
            subheadline: 'AI-Powered Data Analysis',
            features: [
              { icon: '🧠', title: 'AI Analysis', description: 'Instant ML-powered analysis' },
              { icon: '📊', title: 'Insights', description: 'Get actionable insights' },
            ],
            demoText: '> Analyzing data...\n✓ Processing complete\n✓ Insights ready',
            ctaText: 'Get Started',
            ctaSubtext: 'Intelligent data automation',
            primaryColor: '#ffffff',
            accentColor: '#0ea5e9',
            backgroundColor: '#0a0a0a',
            hookDuration: 90,
            featureDuration: 150,
            demoDuration: 120,
            ctaDuration: 90,
          }}
        />
        {/* SEO Analytics Promo - 15 Second Instagram Video */}
        <Composition
          id="SEOAnalytics-Promo-Instagram"
          component={SEOAnalyticsPromo}
          durationInFrames={450}
          fps={30}
          width={1080}
          height={1920}
        />

        {/* Feature Showcase Promo - 30 Second Landscape Video */}
        <Composition
          id="Feature-Showcase-Promo"
          component={FeatureShowcasePromo}
          durationInFrames={900}
          fps={30}
          width={1920}
          height={1080}
        />
      </Folder>

      {/* ============================================ */}
      {/* STUDIO DEMOS - Showcase Remotion Features */}
      {/* ============================================ */}

      <Folder name="StudioFeatures">
        {/* Transition Showcase - Demonstrates @remotion/transitions */}
        <Composition
          id="TransitionShowcase"
          component={TransitionShowcase}
          schema={transitionShowcaseSchema}
          durationInFrames={300}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            scenes: [
              {
                title: 'Scene 1',
                subtitle: 'Introduction',
                backgroundColor: '#0ea5e9',
              },
              {
                title: 'Scene 2',
                subtitle: 'Features',
                backgroundColor: '#8b5cf6',
              },
              {
                title: 'Scene 3',
                subtitle: 'Call to Action',
                backgroundColor: '#ec4899',
              },
            ],
            transitionType: 'slide',
            sceneDurationFrames: 80,
            transitionDurationFrames: 20,
            titleFontSize: 80,
          }}
        />

        {/* Shapes Demo - Demonstrates @remotion/shapes */}
        <Composition
          id="ShapesDemo"
          component={ShapesDemo}
          schema={shapesDemoSchema}
          durationInFrames={300}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            title: 'Animated Shapes',
            shapes: ['rect', 'circle', 'triangle', 'star', 'polygon'],
            brandColor: '#0ea5e9',
            titleFontSize: 64,
            shapeSize: 120,
            shapeGap: 80,
          }}
        />
      </Folder>

      {/* ============================================ */}
      {/* B-ROLL LIBRARY - Reusable Visual Backgrounds */}
      {/* ============================================ */}

      <Folder name="BRollLibrary">
        {/* -------- DATA FLOW NETWORK -------- */}
        {/* Neural network / AI processing visualization */}
        <Folder name="DataFlow">
          <Composition
            id="DataFlow-Vertical"
            component={DataFlowNetwork}
            schema={dataFlowNetworkSchema}
            durationInFrames={150}
            fps={30}
            width={1080}
            height={1920}
            defaultProps={{
              primaryColor: '#0ea5e9',
              secondaryColor: '#8b5cf6',
              backgroundColor: '#0f172a',
              nodeCount: 12,
              connectionDensity: 1.5,
              flowSpeed: 1,
              glowIntensity: 0.6,
              pulseEnabled: true,
            }}
          />
          <Composition
            id="DataFlow-Square"
            component={DataFlowNetwork}
            schema={dataFlowNetworkSchema}
            durationInFrames={150}
            fps={30}
            width={1080}
            height={1080}
            defaultProps={{
              primaryColor: '#0ea5e9',
              secondaryColor: '#8b5cf6',
              backgroundColor: '#0f172a',
              nodeCount: 10,
              connectionDensity: 1.5,
              flowSpeed: 1,
              glowIntensity: 0.6,
              pulseEnabled: true,
            }}
          />
          <Composition
            id="DataFlow-Landscape"
            component={DataFlowNetwork}
            schema={dataFlowNetworkSchema}
            durationInFrames={150}
            fps={30}
            width={1920}
            height={1080}
            defaultProps={{
              primaryColor: '#0ea5e9',
              secondaryColor: '#8b5cf6',
              backgroundColor: '#0f172a',
              nodeCount: 15,
              connectionDensity: 1.5,
              flowSpeed: 1,
              glowIntensity: 0.6,
              pulseEnabled: true,
            }}
          />
        </Folder>

        {/* -------- FLOATING DASHBOARD -------- */}
        {/* Glassmorphism UI cards - great for "results" scenes */}
        <Folder name="Dashboard">
          <Composition
            id="Dashboard-Vertical"
            component={FloatingDashboard}
            schema={floatingDashboardSchema}
            durationInFrames={150}
            fps={30}
            width={1080}
            height={1920}
            defaultProps={{
              primaryColor: '#0ea5e9',
              accentColor: '#22c55e',
              backgroundColor: '#0f172a',
              cardCount: 6,
              floatAmplitude: 15,
              rotationAmount: 3,
              perspectiveDepth: 1000,
              showGlow: true,
            }}
          />
          <Composition
            id="Dashboard-Square"
            component={FloatingDashboard}
            schema={floatingDashboardSchema}
            durationInFrames={150}
            fps={30}
            width={1080}
            height={1080}
            defaultProps={{
              primaryColor: '#0ea5e9',
              accentColor: '#22c55e',
              backgroundColor: '#0f172a',
              cardCount: 4,
              floatAmplitude: 15,
              rotationAmount: 3,
              perspectiveDepth: 1000,
              showGlow: true,
            }}
          />
          <Composition
            id="Dashboard-Landscape"
            component={FloatingDashboard}
            schema={floatingDashboardSchema}
            durationInFrames={150}
            fps={30}
            width={1920}
            height={1080}
            defaultProps={{
              primaryColor: '#0ea5e9',
              accentColor: '#22c55e',
              backgroundColor: '#0f172a',
              cardCount: 6,
              floatAmplitude: 15,
              rotationAmount: 3,
              perspectiveDepth: 1000,
              showGlow: true,
            }}
          />
        </Folder>

        {/* -------- GRADIENT WAVES -------- */}
        {/* Flowing abstract gradients - universal filler */}
        <Folder name="Waves">
          <Composition
            id="Waves-Vertical"
            component={GradientWaves}
            schema={gradientWavesSchema}
            durationInFrames={150}
            fps={30}
            width={1080}
            height={1920}
            defaultProps={{
              color1: '#0ea5e9',
              color2: '#8b5cf6',
              color3: '#ec4899',
              waveCount: 5,
              waveSpeed: 1,
              waveAmplitude: 80,
              noiseIntensity: 0.5,
              blurAmount: 5,
            }}
          />
          <Composition
            id="Waves-Square"
            component={GradientWaves}
            schema={gradientWavesSchema}
            durationInFrames={150}
            fps={30}
            width={1080}
            height={1080}
            defaultProps={{
              color1: '#0ea5e9',
              color2: '#8b5cf6',
              color3: '#ec4899',
              waveCount: 4,
              waveSpeed: 1,
              waveAmplitude: 60,
              noiseIntensity: 0.5,
              blurAmount: 5,
            }}
          />
          <Composition
            id="Waves-Landscape"
            component={GradientWaves}
            schema={gradientWavesSchema}
            durationInFrames={150}
            fps={30}
            width={1920}
            height={1080}
            defaultProps={{
              color1: '#0ea5e9',
              color2: '#8b5cf6',
              color3: '#ec4899',
              waveCount: 5,
              waveSpeed: 1,
              waveAmplitude: 100,
              noiseIntensity: 0.5,
              blurAmount: 5,
            }}
          />
        </Folder>

        {/* -------- PARTICLE BURST -------- */}
        {/* Explosion/convergence effects - great for transitions */}
        <Folder name="Particles">
          <Composition
            id="Particles-Explode-Vertical"
            component={ParticleBurst}
            schema={particleBurstSchema}
            durationInFrames={150}
            fps={30}
            width={1080}
            height={1920}
            defaultProps={{
              primaryColor: '#0ea5e9',
              secondaryColor: '#f59e0b',
              backgroundColor: '#0f172a',
              particleCount: 80,
              burstMode: 'explode',
              burstIntensity: 1,
              trailLength: 5,
              centerGlow: true,
              rotationSpeed: 1,
            }}
          />
          <Composition
            id="Particles-Pulse-Square"
            component={ParticleBurst}
            schema={particleBurstSchema}
            durationInFrames={150}
            fps={30}
            width={1080}
            height={1080}
            defaultProps={{
              primaryColor: '#0ea5e9',
              secondaryColor: '#f59e0b',
              backgroundColor: '#0f172a',
              particleCount: 60,
              burstMode: 'pulse',
              burstIntensity: 1,
              trailLength: 3,
              centerGlow: true,
              rotationSpeed: 1,
            }}
          />
          <Composition
            id="Particles-Orbit-Landscape"
            component={ParticleBurst}
            schema={particleBurstSchema}
            durationInFrames={150}
            fps={30}
            width={1920}
            height={1080}
            defaultProps={{
              primaryColor: '#0ea5e9',
              secondaryColor: '#f59e0b',
              backgroundColor: '#0f172a',
              particleCount: 100,
              burstMode: 'orbit',
              burstIntensity: 1,
              trailLength: 0,
              centerGlow: true,
              rotationSpeed: 2,
            }}
          />
        </Folder>

        {/* -------- TECH GRID -------- */}
        {/* Sci-fi matrix background - AI/tech feel */}
        <Folder name="TechGrid">
          <Composition
            id="TechGrid-Vertical"
            component={TechGrid}
            schema={techGridSchema}
            durationInFrames={150}
            fps={30}
            width={1080}
            height={1920}
            defaultProps={{
              primaryColor: '#0ea5e9',
              accentColor: '#22c55e',
              backgroundColor: '#0a0a0a',
              gridSize: 40,
              perspectiveAngle: 45,
              scanlineEnabled: true,
              scanlineSpeed: 2,
              nodeHighlights: 8,
              pulseWave: true,
            }}
          />
          <Composition
            id="TechGrid-Square"
            component={TechGrid}
            schema={techGridSchema}
            durationInFrames={150}
            fps={30}
            width={1080}
            height={1080}
            defaultProps={{
              primaryColor: '#0ea5e9',
              accentColor: '#22c55e',
              backgroundColor: '#0a0a0a',
              gridSize: 50,
              perspectiveAngle: 30,
              scanlineEnabled: true,
              scanlineSpeed: 2,
              nodeHighlights: 6,
              pulseWave: true,
            }}
          />
          <Composition
            id="TechGrid-Landscape"
            component={TechGrid}
            schema={techGridSchema}
            durationInFrames={150}
            fps={30}
            width={1920}
            height={1080}
            defaultProps={{
              primaryColor: '#0ea5e9',
              accentColor: '#22c55e',
              backgroundColor: '#0a0a0a',
              gridSize: 60,
              perspectiveAngle: 50,
              scanlineEnabled: true,
              scanlineSpeed: 2,
              nodeHighlights: 10,
              pulseWave: true,
            }}
          />
        </Folder>

        {/* -------- STATS COUNTER -------- */}
        {/* Animated statistics - "10x faster", "90% saved" etc */}
        <Folder name="Stats">
          <Composition
            id="Stats-Vertical"
            component={StatsCounter}
            schema={statsCounterSchema}
            durationInFrames={150}
            fps={30}
            width={1080}
            height={1920}
            defaultProps={{
              primaryColor: '#0ea5e9',
              accentColor: '#8b5cf6',
              backgroundColor: '#0f172a',
              stats: [
                { value: '10x', label: 'Faster' },
                { value: '90%', label: 'Time Saved' },
                { value: '24/7', label: 'Automation' },
              ],
              layout: 'vertical',
              animationStyle: 'countUp',
              showDecorations: true,
              glowEnabled: true,
            }}
          />
          <Composition
            id="Stats-Square"
            component={StatsCounter}
            schema={statsCounterSchema}
            durationInFrames={150}
            fps={30}
            width={1080}
            height={1080}
            defaultProps={{
              primaryColor: '#0ea5e9',
              accentColor: '#8b5cf6',
              backgroundColor: '#0f172a',
              stats: [
                { value: '500+', label: 'Hours Saved' },
                { value: '10x', label: 'ROI' },
                { value: '99%', label: 'Accuracy' },
                { value: '0', label: 'Manual Work' },
              ],
              layout: 'grid',
              animationStyle: 'spring',
              showDecorations: true,
              glowEnabled: true,
            }}
          />
          <Composition
            id="Stats-Landscape"
            component={StatsCounter}
            schema={statsCounterSchema}
            durationInFrames={150}
            fps={30}
            width={1920}
            height={1080}
            defaultProps={{
              primaryColor: '#0ea5e9',
              accentColor: '#8b5cf6',
              backgroundColor: '#0f172a',
              stats: [
                { value: '10x', label: 'Faster Workflows' },
                { value: '90%', label: 'Cost Reduction' },
                { value: '500+', label: 'Tasks Automated' },
              ],
              layout: 'horizontal',
              animationStyle: 'countUp',
              showDecorations: true,
              glowEnabled: true,
            }}
          />
        </Folder>

        {/* -------- CODE RAIN -------- */}
        {/* Matrix-style falling code effect */}
        <Folder name="CodeRain">
          <Composition
            id="CodeRain-Vertical"
            component={CodeRain}
            schema={codeRainSchema}
            durationInFrames={150}
            fps={30}
            width={1080}
            height={1920}
            defaultProps={{
              primaryColor: '#22c55e',
              backgroundColor: '#0a0a0a',
              columnCount: 25,
              fallSpeed: 4,
              characterSet: 'matrix',
              glowIntensity: 0.6,
              fadeLength: 8,
            }}
          />
          <Composition
            id="CodeRain-Square"
            component={CodeRain}
            schema={codeRainSchema}
            durationInFrames={150}
            fps={30}
            width={1080}
            height={1080}
            defaultProps={{
              primaryColor: '#0ea5e9',
              backgroundColor: '#0a0a0a',
              columnCount: 30,
              fallSpeed: 3,
              characterSet: 'binary',
              glowIntensity: 0.5,
              fadeLength: 6,
            }}
          />
          <Composition
            id="CodeRain-Landscape"
            component={CodeRain}
            schema={codeRainSchema}
            durationInFrames={150}
            fps={30}
            width={1920}
            height={1080}
            defaultProps={{
              primaryColor: '#22c55e',
              backgroundColor: '#0a0a0a',
              columnCount: 50,
              fallSpeed: 4,
              characterSet: 'ai',
              glowIntensity: 0.6,
              fadeLength: 10,
            }}
          />
        </Folder>

        {/* -------- CIRCUIT BOARD -------- */}
        {/* Animated circuit paths with data flow */}
        <Folder name="Circuit">
          <Composition
            id="Circuit-Vertical"
            component={CircuitBoard}
            schema={circuitBoardSchema}
            durationInFrames={150}
            fps={30}
            width={1080}
            height={1920}
            defaultProps={{
              primaryColor: '#0ea5e9',
              accentColor: '#f59e0b',
              backgroundColor: '#0f172a',
              pathCount: 12,
              nodeSize: 6,
              animationSpeed: 1,
              glowEnabled: true,
              pulseNodes: true,
            }}
          />
          <Composition
            id="Circuit-Square"
            component={CircuitBoard}
            schema={circuitBoardSchema}
            durationInFrames={150}
            fps={30}
            width={1080}
            height={1080}
            defaultProps={{
              primaryColor: '#0ea5e9',
              accentColor: '#f59e0b',
              backgroundColor: '#0f172a',
              pathCount: 10,
              nodeSize: 5,
              animationSpeed: 1,
              glowEnabled: true,
              pulseNodes: true,
            }}
          />
          <Composition
            id="Circuit-Landscape"
            component={CircuitBoard}
            schema={circuitBoardSchema}
            durationInFrames={150}
            fps={30}
            width={1920}
            height={1080}
            defaultProps={{
              primaryColor: '#0ea5e9',
              accentColor: '#f59e0b',
              backgroundColor: '#0f172a',
              pathCount: 15,
              nodeSize: 6,
              animationSpeed: 1,
              glowEnabled: true,
              pulseNodes: true,
            }}
          />
        </Folder>

        {/* -------- GLOWING ORBS -------- */}
        {/* Abstract floating orbs with connections */}
        <Folder name="Orbs">
          <Composition
            id="Orbs-Vertical"
            component={GlowingOrbs}
            schema={glowingOrbsSchema}
            durationInFrames={150}
            fps={30}
            width={1080}
            height={1920}
            defaultProps={{
              color1: '#0ea5e9',
              color2: '#8b5cf6',
              color3: '#ec4899',
              backgroundColor: '#0f172a',
              orbCount: 8,
              orbSize: 50,
              floatAmplitude: 30,
              connectionOpacity: 0.4,
              blurAmount: 15,
            }}
          />
          <Composition
            id="Orbs-Square"
            component={GlowingOrbs}
            schema={glowingOrbsSchema}
            durationInFrames={150}
            fps={30}
            width={1080}
            height={1080}
            defaultProps={{
              color1: '#0ea5e9',
              color2: '#8b5cf6',
              color3: '#ec4899',
              backgroundColor: '#0f172a',
              orbCount: 6,
              orbSize: 45,
              floatAmplitude: 25,
              connectionOpacity: 0.4,
              blurAmount: 15,
            }}
          />
          <Composition
            id="Orbs-Landscape"
            component={GlowingOrbs}
            schema={glowingOrbsSchema}
            durationInFrames={150}
            fps={30}
            width={1920}
            height={1080}
            defaultProps={{
              color1: '#0ea5e9',
              color2: '#8b5cf6',
              color3: '#ec4899',
              backgroundColor: '#0f172a',
              orbCount: 10,
              orbSize: 55,
              floatAmplitude: 35,
              connectionOpacity: 0.4,
              blurAmount: 15,
            }}
          />
        </Folder>

        {/* -------- AI LOADER -------- */}
        {/* Processing/loading animations */}
        <Folder name="AILoader">
          <Composition
            id="AILoader-Brain"
            component={AILoader}
            schema={aiLoaderSchema}
            durationInFrames={150}
            fps={30}
            width={1080}
            height={1080}
            defaultProps={{
              primaryColor: '#0ea5e9',
              secondaryColor: '#22c55e',
              backgroundColor: '#0f172a',
              loaderStyle: 'brain',
              size: 200,
              speed: 1,
              showText: true,
              textContent: 'Processing',
            }}
          />
          <Composition
            id="AILoader-Neural"
            component={AILoader}
            schema={aiLoaderSchema}
            durationInFrames={150}
            fps={30}
            width={1080}
            height={1080}
            defaultProps={{
              primaryColor: '#8b5cf6',
              secondaryColor: '#ec4899',
              backgroundColor: '#0f172a',
              loaderStyle: 'neural',
              size: 200,
              speed: 1,
              showText: true,
              textContent: 'Analyzing',
            }}
          />
          <Composition
            id="AILoader-Orbit"
            component={AILoader}
            schema={aiLoaderSchema}
            durationInFrames={150}
            fps={30}
            width={1920}
            height={1080}
            defaultProps={{
              primaryColor: '#0ea5e9',
              secondaryColor: '#f59e0b',
              backgroundColor: '#0f172a',
              loaderStyle: 'orbit',
              size: 250,
              speed: 1.5,
              showText: true,
              textContent: 'AI Working',
            }}
          />
          <Composition
            id="AILoader-DNA"
            component={AILoader}
            schema={aiLoaderSchema}
            durationInFrames={150}
            fps={30}
            width={1080}
            height={1920}
            defaultProps={{
              primaryColor: '#22c55e',
              secondaryColor: '#0ea5e9',
              backgroundColor: '#0f172a',
              loaderStyle: 'dna',
              size: 180,
              speed: 1,
              showText: true,
              textContent: 'Generating',
            }}
          />
        </Folder>

        {/* -------- WAVEFORM PULSE -------- */}
        {/* Audio/signal visualization */}
        <Folder name="Waveform">
          <Composition
            id="Waveform-Audio-Vertical"
            component={WaveformPulse}
            schema={waveformPulseSchema}
            durationInFrames={150}
            fps={30}
            width={1080}
            height={1920}
            defaultProps={{
              primaryColor: '#0ea5e9',
              secondaryColor: '#8b5cf6',
              backgroundColor: '#0f172a',
              barCount: 40,
              waveformStyle: 'audio',
              animationSpeed: 1,
              mirrorEnabled: true,
              glowIntensity: 0.5,
            }}
          />
          <Composition
            id="Waveform-Spectrum-Square"
            component={WaveformPulse}
            schema={waveformPulseSchema}
            durationInFrames={150}
            fps={30}
            width={1080}
            height={1080}
            defaultProps={{
              primaryColor: '#22c55e',
              secondaryColor: '#f59e0b',
              backgroundColor: '#0f172a',
              barCount: 50,
              waveformStyle: 'spectrum',
              animationSpeed: 1,
              mirrorEnabled: true,
              glowIntensity: 0.6,
            }}
          />
          <Composition
            id="Waveform-Heartbeat-Landscape"
            component={WaveformPulse}
            schema={waveformPulseSchema}
            durationInFrames={150}
            fps={30}
            width={1920}
            height={1080}
            defaultProps={{
              primaryColor: '#ef4444',
              secondaryColor: '#ec4899',
              backgroundColor: '#0f172a',
              barCount: 80,
              waveformStyle: 'heartbeat',
              animationSpeed: 1.5,
              mirrorEnabled: false,
              glowIntensity: 0.7,
            }}
          />
        </Folder>
      </Folder>
    </>
  );
};
