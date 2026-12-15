import { finishes } from "./Watch";

/** Serialize our self-contained vector painting so the browser can print it locally. */
export async function savePrint(index: number) {
  const finish = finishes[index];
  const source = document.getElementById("meridian-object")?.closest("svg");
  if (!source) throw new Error("The watch is unavailable");
  const watch = source.cloneNode(true) as SVGSVGElement;
  watch.setAttribute("width", "1152");
  watch.setAttribute("height", "1344");
  watch.querySelector("[data-glint]")?.remove();
  watch.querySelector("[data-reflection]")?.remove();
  const sourceUrl = URL.createObjectURL(
    new Blob([new XMLSerializer().serializeToString(watch)], { type: "image/svg+xml;charset=utf-8" }),
  );
  try {
    const image = new Image();
    image.src = sourceUrl;
    await image.decode();
    const page = document.createElement("canvas");
    page.width = 1200;
    page.height = 1600;
    const pen = page.getContext("2d");
    if (!pen) throw new Error("Canvas unavailable");
    const backdrop = pen.createRadialGradient(440, 400, 0, 600, 600, 880);
    backdrop.addColorStop(0, finish.light);
    backdrop.addColorStop(0.56, finish.glow);
    backdrop.addColorStop(0.9, finish.deep);
    backdrop.addColorStop(1, "#050f0d");
    pen.fillStyle = backdrop;
    pen.fillRect(0, 0, 1200, 1600);
    pen.save();
    pen.beginPath();
    pen.rect(0, 0, 1200, 1152);
    pen.clip();
    pen.translate(600, 576);
    pen.strokeStyle = "#ffecbba0";
    for (const r of [496, 504, 549, 608]) {
      pen.beginPath();
      pen.arc(0, 0, r, 0, Math.PI * 2);
      pen.stroke();
    }
    for (let i = 0; i < 180; i++) {
      pen.rotate(Math.PI / 90);
      pen.beginPath();
      pen.moveTo(0, 504);
      pen.lineTo(0, i % 15 === 0 ? 548 : i % 3 === 0 ? 531 : 515);
      pen.stroke();
    }
    pen.shadowBlur = 64;
    pen.shadowColor = "#010806bd";
    pen.shadowOffsetX = -18;
    pen.shadowOffsetY = 28;
    pen.drawImage(image, -576, -672);
    pen.restore();
    pen.fillStyle = finish.deep;
    pen.fillRect(0, 1152, 1200, 448);
    pen.fillStyle = "#edcf98";
    pen.fillRect(0, 1152, 1200, 2);
    pen.strokeStyle = "#e9c88a88";
    pen.strokeRect(28, 28, 1144, 1544);
    pen.textAlign = "center";
    pen.font = '500 38px "Cormorant Garamond Variable", Georgia, serif';
    pen.fillText("M É R I D I E N", 600, 1268);
    pen.fillStyle = "#fff4df";
    pen.font = 'italic 112px "Cormorant Garamond Variable", Georgia, serif';
    pen.fillText("Solstice " + finish.label, 600, 1405);
    pen.fillStyle = "#edcf98";
    pen.font = '500 24px "DM Sans Variable", sans-serif';
    pen.fillText("S38." + finish.ref + "     /     38 MM     /     AUTOMATIQUE", 600, 1500);
    const link = document.createElement("a");
    link.href = page.toDataURL("image/png");
    link.download = "Meridien-Solstice-S38-" + finish.ref + ".png";
    link.click();
  } finally {
    URL.revokeObjectURL(sourceUrl);
  }
}
