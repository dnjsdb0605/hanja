/**
 * 화면의 SVG를 PNG 그림 파일로 내려받아요.
 * 그림으로 바꾼 SVG 안에서는 웹 글꼴을 쓸 수 없어서, 글(<text>)은 빼 두었다가 캔버스에 따로 써요.
 */
export async function saveSvg(svg: SVGSVGElement, name: string, scale = 2): Promise<void> {
  const { width, height } = svg.viewBox.baseVal;
  const copy = svg.cloneNode(true) as SVGSVGElement;
  copy.querySelectorAll('text, .only-print').forEach((x) => x.remove());
  copy.setAttribute('width', String(width * scale));
  copy.setAttribute('height', String(height * scale));
  const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(copy)], { type: 'image/svg+xml' }));
  try {
    const img = new Image();
    await new Promise((ok, no) => {
      img.onload = ok;
      img.onerror = no;
      img.src = url;
    });
    const canvas = document.createElement('canvas');
    canvas.width = width * scale;
    canvas.height = height * scale;
    const ctx = canvas.getContext('2d')!;
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    const root = svg.getScreenCTM()!.inverse();
    for (const t of svg.querySelectorAll('text')) {
      if (t.closest('.only-print')) continue;
      const at = (k: string) => t.getAttribute(k) ?? '';
      const text = t.textContent ?? '';
      const look = getComputedStyle(t);
      ctx.font = `${look.fontWeight} ${at('font-size')}px ${look.fontFamily}`;
      await document.fonts.load(ctx.font, text).catch(() => {});
      // 그림 속의 글은 그림이 놓인 자리와 크기를 따라가요
      const m = root.multiply(t.getScreenCTM()!);
      ctx.setTransform(m.a * scale, m.b * scale, m.c * scale, m.d * scale, m.e * scale, m.f * scale);
      ctx.fillStyle = at('fill');
      ctx.textAlign = at('text-anchor') === 'middle' ? 'center' : at('text-anchor') === 'end' ? 'right' : 'left';
      ctx.fillText(text, Number(at('x')), Number(at('y')));
    }
    const png = await new Promise<Blob | null>((r) => canvas.toBlob(r, 'image/png'));
    if (!png) throw new Error('png');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(png);
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 60000);
  } finally {
    URL.revokeObjectURL(url);
  }
}
