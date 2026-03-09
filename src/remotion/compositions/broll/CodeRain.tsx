import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
} from 'remotion';
import type { CodeRainProps } from '../../schemas';

export const CodeRain: React.FC<CodeRainProps> = ({
  primaryColor,
  backgroundColor,
  columnCount,
  fallSpeed,
  characterSet,
  glowIntensity,
  fadeLength,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  // Character sets
  const charSets: Record<string, string> = {
    binary: '01',
    matrix: 'ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ0123456789',
    code: 'const let var function return if else for while => {} [] () ; : . , = + - * / < > ! & | ^ ~ ? @',
    hex: '0123456789ABCDEF',
    ai: 'AI ML DL NN GPU TPU API LLM NLP CV RNN CNN GAN VAE BERT GPT LSTM CUDA TENSOR MODEL TRAIN INFERENCE',
  };

  const chars = charSets[characterSet] || charSets.binary;
  const columnWidth = width / columnCount;

  // Generate columns
  const columns = React.useMemo(() => {
    return [...Array(columnCount)].map((_, i) => ({
      x: i * columnWidth + columnWidth / 2,
      speed: 0.7 + (i % 5) * 0.15,
      offset: (i * 37) % 100,
      length: 15 + (i % 10),
    }));
  }, [columnCount, columnWidth]);

  // Get random character deterministically based on position
  const getChar = (col: number, row: number, frame: number) => {
    const seed = (col * 17 + row * 31 + Math.floor(frame / 3)) % chars.length;
    return chars[seed] || chars[0];
  };

  return (
    <AbsoluteFill
      style={{
        backgroundColor,
        overflow: 'hidden',
      }}
    >
      {/* Background glow */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(ellipse at 50% 0%, ${primaryColor}15 0%, transparent 60%)`,
        }}
      />

      {/* Rain columns */}
      {columns.map((col, colIndex) => {
        const yOffset = ((frame * fallSpeed * col.speed + col.offset * 20) % (height + col.length * 24)) - col.length * 24;

        return (
          <div
            key={colIndex}
            style={{
              position: 'absolute',
              left: col.x,
              top: yOffset,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              transform: 'translateX(-50%)',
            }}
          >
            {[...Array(col.length)].map((_, charIndex) => {
              const isHead = charIndex === col.length - 1;
              const fadeProgress = interpolate(
                charIndex,
                [0, fadeLength, col.length - 1],
                [0, 0.3, 1],
                { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
              );

              return (
                <span
                  key={charIndex}
                  style={{
                    fontFamily: 'monospace',
                    fontSize: 18,
                    lineHeight: 1.3,
                    color: isHead ? '#ffffff' : primaryColor,
                    opacity: fadeProgress,
                    textShadow: isHead
                      ? `0 0 20px ${primaryColor}, 0 0 40px ${primaryColor}`
                      : glowIntensity > 0
                        ? `0 0 ${glowIntensity * 10}px ${primaryColor}`
                        : 'none',
                    fontWeight: isHead ? 700 : 400,
                  }}
                >
                  {getChar(colIndex, charIndex, frame)}
                </span>
              );
            })}
          </div>
        );
      })}

      {/* Scan line effect */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: (frame * 3) % height,
          width: '100%',
          height: 2,
          background: `linear-gradient(90deg, transparent, ${primaryColor}44, transparent)`,
        }}
      />

      {/* Vignette */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(ellipse at center, transparent 40%, ${backgroundColor} 100%)`,
          pointerEvents: 'none',
        }}
      />
    </AbsoluteFill>
  );
};
