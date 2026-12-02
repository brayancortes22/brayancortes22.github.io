import * as THREE from 'three';
import type { ProjectItem } from '../types/portfolio';

/**
 * Generates a crisp, high-DPI holographic CanvasTexture for a 3D tunnel portal.
 */
export function createPortalTexture(project: ProjectItem): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 640;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Deep obsidian card background
    const bgGrad = ctx.createLinearGradient(0, 0, 1024, 640);
    bgGrad.addColorStop(0, '#0B1120');
    bgGrad.addColorStop(1, '#060913');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, 1024, 640);

    // Subtle radial accent glow
    const glow = ctx.createRadialGradient(820, 120, 20, 820, 120, 460);
    glow.addColorStop(0, `${project.accentColor}38`);
    glow.addColorStop(1, 'transparent');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 1024, 640);

    // Subtle tech grid inside card
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
    ctx.lineWidth = 1;
    for (let x = 0; x < 1024; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 640);
      ctx.stroke();
    }
    for (let y = 0; y < 640; y += 64) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(1024, y);
      ctx.stroke();
    }

    // Glowing border
    ctx.strokeStyle = `${project.accentColor}88`;
    ctx.lineWidth = 4;
    ctx.strokeRect(12, 12, 1000, 616);

    // Top bar: Index + Category + Live Status
    ctx.fillStyle = project.accentColor;
    ctx.font = 'bold 28px "JetBrains Mono", monospace';
    ctx.fillText(`// ${project.indexLabel}  ${project.category.toUpperCase()}`, 56, 76);

    if (project.liveUrl) {
      ctx.fillStyle = '#10B981';
      ctx.beginPath();
      ctx.arc(835, 66, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#A7F3D0';
      ctx.font = 'bold 22px "JetBrains Mono", monospace';
      ctx.fillText('LIVE PROD', 855, 74);
    } else {
      ctx.fillStyle = '#94A3B8';
      ctx.font = 'bold 22px "JetBrains Mono", monospace';
      ctx.fillText(project.year, 855, 74);
    }

    // Main Title (with wrap)
    ctx.fillStyle = '#F8FAFC';
    ctx.font = '800 50px "Plus Jakarta Sans", sans-serif';
    wrapText(ctx, project.title, 56, 175, 910, 60);

    // Subtitle
    ctx.fillStyle = project.accentColor;
    ctx.font = '600 28px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(project.subtitle, 56, 290);

    // Summary
    ctx.fillStyle = '#CBD5E1';
    ctx.font = '400 24px "Plus Jakarta Sans", sans-serif';
    wrapText(ctx, project.summary, 56, 355, 910, 34);

    // Stack chips
    let chipX = 56;
    const chipY = 505;
    ctx.font = '600 20px "JetBrains Mono", monospace';
    for (const tech of project.stack.slice(0, 5)) {
      const w = ctx.measureText(tech).width + 32;
      if (chipX + w > 968) break;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
      ctx.fillRect(chipX, chipY, w, 42);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(chipX, chipY, w, 42);
      ctx.fillStyle = '#E2E8F0';
      ctx.fillText(tech, chipX + 16, chipY + 28);
      chipX += w + 14;
    }

    // Bottom CTA hint
    ctx.fillStyle = '#94A3B8';
    ctx.font = '500 20px "JetBrains Mono", monospace';
    ctx.fillText(project.metrics, 56, 594);
    ctx.fillStyle = project.accentColor;
    ctx.fillText('[ CLIC PARA ZOOM EN TIEMPO REAL → ]', 610, 594);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number
) {
  const words = text.split(' ');
  let line = '';
  let currentY = y;

  for (let i = 0; i < words.length; i++) {
    const testLine = line + words[i] + ' ';
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxWidth && i > 0) {
      ctx.fillText(line.trim(), x, currentY);
      line = words[i] + ' ';
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line.trim(), x, currentY);
}
