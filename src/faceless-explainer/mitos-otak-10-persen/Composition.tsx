import React from 'react';
import { AbsoluteFill } from 'remotion';
import { BeatScene } from './scenes';
import { THEME } from './theme';
import { BEATS } from './timeline';

export const MitosOtakComposition: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: THEME.bgPrimary,
        fontFamily: THEME.fontSans,
      }}
    >
      {BEATS.map((beat, index) => (
        <BeatScene
          key={beat.id}
          beat={beat}
          index={index}
          total={BEATS.length}
        />
      ))}
    </AbsoluteFill>
  );
};
