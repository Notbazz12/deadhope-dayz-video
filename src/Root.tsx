import React from "react";
import { Composition } from "remotion";
import { DeadHopeShowcase } from "./DeadHopeShowcase";
import manifest from "./voiceManifest.json";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="DeadHopeShowcase"
      component={DeadHopeShowcase}
      durationInFrames={manifest.totalFrames}
      fps={manifest.fps}
      width={manifest.width}
      height={manifest.height}
    />
  );
};
