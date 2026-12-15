"use client";
import { useId, useRef, useState, useEffect } from "react";
import { ArrowDownRight, ArrowUpRight, Download, ImagePlus, X } from "lucide-react";
import { mini } from "./projects";
import { linkedin } from "./shared";
import { Lake } from "./Lake";
import s from "./mini.module.css";

type Card = { name: string; line: string; contact: string };
const blank = { name: "", line: "", contact: "" };

async function makeBackground(node: SVGSVGElement) {
  const blob = new Blob([new XMLSerializer().serializeToString(node)], {
    type: "image/svg+xml;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  try {
    const art = new Image();
    art.src = url;
    await art.decode();
    await document.fonts.ready;
    return art;
  } finally {
    URL.revokeObjectURL(url);
  }
}

function paint(canvas: HTMLCanvasElement, art: HTMLImageElement, card: Card) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.drawImage(art, 0, 0, 1600, 900);
  ctx.fillStyle = "#dae7ff";
  ctx.beginPath();
  ctx.moveTo(128, 118);
  for (let i = 0; i < 4; i++) {
    ctx.quadraticCurveTo(128, 164, 174, 164);
    ctx.translate(128, 164);
    ctx.rotate(Math.PI / 2);
    ctx.translate(-128, -164);
  }
  ctx.fill();
  ctx.resetTransform();
  // Measure each line using the fonts that will be in the exported pixels.
  const wrap = (
    value: string,
    weight: number,
    size: number,
    font: string,
    width: number,
    maxLines: number,
  ) => {
    const words = value.split(/\s+/u);
    for (let px = size; px >= 14; px -= 2) {
      ctx.font = weight + " " + px + 'px "' + font + '", sans-serif';
      const lines: string[] = [];
      let current = "";
      for (const word of words) {
        const line = current ? current + " " + word : word;
        if (ctx.measureText(line).width <= width) current = line;
        else {
          if (current) lines.push(current);
          current = word;
        }
      }
      lines.push(current);
      if (lines.length <= maxLines && lines.every((line) => ctx.measureText(line).width <= width))
        return { lines, px };
    }
    return { lines: [value], px: 14 };
  };
  ctx.fillStyle = "#fff";
  const name = wrap(card.name.trim() || "Your business", 610, 115, "Instrument Sans Variable", 725, 2);
  const start = 443 - (name.lines.length - 1) * name.px * 0.58 - (card.line.trim() ? 36 : 0);
  ctx.fillStyle = "#fff";
  name.lines.forEach((str, i) => ctx.fillText(str, 86, start + i * name.px * 1.07, 725));
  const description = wrap(card.line.trim(), 450, 48, "DM Sans Variable", 660, 2);
  const captionY = start + (name.lines.length - 1) * name.px * 1.07 + 75;
  ctx.fillStyle = "#d2defe";
  description.lines.forEach((str, i) => ctx.fillText(str, 90, captionY + i * description.px * 1.25, 660));
  if (card.contact.trim()) {
    ctx.fillStyle = "#97adff";
    ctx.fillRect(92, 694, 65, 5);
    const contact = wrap(card.contact.trim(), 570, 39, "DM Sans Variable", 810, 2);
    ctx.fillStyle = "white";
    contact.lines.forEach((str, i) => ctx.fillText(str, 90, 765 + i * contact.px * 1.21, 810));
  }
}

function CardMaker({ onUse }: { onUse: (card: Card) => void }) {
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const source = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [open, setOpen] = useState(false);
  const [card, update] = useState<Card>(blank);
  const [art, setArt] = useState<HTMLImageElement>();
  const [notice, setNotice] = useState("");
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (!open || art) return;
    let ignore = false;
    makeBackground(source.current!.querySelector("svg")!)
      .then((image) => {
        if (!ignore) setArt(image);
      })
      .catch(() => {
        if (!ignore) setFailed(true);
      });
    return () => {
      ignore = true;
    };
  }, [open, art]);
  useEffect(() => {
    if (!art || !open || !canvas.current) return;
    paint(canvas.current, art, card);
  }, [art, card, open]);
  function download() {
    if (!canvas.current || !art) return;
    paint(canvas.current, art, card);
    try {
      const a = document.createElement("a");
      a.download = "business-card.png";
      a.href = canvas.current.toDataURL("image/png");
      document.body.appendChild(a);
      a.click();
      a.remove();
      setNotice("Your PNG is ready. Check your downloads.");
    } catch {
      setNotice("Couldn’t download the PNG. Try saving the preview directly.");
    }
  }
  const fields = [
    ["name", "Business name", "e.g. Noor Studio", 44],
    ["line", "What you do", "e.g. Handmade pottery in Hyderabad", 75],
    ["contact", "Contact line", "e.g. @noorstudio", 60],
  ] as const;
  return (
    <>
      <button
        className={s.make}
        aria-haspopup="dialog"
        onClick={() => {
          setOpen(true);
          setNotice("");
          setFailed(false);
          dialog.current?.showModal();
          dialog.current?.scrollTo(0, 0);
        }}
      >
        <ImagePlus size={18} /> Make a free card
      </button>
      <dialog
        className={s.editor}
        ref={dialog}
        aria-labelledby={id}
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div className={s.inner}>
          <div className={s.head}>
            <h3 id={id}>
              Your business <em>card.</em>
            </h3>
            <button type="button" aria-label="Close card maker" onClick={() => dialog.current?.close()}>
              <X size={21} />
            </button>
          </div>
          <p>Save a free image to share. Your details stay in this browser.</p>
          {open && (
            <div className={s.layout}>
              <div>
                <div hidden ref={source}>
                  <Lake print />
                </div>
                <canvas
                  width="1600"
                  height="900"
                  ref={canvas}
                  role="img"
                  aria-label="Your business card preview on a mountain lake at sunset"
                />
                <div className={s.size}>PNG · 1600 × 900</div>
              </div>
              <div className={s.fields}>
                {fields.map(([key, label, placeholder, max]) => (
                  <label key={key}>
                    {label}
                    {key !== "name" && <span> (optional)</span>}
                    <input
                      value={card[key]}
                      required={key === "name"}
                      placeholder={placeholder}
                      maxLength={max}
                      onChange={(e) => {
                        update({ ...card, [key]: e.target.value });
                        setNotice("");
                      }}
                    />
                  </label>
                ))}
              </div>
            </div>
          )}
          <div className={s.end}>
            <button
              type="button"
              className={s.use}
              disabled={!card.name.trim()}
              onClick={() => {
                dialog.current?.close();
                onUse(card);
              }}
            >
              Use in Mini brief <ArrowDownRight size={16} />
            </button>
            <button type="button" className={s.save} disabled={!art || !card.name.trim()} onClick={download}>
              <Download size={17} /> Download PNG
            </button>
          </div>
          <div role="status" className={s.notice}>
            {failed
              ? "The image couldn’t load. You can still use your details in the brief."
              : notice ||
                (!card.name.trim()
                  ? "Enter a business name to get started."
                  : "Only your name and description will go into the brief.")}
          </div>
        </div>
      </dialog>
    </>
  );
}

export function MiniOffer({ onSelect, onUse }: { onSelect: () => void; onUse: (card: Card) => void }) {
  return (
    <>
      <div className={s.offer}>
        <div className={s.landscape} data-panorama="">
          <Lake />
        </div>
        <div className={s.copy}>
          <h3>
            Mini site <span>from</span> <strong data-price="">{mini.price}</strong>
          </h3>
          <p>
            A page you can share anywhere. Start with your name, a short introduction and one contact link.
          </p>
          <div className={s.links}>
            <a className={s.choose} href="#brief" onClick={onSelect}>
              Start a Mini brief <ArrowDownRight size={18} />
            </a>
            <CardMaker onUse={onUse} />
          </div>
        </div>
      </div>
      <div className={s.invite}>
        <span>Working with a smaller budget?</span>{" "}
        <a href={linkedin} target="_blank" rel="noopener noreferrer">
          Tell me what you need on LinkedIn <ArrowUpRight size={16} />
        </a>
      </div>
    </>
  );
}
