import React from 'react';
import { Composition } from 'remotion';
import { MitosOtakComposition } from './faceless-explainer/mitos-otak-10-persen/Composition';
import {
  FPS,
  TOTAL_DURATION_FRAMES,
} from './faceless-explainer/mitos-otak-10-persen/timeline';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="FE-mitos-otak-10-persen"
      component={MitosOtakComposition}
      durationInFrames={TOTAL_DURATION_FRAMES}
      fps={FPS}
      width={1080}
      height={1920}
    />
  );
};

