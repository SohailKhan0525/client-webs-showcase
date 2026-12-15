import { sharePage } from "../metadata";
import type { Metadata } from "next";
import "@fontsource-variable/space-grotesk";
import Studio from "./Studio";

export const metadata: Metadata = sharePage(
  "phase",
  "Phase — Interactive Synthesizer",
  "Play a melody in the browser, shape a two-bar loop, and download your music as a stereo WAV. A creative coding concept by Mohd Zaheer Uddin.",
  "Phase browser synthesizer and its iridescent sound sculpture",
);

export default function Phase() {
  return <Studio />;
}
