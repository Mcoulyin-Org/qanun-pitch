import React from 'react';
import {Composition, Still} from 'remotion';
import {Ground} from './components/Ground';
import {Teaser} from './Teaser';
import {DURATION, FPS} from './timeline';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="QanunTeaser"
      component={Teaser}
      durationInFrames={DURATION}
      fps={FPS}
      width={1920}
      height={1080}
      defaultProps={{showScript: false}}
    />
    {/* Same film with the voice lines burnt in, for reviewing timing before the VO is recorded. */}
    <Composition
      id="QanunTeaserScript"
      component={Teaser}
      durationInFrames={DURATION}
      fps={FPS}
      width={1920}
      height={1080}
      defaultProps={{showScript: true}}
    />
    {/* Slide 1's empty ground, to diff against the teaser's last frame. */}
    <Still id="Slide1Ground" component={Ground} width={1920} height={1080} />
  </>
);
