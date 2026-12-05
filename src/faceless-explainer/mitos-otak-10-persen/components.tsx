import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME } from './theme';

export const SafeFrameContainer: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  return (
    <div
      style={{
        position: 'relative',
        width: THEME.width,
        height: THEME.height,
        backgroundColor: THEME.bgPrimary,
        color: THEME.textPrimary,
        fontFamily: THEME.fontSans,
        overflow: 'hidden',
        paddingTop: THEME.safeTop,
        paddingBottom: THEME.safeBottom,
        paddingLeft: THEME.safeX,
        paddingRight: THEME.safeX,
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      {children}
    </div>
  );
};

export const TopHeaderBadge: React.FC<{
  stepText: string;
  tagText?: string;
}> = ({ stepText, tagText = 'MITOS ATAU FAKTA' }) => {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 16,
      }}
    >
      <div
        style={{
          padding: '10px 20px',
          borderRadius: 999,
          backgroundColor: THEME.bgElevated,
          border: `1px solid ${THEME.borderSubtle}`,
          fontSize: 24,
          fontWeight: 600,
          letterSpacing: 1.5,
          color: THEME.textSecondary,
        }}
      >
        {stepText}
      </div>
      <div
        style={{
          padding: '10px 22px',
          borderRadius: 999,
          backgroundColor: THEME.accentSoft,
          border: `1px solid ${THEME.borderAccent}`,
          fontSize: 24,
          fontWeight: 700,
          letterSpacing: 1.4,
          color: THEME.accent,
        }}
      >
        {tagText}
      </div>
    </div>
  );
};

export const KeywordHero: React.FC<{
  keyword: string;
  sublabel?: string;
  isDanger?: boolean;
}> = ({ keyword, sublabel, isDanger = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 180, mass: 0.8 },
  });

  const opacity = interpolate(frame, [0, 10], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const translateY = interpolate(pop, [0, 1], [36, 0]);
  const scale = interpolate(pop, [0, 1], [0.88, 1]);
  const color = isDanger ? THEME.danger : THEME.accent;

  return (
    <div
      style={{
        opacity,
        transform: `translateY(${translateY}px) scale(${scale})`,
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 20,
      }}
    >
      <div
        style={{
          fontSize: 128,
          lineHeight: 1.02,
          fontWeight: 900,
          letterSpacing: -2,
          color,
          textShadow: `0 12px 40px ${isDanger ? 'rgba(255, 90, 95, 0.28)' : THEME.accentGlow}`,
        }}
      >
        {keyword}
      </div>
      {sublabel ? (
        <div
          style={{
            padding: '14px 28px',
            borderRadius: 18,
            backgroundColor: THEME.bgCard,
            border: `1px solid ${THEME.borderSubtle}`,
            fontSize: 34,
            fontWeight: 700,
            letterSpacing: 1.2,
            color: THEME.textPrimary,
          }}
        >
          {sublabel}
        </div>
      ) : null}
    </div>
  );
};

export const FunctionChipGrid: React.FC<{ chips: readonly string[] }> = ({
  chips,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
        gap: 24,
        width: '100%',
      }}
    >
      {chips.map((chip, index) => {
        const delay = index * 6;
        const progress = spring({
          frame: Math.max(0, frame - delay),
          fps,
          config: { damping: 15, stiffness: 170 },
        });
        const y = interpolate(progress, [0, 1], [24, 0]);
        const alpha = interpolate(frame - delay, [0, 8], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });

        return (
          <div
            key={chip}
            style={{
              opacity: alpha,
              transform: `translateY(${y}px)`,
              padding: '28px 24px',
              borderRadius: 24,
              backgroundColor: THEME.bgCard,
              border: `1.5px solid ${THEME.borderAccent}`,
              textAlign: 'center',
              fontSize: 38,
              fontWeight: 800,
              letterSpacing: 1.5,
              color: THEME.accent,
            }}
          >
            {chip}
          </div>
        );
      })}
    </div>
  );
};
  
