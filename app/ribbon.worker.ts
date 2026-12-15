import { paintRibbon } from "./ribbon";

self.onmessage = ({ data }: { data: number }) => {
  const rgba = paintRibbon(data);
  self.postMessage(rgba, { transfer: [rgba.buffer] });
};
