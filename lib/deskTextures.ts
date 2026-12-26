import * as THREE from "three";
import type { RoleModel } from "@/data/roleModels";

/**
 * Pure Three.js procedural CanvasTexture helpers for materials and portraits.
 * (Monitor & smartphone displays now load real high-res screenshots directly
 * via `THREE.TextureLoader` from `public/assets/screens/`.)
 */

function createCanvas(width: number, height: number): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  return canvas;
}

/** Subtle brushed dark-walnut / charcoal wood grain for the desk slab. */
export function createDeskSurfaceTexture(): THREE.CanvasTexture {
  const canvas = createCanvas(1024, 512);
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#17181c";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    for (let y = 0; y < canvas.height; y += 2) {
      const wave = Math.sin(y * 0.045) * 0.5 + Math.cos(y * 0.13) * 0.5;
      const alpha = 0.025 + Math.max(0, wave) * 0.032;
      ctx.fillStyle =
        y % 6 === 0 ? `rgba(255,255,255,${alpha})` : `rgba(0,0,0,${alpha * 1.4})`;
      ctx.fillRect(0, y, canvas.width, 1.5);
    }

    for (let i = 0; i < 28; i++) {
      const y = (i / 28) * canvas.height;
      const bandGrad = ctx.createLinearGradient(0, y, 0, y + 26);
      bandGrad.addColorStop(0, "rgba(255,255,255,0)");
      bandGrad.addColorStop(
        0.5,
        i % 2 === 0 ? "rgba(232,195,145,0.018)" : "rgba(255,255,255,0.012)"
      );
      bandGrad.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = bandGrad;
      ctx.fillRect(0, y, canvas.width, 26);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.anisotropy = 4;
  return texture;
}

/** Fine pebbled leather bump map so boxing gloves catch soft warm light naturally. */
export function createLeatherBumpTexture(): THREE.CanvasTexture {
  const canvas = createCanvas(256, 256);
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#808080";
    ctx.fillRect(0, 0, 256, 256);
    let seed = 42;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };
    for (let i = 0; i < 4200; i++) {
      const x = rand() * 256;
      const y = rand() * 256;
      const r = 0.8 + rand() * 1.9;
      const shade = Math.floor(95 + rand() * 65);
      ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(3, 3);
  return texture;
}

/**
 * Draws a role-model image onto a 4:5 (640×800) canvas using the exact
 * focal-point and zoom metadata defined in `data/roleModels.ts`.
 */
export function drawCroppedPortrait(
  canvas: HTMLCanvasElement,
  image: HTMLImageElement,
  model: RoleModel
): void {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const targetW = canvas.width;
  const targetH = canvas.height;
  const targetRatio = targetW / targetH;
  const imgRatio = image.naturalWidth / image.naturalHeight;

  ctx.fillStyle = "#0a0b0d";
  ctx.fillRect(0, 0, targetW, targetH);

  let sx = 0;
  let sy = 0;
  let sw = image.naturalWidth;
  let sh = image.naturalHeight;

  if (imgRatio > targetRatio) {
    sw = image.naturalHeight * targetRatio;
    sx = (image.naturalWidth - sw) * model.cropFocusX;
  } else {
    sh = image.naturalWidth / targetRatio;
    sy = (image.naturalHeight - sh) * model.cropFocusY;
  }

  if (model.zoom > 1) {
    const newW = sw / model.zoom;
    const newH = sh / model.zoom;
    sx += (sw - newW) * 0.5;
    sy += (sh - newH) * 0.5;
    sw = newW;
    sh = newH;
  }

  sx = Math.max(0, Math.min(image.naturalWidth - sw, sx));
  sy = Math.max(0, Math.min(image.naturalHeight - sh, sy));

  ctx.drawImage(image, sx, sy, sw, sh, 0, 0, targetW, targetH);

  const scrim = ctx.createLinearGradient(0, targetH * 0.72, 0, targetH);
  scrim.addColorStop(0, "rgba(10,11,13,0)");
  scrim.addColorStop(1, "rgba(10,11,13,0.9)");
  ctx.fillStyle = scrim;
  ctx.fillRect(0, targetH * 0.72, targetW, targetH * 0.28);

  ctx.fillStyle = "#f2f3f5";
  ctx.font = '600 30px "Space Grotesk Variable", sans-serif';
  ctx.fillText(model.name, 30, targetH - 54);

  ctx.fillStyle = "#e8c391";
  ctx.font = '500 18px "JetBrains Mono Variable", monospace';
  ctx.fillText(model.domain.toUpperCase(), 30, targetH - 26);
}
