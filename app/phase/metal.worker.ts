import { renderMetal } from "./metal";

self.onmessage = ({ data }: MessageEvent<{ size: number; variant: number }>) => {
  const surface = new OffscreenCanvas(data.size, data.size);
  renderMetal(surface, data.size, data.variant);
  const frame = surface.transferToImageBitmap();
  self.postMessage(frame, { transfer: [frame] });
};
