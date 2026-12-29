import { hasFastWebgl } from "./webgl-support";

self.postMessage(hasFastWebgl(new OffscreenCanvas(1, 1)));
