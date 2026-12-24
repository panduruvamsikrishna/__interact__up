import React, { useEffect, useRef } from 'react';
import type { BookData, BookSpread } from '../../config/bookContent';

export interface OriginRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

interface ThreeBookCanvasProps {
  book: BookData;
  spreadIdx: number;
  originRect: OriginRect | null;
  phase: 'opening' | 'open' | 'closing';
  turnDirection: 'next' | 'prev' | null;
  turnSeq: number;
  onOpened: () => void;
  onClosed: () => void;
}

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number
): number {
  const words = text.split(' ');
  let line = '';
  let curY = y;
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, curY);
      line = word;
      curY += lineHeight;
    } else {
      line = test;
    }
  }
  if (line) {
    ctx.fillText(line, x, curY);
    curY += lineHeight;
  }
  return curY;
}

function createSoftShadowTexture(
  THREE: typeof import('three')
): import('three').CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 20, 128, 128, 124);
    grad.addColorStop(0, 'rgba(23, 24, 21, 0.28)');
    grad.addColorStop(0.55, 'rgba(23, 24, 21, 0.12)');
    grad.addColorStop(1, 'rgba(23, 24, 21, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  const tex = new THREE.CanvasTexture(canvas);
  return tex;
}

const CLOTH_COLORS: Record<'primary' | 'secondary' | 'blue', { clothTop: string; clothBot: string; trim: string }> = {
  primary: { clothTop: '#E5D8FF', clothBot: '#D6C2FF', trim: '#171815' },   // Editorial pastel lavender
  secondary: { clothTop: '#C4F1DC', clothBot: '#AEE8CE', trim: '#171815' }, // Editorial pastel mint
  blue: { clothTop: '#FBE29D', clothBot: '#F7D379', trim: '#171815' },      // Editorial warm butter-peach
};

function drawCoverIllustration(
  ctx: CanvasRenderingContext2D,
  accent: 'primary' | 'secondary' | 'blue',
  ox: number,
  oy: number
) {
  ctx.save();
  ctx.translate(ox, oy);
  ctx.strokeStyle = '#171815';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  if (accent === 'primary') {
    // Lightbulb + stacked books
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(95, 62, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(95, 16);
    ctx.lineTo(95, 28);
    ctx.moveTo(52, 34);
    ctx.lineTo(62, 42);
    ctx.moveTo(138, 34);
    ctx.lineTo(128, 42);
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(36, 98, 118, 26);
    ctx.strokeRect(36, 98, 118, 26);
    ctx.fillStyle = '#FAF8F4';
    ctx.fillRect(26, 128, 138, 28);
    ctx.strokeRect(26, 128, 138, 28);
  } else if (accent === 'secondary') {
    // Sprouting growth emblem
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(92, 36, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(92, 110, 48, 34, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(142, 98);
    ctx.lineTo(142, 52);
    ctx.stroke();
  } else {
    // Hot air balloon + mountains
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(94, 62, 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FAF8F4';
    ctx.beginPath();
    ctx.moveTo(26, 152);
    ctx.lineTo(74, 96);
    ctx.lineTo(114, 152);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(86, 152);
    ctx.lineTo(132, 88);
    ctx.lineTo(174, 152);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}

function createBookCoverTexture(
  THREE: typeof import('three'),
  book: BookData
): import('three').CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 768;
  canvas.height = 1020;
  const ctx = canvas.getContext('2d');
  const palette = CLOTH_COLORS[book.accent];

  if (ctx) {
    const w = canvas.width;
    const h = canvas.height;

    // Pastel editorial cover matching card aesthetic
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, palette.clothTop);
    grad.addColorStop(1, palette.clothBot);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle glassy sheen
    const sheen = ctx.createLinearGradient(0, 0, w * 0.8, h * 0.8);
    sheen.addColorStop(0, 'rgba(255, 255, 255, 0.28)');
    sheen.addColorStop(0.5, 'rgba(255, 255, 255, 0.04)');
    sheen.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, w, h);

    // Spine groove
    ctx.fillStyle = 'rgba(23, 24, 21, 0.06)';
    ctx.fillRect(0, 0, 24, h);

    // Top-left editorial line-art illustration
    drawCoverIllustration(ctx, book.accent, 68, 78);

    // Top-right playful eyes motif
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#171815';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.ellipse(w - 134, 114, 13, 16, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(w - 98, 114, 13, 16, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#171815';
    ctx.beginPath();
    ctx.arc(w - 130, 114, 5.5, 0, Math.PI * 2);
    ctx.arc(w - 94, 114, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(w - 124, 138);
    ctx.quadraticCurveTo(w - 116, 148, w - 108, 138);
    ctx.stroke();

    // Outlined category pill
    ctx.strokeStyle = 'rgba(23, 24, 21, 0.65)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.roundRect(72, 340, 220, 44, 22);
    ctx.stroke();
    ctx.fillStyle = '#171815';
    ctx.font = '600 18px "JetBrains Mono", monospace';
    ctx.fillText(book.category.toUpperCase(), 92, 368);

    // Editorial italic Book Title
    ctx.fillStyle = '#171815';
    ctx.font = 'italic 600 50px "Inter Tight", Inter, sans-serif';
    const nextY = wrapText(ctx, book.title, 72, 468, w - 144, 60);

    // Subtitle
    ctx.fillStyle = 'rgba(23, 24, 21, 0.78)';
    ctx.font = '400 24px Inter, sans-serif';
    wrapText(ctx, book.subtitle, 72, nextY + 20, w - 144, 34);

    // Bottom dark pill badge ("Open Journal")
    ctx.fillStyle = '#171815';
    ctx.beginPath();
    ctx.roundRect(72, h - 130, 260, 60, 30);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(104, h - 100, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '600 20px Inter, sans-serif';
    ctx.fillText('Open Journal', 140, h - 93);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function createPageTexture(
  THREE: typeof import('three'),
  side: 'left' | 'right',
  book: BookData,
  spread: BookSpread,
  spreadIdx: number
): import('three').CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1350;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const w = canvas.width;
    const h = canvas.height;
    const pad = 84;

    // Warm ivory paper background
    ctx.fillStyle = '#FAF5EB';
    ctx.fillRect(0, 0, w, h);

    // Subtle paper grain & spine gutter shadow
    const gutter =
      side === 'left'
        ? ctx.createLinearGradient(w - 90, 0, w, 0)
        : ctx.createLinearGradient(0, 0, 90, 0);
    if (side === 'left') {
      gutter.addColorStop(0, 'rgba(23, 24, 21, 0)');
      gutter.addColorStop(1, 'rgba(23, 24, 21, 0.08)');
      ctx.fillStyle = gutter;
      ctx.fillRect(w - 90, 0, 90, h);
    } else {
      gutter.addColorStop(0, 'rgba(23, 24, 21, 0.08)');
      gutter.addColorStop(1, 'rgba(23, 24, 21, 0)');
      ctx.fillStyle = gutter;
      ctx.fillRect(0, 0, 90, h);
    }

    // Fine editorial border rule
    ctx.strokeStyle = 'rgba(23, 24, 21, 0.08)';
    ctx.lineWidth = 2;
    ctx.strokeRect(48, 48, w - 96, h - 96);

    if (side === 'left') {
      // Kicker
      ctx.fillStyle = book.accentHex;
      ctx.font = '600 22px "JetBrains Mono", monospace';
      ctx.fillText(spread.left.kicker.toUpperCase(), pad, 126);

      // Heading
      ctx.fillStyle = '#171815';
      ctx.font = '600 50px "Inter Tight", Inter, sans-serif';
      let y = wrapText(ctx, spread.left.heading, pad, 198, w - pad * 2, 58);
      y += 18;

      // Body paragraphs
      ctx.fillStyle = '#4A4943';
      ctx.font = '400 25px Inter, sans-serif';
      for (const para of spread.left.body) {
        if (y > h - 380) break;
        y = wrapText(ctx, para, pad, y, w - pad * 2, 36);
        y += 14;
      }

      // Bullets
      if (spread.left.bullets && spread.left.bullets.length > 0) {
        y += 6;
        ctx.strokeStyle = 'rgba(23, 24, 21, 0.10)';
        ctx.beginPath();
        ctx.moveTo(pad, y);
        ctx.lineTo(w - pad, y);
        ctx.stroke();
        y += 32;

        for (const b of spread.left.bullets) {
          if (y > h - 220) break;
          ctx.fillStyle = book.accentHex;
          ctx.beginPath();
          ctx.arc(pad + 8, y - 8, 5.5, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = '#171815';
          ctx.font = '500 23px Inter, sans-serif';
          y = wrapText(ctx, b, pad + 28, y, w - pad * 2 - 28, 32);
          y += 8;
        }
      }

      // Quote (flows naturally below bullets with zero large void)
      if (spread.left.quote && y < h - 165) {
        const qy = Math.min(h - 228, y + 18);
        const qh = Math.min(136, h - 118 - qy);
        if (qh >= 96) {
          ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
          ctx.fillRect(pad, qy, w - pad * 2, qh);
          ctx.fillStyle = book.accentHex;
          ctx.fillRect(pad, qy, 6, qh);
          ctx.fillStyle = '#171815';
          ctx.font = 'italic 23px Inter, sans-serif';
          wrapText(ctx, spread.left.quote, pad + 26, qy + 42, w - pad * 2 - 44, 32);
        }
      }

      // Page footer
      ctx.fillStyle = 'rgba(23, 24, 21, 0.45)';
      ctx.font = '500 20px "JetBrains Mono", monospace';
      ctx.fillText('INTERACTUP JOURNAL', pad, h - 84);
      const pNum = `P. ${String(spreadIdx * 2 + 1).padStart(2, '0')}`;
      ctx.fillText(pNum, w - pad - ctx.measureText(pNum).width, h - 84);
    } else {
      // RIGHT PAGE
      ctx.fillStyle = '#77766F';
      ctx.font = '600 22px "JetBrains Mono", monospace';
      ctx.fillText(spread.right.kicker.toUpperCase(), pad, 126);

      ctx.fillStyle = '#171815';
      ctx.font = '600 46px "Inter Tight", Inter, sans-serif';
      let y = wrapText(ctx, spread.right.heading, pad, 198, w - pad * 2, 56);
      y += 26;

      // Stats grid
      if (spread.right.stats && spread.right.stats.length > 0) {
        const cols = 2;
        const gap = 24;
        const boxW = (w - pad * 2 - gap) / cols;
        const boxH = 148;
        spread.right.stats.forEach((st, i) => {
          const col = i % cols;
          const row = Math.floor(i / cols);
          const bx = pad + col * (boxW + gap);
          const by = y + row * (boxH + gap);

          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(bx, by, boxW, boxH);
          ctx.strokeStyle = 'rgba(23, 24, 21, 0.10)';
          ctx.lineWidth = 2;
          ctx.strokeRect(bx, by, boxW, boxH);

          ctx.fillStyle = '#171815';
          ctx.font = '600 48px "Inter Tight", Inter, sans-serif';
          ctx.fillText(st.value, bx + 28, by + 74);

          ctx.fillStyle = '#77766F';
          ctx.font = '500 22px Inter, sans-serif';
          ctx.fillText(st.label, bx + 28, by + 114);
        });
        const rows = Math.ceil(spread.right.stats.length / cols);
        y += rows * (boxH + gap) + 18;
      }

      // Highlights
      if (spread.right.highlights && spread.right.highlights.length > 0) {
        for (const item of spread.right.highlights) {
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(pad, y, w - pad * 2, 86);
          ctx.strokeStyle = 'rgba(23, 24, 21, 0.10)';
          ctx.strokeRect(pad, y, w - pad * 2, 86);

          ctx.fillStyle = book.accentHex;
          ctx.beginPath();
          ctx.arc(pad + 28, y + 43, 6, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = '#171815';
          ctx.font = '500 25px Inter, sans-serif';
          wrapText(ctx, item, pad + 52, y + 51, w - pad * 2 - 72, 34);
          y += 104;
        }
      }

      // Timeline
      if (spread.right.timeline && spread.right.timeline.length > 0) {
        const compact = spread.right.timeline.length > 3;
        const boxH = compact ? 124 : 134;
        const stepY = compact ? 142 : 154;
        for (const item of spread.right.timeline) {
          if (y + boxH > h - 140) break;
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(pad, y, w - pad * 2, boxH);
          ctx.strokeStyle = 'rgba(23, 24, 21, 0.10)';
          ctx.strokeRect(pad, y, w - pad * 2, boxH);

          ctx.fillStyle = book.accentHex;
          ctx.font = '600 21px "JetBrains Mono", monospace';
          ctx.fillText(item.step, pad + 26, y + 40);

          ctx.fillStyle = '#4A4943';
          ctx.font = '400 23px Inter, sans-serif';
          wrapText(ctx, item.detail, pad + 26, y + 76, w - pad * 2 - 52, 32);
          y += stepY;
        }
      }

      // Visual Artwork / Photo Plate
      if (spread.right.photos && spread.right.photos.length > 0 && y < h - 220) {
        const photo = spread.right.photos[0];
        const reserveForTakeaway = spread.right.takeaway ? 210 : 0;
        const plateH = Math.min(340, h - 132 - reserveForTakeaway - y);
        if (plateH > 120) {
          const pGrad = ctx.createLinearGradient(pad, y, w - pad, y + plateH);
          pGrad.addColorStop(0, book.coverTintHex);
          pGrad.addColorStop(1, '#F7F0E7');
          ctx.fillStyle = pGrad;
          ctx.fillRect(pad, y, w - pad * 2, plateH);
          ctx.strokeStyle = 'rgba(23, 24, 21, 0.10)';
          ctx.strokeRect(pad, y, w - pad * 2, plateH);

          ctx.fillStyle = '#171815';
          ctx.font = '600 26px "Inter Tight", Inter, sans-serif';
          ctx.fillText(photo.title, pad + 28, y + plateH - 82);

          ctx.fillStyle = '#55544E';
          ctx.font = '400 21px Inter, sans-serif';
          wrapText(ctx, photo.caption, pad + 28, y + plateH - 46, w - pad * 2 - 56, 28);
          y += plateH + 22;
        }
      }

      // Takeaway / Field Note Box to fill lower right page cleanly
      if (spread.right.takeaway && y < h - 160) {
        const boxH = Math.min(220, h - 120 - y);
        if (boxH >= 120) {
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(pad, y, w - pad * 2, boxH);
          ctx.strokeStyle = 'rgba(23, 24, 21, 0.10)';
          ctx.strokeRect(pad, y, w - pad * 2, boxH);
          ctx.fillStyle = book.accentHex;
          ctx.fillRect(pad, y, 7, boxH);

          ctx.fillStyle = book.accentHex;
          ctx.font = '600 20px "JetBrains Mono", monospace';
          ctx.fillText(spread.right.takeaway.label.toUpperCase(), pad + 28, y + 40);

          ctx.fillStyle = '#171815';
          ctx.font = '400 23px Inter, sans-serif';
          wrapText(ctx, spread.right.takeaway.text, pad + 28, y + 80, w - pad * 2 - 52, 33);
        }
      }

      // Page footer
      ctx.fillStyle = 'rgba(23, 24, 21, 0.45)';
      ctx.font = '500 20px "JetBrains Mono", monospace';
      ctx.fillText(book.category.toUpperCase(), pad, h - 84);
      const pNum = `P. ${String(spreadIdx * 2 + 2).padStart(2, '0')}`;
      ctx.fillText(pNum, w - pad - ctx.measureText(pNum).width, h - 84);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function createPaperEdgeTexture(
  THREE: typeof import('three')
): import('three').CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#F5EFE2';
    ctx.fillRect(0, 0, 64, 256);
    for (let y = 0; y < 256; y += 4) {
      ctx.fillStyle =
        y % 8 === 0 ? 'rgba(23, 24, 21, 0.08)' : 'rgba(255, 255, 255, 0.35)';
      ctx.fillRect(0, y, 64, 1.5);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export const ThreeBookCanvas: React.FC<ThreeBookCanvasProps> = ({
  book,
  spreadIdx,
  originRect,
  phase,
  turnDirection,
  turnSeq,
  onOpened,
  onClosed,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const phaseRef = useRef(phase);
  phaseRef.current = phase;
  const onOpenedRef = useRef(onOpened);
  onOpenedRef.current = onOpened;
  const onClosedRef = useRef(onClosed);
  onClosedRef.current = onClosed;

  const updateSpreadRef = useRef<((idx: number) => void) | null>(null);

  const turnStateRef = useRef<{
    active: boolean;
    dir: 'next' | 'prev';
    start: number;
  }>({ active: false, dir: 'next', start: 0 });

  useEffect(() => {
    updateSpreadRef.current?.(spreadIdx);
  }, [spreadIdx]);

  useEffect(() => {
    if (turnSeq > 0 && turnDirection) {
      turnStateRef.current = {
        active: true,
        dir: turnDirection,
        start: performance.now(),
      };
    }
  }, [turnSeq, turnDirection]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: import('three').WebGLRenderer | null = null;
    let frameId = 0;
    let disposed = false;
    const cleanupFns: (() => void)[] = [];

    const init = async () => {
      const THREE = await import('three');
      if (disposed || !container) return;

      const width = container.clientWidth || window.innerWidth;
      const height = container.clientHeight || window.innerHeight;
      const getBaseCamZ = (w: number, h: number) => {
        const aspect = w / Math.max(1, h);
        if (aspect < 0.6) return 16.5;
        if (aspect < 0.8) return 13.8;
        if (w < 768) return 10.8;
        return 6.4;
      };
      let currentBaseCamZ = getBaseCamZ(width, height);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
      camera.position.set(0, 0.08, currentBaseCamZ);

      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setSize(width, height);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.0;
      renderer.outputColorSpace = THREE.SRGBColorSpace;

      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      // Clean warm editorial lighting
      scene.add(new THREE.HemisphereLight('#FFFDF9', '#D6CFC4', 1.18));
      const keyLight = new THREE.DirectionalLight('#FFF9F0', 1.1);
      keyLight.position.set(3.2, 5.0, 6.5);
      scene.add(keyLight);

      const fillLight = new THREE.DirectionalLight('#E9E0FF', 0.35);
      fillLight.position.set(-4.0, 1.5, 4.0);
      scene.add(fillLight);

      const bookGroup = new THREE.Group();
      scene.add(bookGroup);

      const bookW = 2.85;
      const bookH = 3.75;
      const coverPad = 0.12;
      const coverThick = 0.06;
      const pagesThick = 0.22;

      const coverTex = createBookCoverTexture(THREE, book);
      const edgeTex = createPaperEdgeTexture(THREE);
      const shadowTex = createSoftShadowTexture(THREE);
      const clothColor = CLOTH_COLORS[book.accent].clothBot;

      const initialSpread = book.spreads[0];
      let leftPageTex = createPageTexture(THREE, 'left', book, initialSpread, 0);
      let rightPageTex = createPageTexture(THREE, 'right', book, initialSpread, 0);

      const spineMat = new THREE.MeshPhysicalMaterial({
        color: clothColor,
        roughness: 0.42,
        metalness: 0.05,
        clearcoat: 0.45,
        clearcoatRoughness: 0.24,
      });

      const boardMat = new THREE.MeshPhysicalMaterial({
        color: clothColor,
        roughness: 0.4,
        metalness: 0.05,
        clearcoat: 0.45,
        clearcoatRoughness: 0.24,
      });

      const frontCoverMat = new THREE.MeshPhysicalMaterial({
        map: coverTex,
        roughness: 0.32,
        metalness: 0.04,
        clearcoat: 0.65,
        clearcoatRoughness: 0.18,
      });

      const paperTopMat = new THREE.MeshStandardMaterial({
        color: '#FAF5EB',
        roughness: 0.85,
      });

      const paperEdgeMat = new THREE.MeshStandardMaterial({
        map: edgeTex,
        roughness: 0.85,
      });

      const leftPageMat = new THREE.MeshStandardMaterial({
        map: leftPageTex,
        roughness: 0.85,
        metalness: 0.0,
      });

      const rightPageMat = new THREE.MeshStandardMaterial({
        map: rightPageTex,
        roughness: 0.85,
        metalness: 0.0,
      });

      // Back Cover (slightly larger than pages so colored hardcover frames the book)
      const backCoverGeo = new THREE.BoxGeometry(
        bookW + coverPad,
        bookH + coverPad,
        coverThick
      );
      const backCover = new THREE.Mesh(backCoverGeo, [
        boardMat,
        spineMat,
        boardMat,
        boardMat,
        boardMat,
        boardMat,
      ]);
      backCover.position.set(coverPad * 0.35, 0, -pagesThick / 2 - coverThick / 2);
      bookGroup.add(backCover);

      // Spine
      const spineGeo = new THREE.BoxGeometry(
        0.11,
        bookH + coverPad,
        pagesThick + coverThick * 2
      );
      const spine = new THREE.Mesh(spineGeo, spineMat);
      spine.position.set(-bookW / 2 - 0.02, 0, 0);
      bookGroup.add(spine);

      // Right Paper Block
      const pagesGeo = new THREE.BoxGeometry(bookW - 0.08, bookH - 0.14, pagesThick);
      const pagesMesh = new THREE.Mesh(pagesGeo, [
        paperEdgeMat,
        paperEdgeMat,
        paperEdgeMat,
        paperEdgeMat,
        paperTopMat,
        paperTopMat,
      ]);
      pagesMesh.position.set(-0.02, 0, 0);
      bookGroup.add(pagesMesh);

      // Right Page Printed Surface
      const pageSurfaceGeo = new THREE.PlaneGeometry(bookW - 0.14, bookH - 0.18);
      const rightPageMesh = new THREE.Mesh(pageSurfaceGeo, rightPageMat);
      rightPageMesh.position.set(-0.02, 0, pagesThick / 2 + 0.004);
      bookGroup.add(rightPageMesh);

      // Front Cover Hinge Group (pivoted at spine)
      const coverHinge = new THREE.Group();
      coverHinge.position.set(-bookW / 2, 0, pagesThick / 2 + coverThick / 2);
      bookGroup.add(coverHinge);

      const frontCoverGeo = new THREE.BoxGeometry(
        bookW + coverPad,
        bookH + coverPad,
        coverThick
      );
      const frontCover = new THREE.Mesh(frontCoverGeo, [
        boardMat,
        spineMat,
        boardMat,
        boardMat,
        frontCoverMat,
        boardMat,
      ]);
      frontCover.position.set((bookW + coverPad) / 2, 0, 0);
      coverHinge.add(frontCover);

      // Left Page Printed Surface (attached to inside of front cover)
      const leftPageMesh = new THREE.Mesh(pageSurfaceGeo, leftPageMat);
      leftPageMesh.position.set(bookW / 2 + 0.02, 0, -coverThick / 2 - 0.008);
      leftPageMesh.rotation.y = Math.PI;
      coverHinge.add(leftPageMesh);

      // Turnable Bending Paper Page
      const turnHinge = new THREE.Group();
      turnHinge.position.set(-bookW / 2 + 0.02, 0, pagesThick / 2 + 0.015);
      bookGroup.add(turnHinge);

      const segW = 22;
      const segH = 14;
      const pagePlaneGeo = new THREE.PlaneGeometry(
        bookW - 0.14,
        bookH - 0.18,
        segW,
        segH
      );
      pagePlaneGeo.translate((bookW - 0.14) / 2, 0, 0);
      const basePositions = new Float32Array(
        pagePlaneGeo.attributes.position.array
      );

      const turnPageMat = new THREE.MeshStandardMaterial({
        color: '#FAF5EB',
        roughness: 0.8,
        side: THREE.DoubleSide,
      });
      const turnPageMesh = new THREE.Mesh(pagePlaneGeo, turnPageMat);
      turnPageMesh.visible = false;
      turnHinge.add(turnPageMesh);

      // Feathered Soft Drop Shadow (no sharp rectangle edge)
      const shadowGeo = new THREE.PlaneGeometry(7.2, 5.2);
      const shadowMat = new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        opacity: 0.75,
        depthWrite: false,
      });
      const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
      shadowMesh.position.set(-bookW / 2, -0.18, -0.5);
      bookGroup.add(shadowMesh);

      updateSpreadRef.current = (idx: number) => {
        const sp = book.spreads[idx];
        if (!sp) return;
        const nextL = createPageTexture(THREE, 'left', book, sp, idx);
        const nextR = createPageTexture(THREE, 'right', book, sp, idx);
        leftPageMat.map = nextL;
        rightPageMat.map = nextR;
        leftPageMat.needsUpdate = true;
        rightPageMat.needsUpdate = true;
        leftPageTex.dispose();
        rightPageTex.dispose();
        leftPageTex = nextL;
        rightPageTex = nextR;
      };

      // Starting offset from clicked card
      let startOffsetX = 0;
      let startOffsetY = 0;
      if (originRect) {
        const cx = originRect.left + originRect.width / 2;
        const cy = originRect.top + originRect.height / 2;
        startOffsetX = ((cx - width / 2) / width) * 5.2;
        startOffsetY = -((cy - height / 2) / height) * 3.8;
      }

      const pointer = { x: 0, y: 0 };
      const onPointerMove = (e: PointerEvent) => {
        pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
        pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
      };
      window.addEventListener('pointermove', onPointerMove, { passive: true });

      const openStart = performance.now();
      let closeStart: number | null = null;
      let openedNotified = false;
      let closedNotified = false;

      const OPEN_ANGLE = -2.92; // ~167° open so book retains natural 3D V-fold

      const renderLoop = () => {
        if (disposed) return;
        frameId = requestAnimationFrame(renderLoop);
        if (document.hidden) return;

        const now = performance.now();
        const tSec = (now - openStart) / 1000;
        const curPhase = phaseRef.current;

        // Dramatic 3/4 camera sweep on emergence + live cursor parallax
        const sweepP = curPhase === 'opening' ? easeOutCubic(Math.min(1, (now - openStart) / 1100)) : 1;
        const baseCamX = (1 - sweepP) * 1.25;
        const baseCamY = (1 - sweepP) * -0.45 + 0.12;
        const targetCamX = baseCamX + pointer.x * 0.52;
        const targetCamY = baseCamY + pointer.y * 0.26;
        camera.position.x += (targetCamX - camera.position.x) * 0.065;
        camera.position.y += (targetCamY - camera.position.y) * 0.065;
        camera.position.z += (currentBaseCamZ + (1 - sweepP) * 0.8 - camera.position.z) * 0.065;
        camera.lookAt(0, 0, 0);

        if (curPhase === 'opening' || curPhase === 'open') {
          const elapsed = now - openStart;
          const moveP = easeOutCubic(Math.min(1, elapsed / 780));
          const hingeP = easeInOutCubic(
            Math.max(0, Math.min(1, (elapsed - 480) / 1050))
          );
          const floatY = curPhase === 'open' ? Math.sin(tSec * 1.4) * 0.032 : 0;

          const scale = 0.72 + 0.28 * moveP;
          bookGroup.scale.setScalar(scale);
          bookGroup.position.set(
            startOffsetX * (1 - moveP) + (bookW / 2) * hingeP,
            startOffsetY * (1 - moveP) + floatY,
            0
          );
          bookGroup.rotation.set(
            0.26 * moveP * (1 - hingeP * 0.55),
            -0.22 * moveP * (1 - hingeP * 0.72),
            0
          );

          coverHinge.rotation.y = OPEN_ANGLE * hingeP;
          shadowMat.opacity = 0.65 * moveP;

          if (elapsed >= 1560 && !openedNotified) {
            openedNotified = true;
            onOpenedRef.current();
          }
        } else if (curPhase === 'closing') {
          if (closeStart === null) closeStart = now;
          const elapsed = now - closeStart;
          const hingeCloseP = easeInOutCubic(Math.min(1, elapsed / 750));
          const moveBackP = easeOutCubic(
            Math.max(0, Math.min(1, (elapsed - 420) / 860))
          );

          const hingeOpen = 1 - hingeCloseP;
          coverHinge.rotation.y = OPEN_ANGLE * hingeOpen;

          const scale = 1 - 0.25 * moveBackP;
          bookGroup.scale.setScalar(scale);
          bookGroup.position.set(
            (bookW / 2) * hingeOpen + startOffsetX * moveBackP,
            startOffsetY * moveBackP,
            0
          );
          bookGroup.rotation.set(
            0.08 * (1 - moveBackP),
            -0.02 * (1 - moveBackP),
            0
          );
          shadowMat.opacity = 0.75 * (1 - moveBackP);

          if (elapsed >= 1300 && !closedNotified) {
            closedNotified = true;
            onClosedRef.current();
          }
        }

        // Bending 3D Page Turn Animation (780ms)
        if (turnStateRef.current.active) {
          const te = now - turnStateRef.current.start;
          const tp = Math.min(1, te / 780);
          const ep = easeInOutCubic(tp);
          turnPageMesh.visible = true;

          const angle =
            turnStateRef.current.dir === 'next'
              ? -Math.PI * ep
              : -Math.PI * (1 - ep);
          turnHinge.rotation.y = angle;

          const posAttr = pagePlaneGeo.attributes.position;
          const bendAmp = Math.sin(tp * Math.PI) * 0.36;
          for (let i = 0; i < posAttr.count; i++) {
            const bx = basePositions[i * 3];
            const by = basePositions[i * 3 + 1];
            const u = Math.max(0, bx / (bookW - 0.14));
            const v = (by + bookH / 2) / bookH;
            const curveZ = Math.sin(u * Math.PI) * bendAmp;
            const cornerLift = u * (1 - v) * bendAmp * 0.35;
            posAttr.setZ(i, curveZ + cornerLift);
          }
          posAttr.needsUpdate = true;

          if (tp >= 1) {
            turnStateRef.current.active = false;
            turnPageMesh.visible = false;
          }
        }

        renderer?.render(scene, camera);
      };

      renderLoop();

      const onResize = () => {
        if (!renderer || !container) return;
        const w = container.clientWidth || window.innerWidth;
        const h = container.clientHeight || window.innerHeight;
        camera.aspect = w / h;
        currentBaseCamZ = getBaseCamZ(w, h);
        camera.position.z = currentBaseCamZ;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      window.addEventListener('resize', onResize);

      cleanupFns.push(() => {
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('resize', onResize);
        backCoverGeo.dispose();
        spineGeo.dispose();
        pagesGeo.dispose();
        pageSurfaceGeo.dispose();
        frontCoverGeo.dispose();
        pagePlaneGeo.dispose();
        shadowGeo.dispose();
        spineMat.dispose();
        boardMat.dispose();
        frontCoverMat.dispose();
        paperTopMat.dispose();
        paperEdgeMat.dispose();
        leftPageMat.dispose();
        rightPageMat.dispose();
        turnPageMat.dispose();
        shadowMat.dispose();
        coverTex.dispose();
        edgeTex.dispose();
        shadowTex.dispose();
        leftPageTex.dispose();
        rightPageTex.dispose();
      });
    };

    void init();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      cleanupFns.forEach((fn) => fn());
      if (renderer) {
        renderer.dispose();
        renderer.domElement.remove();
      }
    };
  }, [book, originRect]);

  return <div ref={containerRef} className="h-full w-full" />;
};
