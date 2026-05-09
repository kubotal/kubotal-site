import React from "react";
import { Composition, registerRoot } from "remotion";
import { BrandFilm } from "./BrandFilm.jsx";

function RemotionRoot() {
  return (
    <Composition
      id="KubotalBrand"
      component={BrandFilm}
      durationInFrames={168}
      fps={30}
      width={1920}
      height={1080}
    />
  );
}

registerRoot(RemotionRoot);
