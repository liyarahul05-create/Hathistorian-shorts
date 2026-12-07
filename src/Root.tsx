import React from "react";
import { Composition } from "remotion";
import { BridgeShort, BRIDGE_FRAMES } from "./videos/bridge/Bridge";
export const Root: React.FC = () => (<>
  <Composition id="BridgeShort" component={BridgeShort} durationInFrames={BRIDGE_FRAMES} fps={30} width={1920} height={1080} />
  <Composition id="BridgeShort540" component={BridgeShort} durationInFrames={BRIDGE_FRAMES} fps={30} width={960} height={540} />
</>);
