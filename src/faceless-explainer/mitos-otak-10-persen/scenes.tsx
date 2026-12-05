import React from 'react';
import {
  Audio,
  OffthreadVideo,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
} from 'remotion';
import {
  FunctionChipGrid,
  KeywordHero,
  SafeFrameContainer,
  TopHeaderBadge,
} from './components';
import { THEME } from './theme';
import { assetUrl, BeatConfig } from './timeline';

export const BeatScene: React.FC<{
  beat: BeatConfig;
  index: number;
  total: number;
}> = ({ beat, index, total }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const fadeIn = interpolate(frame, [0, 8], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const fadeOut = interpolate(
    frame,
    [Math.max(0, durationInFrames - 8), durationInFrames],
    [1, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  const sceneOpacity = Math.min(fadeIn, fadeOut);
  const isDanger = beat.id === 'beat-3-myth-reveal';

  return (
    <Sequence
      from={beat.startFrame}
      durationInFrames={beat.durationFrames}
      name={beat.id}
    >
      <div style={{ opacity: sceneOpacity, position: 'relative' }}>
        {beat.voFile ? (
          <Audio src={staticFile(assetUrl(beat.voFile))} />
        ) : null}

        {beat.stockFile ? (
          <OffthreadVideo
            src={staticFile(assetUrl(beat.stockFile))}
            muted
            style={{
              position: 'absolute',
              inset: 0,
              width: THEME.width,
              height: THEME.height,
              objectFit: 'cover',
              opacity: 0.22,
              filter: 'contrast(1.1) saturate(0.8)',
            }}
          />
        ) : null}

        <SafeFrameContainer>
          <TopHeaderBadge
            stepText={`BEAT ${index + 1}/${total}`}
            tagText={beat.label.toUpperCase()}
          />

          <div
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 36,
            }}
          >
            {beat.keyword ? (
              <KeywordHero
                keyword={beat.keyword}
                sublabel={beat.sublabel}
                isDanger={isDanger}
              />
            ) : beat.sublabel ? (
              <div
                style={{
                  padding: '24px 36px',
                  borderRadius: 24,
                  backgroundColor: THEME.bgCard,
                  border: `1px solid ${THEME.borderSubtle}`,
                  fontSize: 40,
                  fontWeight: 700,
                  color: THEME.textPrimary,
                  textAlign: 'center',
                }}
              >
                {beat.sublabel}
              </div>
            ) : null}

            {beat.functionChips ? (
              <FunctionChipGrid chips={beat.functionChips} />
            ) : null}
          </div>

          <div
            style={{
              textAlign: 'center',
              fontSize: 22,
              fontWeight: 600,
              letterSpacing: 1.2,
              color: THEME.textSecondary,
            }}
          >
            MANUSIA CUMA PAKAI 10% OTAK?
          </div>
        </SafeFrameContainer>
      </div>
    </Sequence>
  );
};
