type Rectangle = { x: number; y: number; width: number; height: number };

async function renderSymbolImage(output: HTMLElement): Promise<Blob> {
  await document.fonts.ready;
  if (!output.isConnected) throw new Error('Output is no longer visible.');

  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Image rendering is unavailable.');

  const bars: Rectangle[] = [];
  for (const bar of output.querySelectorAll('.ol-l1, .ol-l2, .ol-l3')) {
    const { x, y, width, height } = bar.getBoundingClientRect();
    if (width && height) bars.push({ x, y, width, height });
  }

  const letters: { text: string; font: string; x: number; baseline: number }[] = [];
  const bounds = [...bars];
  const walker = document.createTreeWalker(output, NodeFilter.SHOW_TEXT);
  const range = document.createRange();

  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const text = node.textContent ?? '';
    if (!text.trim() || !node.parentElement) continue;

    const style = getComputedStyle(node.parentElement);
    const font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    context.font = font;

    // A text node can wrap on a narrow screen. Use the displayed position of each line.
    const lines: { top: number; left: number; text: string }[] = [];
    let offset = 0;
    for (const character of text) {
      range.setStart(node, offset);
      offset += character.length;
      range.setEnd(node, offset);
      const { left, top, height } = range.getBoundingClientRect();
      if (!height) continue;

      const line = lines.at(-1);
      if (line?.top === top) line.text += character;
      else lines.push({ left, top, text: character });
    }

    for (const line of lines) {
      const value = line.text.trimEnd();
      if (!value.trim()) continue;
      const metrics = context.measureText(value);
      const baseline = line.top + metrics.fontBoundingBoxAscent;

      letters.push({ text: value, font, x: line.left, baseline });
      bounds.push({
        x: line.left - metrics.actualBoundingBoxLeft,
        y: baseline - metrics.actualBoundingBoxAscent,
        width: metrics.actualBoundingBoxLeft + metrics.actualBoundingBoxRight,
        height: metrics.actualBoundingBoxAscent + metrics.actualBoundingBoxDescent,
      });
    }
  }

  if (!bounds.length) throw new Error('There is no symbol to copy.');

  const padding = 4;
  const scale = 3;
  const left = Math.floor(Math.min(...bounds.map(({ x }) => x))) - padding;
  const top = Math.floor(Math.min(...bounds.map(({ y }) => y))) - padding;
  const right = Math.ceil(Math.max(...bounds.map(({ x, width }) => x + width))) + padding;
  const bottom = Math.ceil(Math.max(...bounds.map(({ y, height }) => y + height))) + padding;
  canvas.width = (right - left) * scale;
  canvas.height = (bottom - top) * scale;

  context.scale(scale, scale);
  context.translate(-left, -top);
  context.fillStyle = '#000';
  for (const { x, y, width, height } of bars) context.fillRect(x, y, width, height);
  for (const { text, font, x, baseline } of letters) {
    context.font = font;
    context.fillText(text, x, baseline);
  }

  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error('Could not create the PNG.'));
    }, 'image/png');
  });
}

export async function copySymbolImage(output: HTMLElement, filename: string) {
  const png = renderSymbolImage(output);
  if (navigator.clipboard?.write && typeof ClipboardItem !== 'undefined') {
    try {
      // Give the browser the promise during the click's user activation, especially in Safari.
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': png })]);
      return 'Image copied';
    } catch {
      // Offer the same PNG as a file when the browser denies image clipboard access.
    }
  }

  const url = URL.createObjectURL(await png);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 30_000);
  return 'PNG downloaded';
}
