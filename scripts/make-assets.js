/* ==========================================================
   GiaHao One — Sinh bộ logo vector G1 2.0, icon PNG & og-image.jpg
   Chạy từ thư mục gốc website:
       osascript -l JavaScript scripts/make-assets.js
   ========================================================== */
ObjC.import("Foundation");
ObjC.import("AppKit");

function run() {
  const fm = $.NSFileManager.defaultManager;
  const ROOT = fm.currentDirectoryPath.js;

  const rgb = (r, g, b, a = 1) => $.NSColor.colorWithSRGBRedGreenBlueAlpha(r / 255, g / 255, b / 255, a);
  const DARK = rgb(29, 29, 31);        // #1D1D1F Đen Titan Anode
  const LIGHT = rgb(245, 245, 247);    // #F5F5F7 Trắng bạc
  const ORANGE = rgb(255, 106, 19);    // #FF6A13 Cam tín hiệu EDC
  const DARK_BG = rgb(20, 20, 22);     // #141416 Nền tối
  const MUTED = rgb(110, 110, 115);    // #6E6E73 Xám phụ

  // Tọa độ chuẩn 0..100 (hệ trục SVG: gốc trên-trái)
  const G_PTS = [
    [89.0, 34.5],
    [89.0, 27.48],
    [50.0, 4.97],
    [11.0, 27.48],
    [11.0, 72.52],
    [50.0, 95.03],
    [89.0, 72.52],
    [89.0, 48.0],
    [59.5, 48.0],
    [59.5, 58.0],
    [78.5, 58.0],
    [78.5, 66.45],
    [50.0, 82.91],
    [21.5, 66.45],
    [21.5, 33.55],
    [50.0, 17.09],
    [78.5, 33.55],
    [78.5, 34.5]
  ];
  const G_RAD = [0.4, 2.2, 2.2, 2.2, 2.2, 2.2, 2.2, 0.4, 0.4, 0.4, 0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 0.4];

  const ONE_PTS = [
    [43.5, 26.5],
    [49.5, 26.5],
    [49.5, 70.5],
    [39.5, 70.5],
    [39.5, 39.2],
    [31.5, 43.8],
    [31.5, 33.4]
  ];
  const ONE_RAD = [0.6, 0.5, 0.5, 0.5, 0, 0.5, 0.6];

  const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const unit = (a, b) => {
    const dx = b[0] - a[0], dy = b[1] - a[1];
    const d = Math.hypot(dx, dy) || 1;
    return [dx / d, dy / d, d];
  };

  // Sinh chuỗi SVG <path d="..."> với góc bo vát nhẹ
  const toSvgPath = (pts, rads, ox = 0, oy = 0, scale = 1) => {
    const n = pts.length;
    const M = (p) => `${(ox + p[0] * scale).toFixed(2)},${(oy + p[1] * scale).toFixed(2)}`;
    const segs = [];
    for (let i = 0; i < n; i++) {
      const prev = pts[(i - 1 + n) % n], cur = pts[i], next = pts[(i + 1) % n];
      const r = rads[i] || 0;
      if (r <= 0.05) {
        segs.push(i === 0 ? `M ${M(cur)}` : `L ${M(cur)}`);
      } else {
        const [ux1, uy1, l1] = unit(cur, prev);
        const [ux2, uy2, l2] = unit(cur, next);
        const d = Math.min(r, l1 * 0.4, l2 * 0.4);
        const A = [cur[0] + ux1 * d, cur[1] + uy1 * d];
        const B = [cur[0] + ux2 * d, cur[1] + uy2 * d];
        segs.push(i === 0 ? `M ${M(A)}` : `L ${M(A)}`);
        segs.push(`Q ${M(cur)} ${M(B)}`);
      }
    }
    segs.push("Z");
    return segs.join(" ");
  };

  // Vẽ NSBezierPath từ đa giác SVG (lật Y đúng chuẩn AppKit bottom-up)
  const buildBezier = (pts, rads, left, bottom, size) => {
    const P = (p) => $.NSMakePoint(left + (p[0] / 100) * size, bottom + (1 - p[1] / 100) * size);
    const n = pts.length;
    const path = $.NSBezierPath.bezierPath;
    for (let i = 0; i < n; i++) {
      const prev = pts[(i - 1 + n) % n], cur = pts[i], next = pts[(i + 1) % n];
      const r = rads[i] || 0;
      if (r <= 0.05) {
        if (i === 0) path.moveToPoint(P(cur));
        else path.lineToPoint(P(cur));
      } else {
        const [ux1, uy1, l1] = unit(cur, prev);
        const [ux2, uy2, l2] = unit(cur, next);
        const d = Math.min(r, l1 * 0.4, l2 * 0.4);
        const A = [cur[0] + ux1 * d, cur[1] + uy1 * d];
        const B = [cur[0] + ux2 * d, cur[1] + uy2 * d];
        if (i === 0) path.moveToPoint(P(A));
        else path.lineToPoint(P(A));
        path.curveToPointControlPoint1ControlPoint2(P(B), P(lerp(A, cur, 2 / 3)), P(lerp(B, cur, 2 / 3)));
      }
    }
    path.closePath;
    return path;
  };

  const drawMark = (left, bottom, size, gColor, oneColor) => {
    gColor.setFill;
    buildBezier(G_PTS, G_RAD, left, bottom, size).fill;
    oneColor.setFill;
    buildBezier(ONE_PTS, ONE_RAD, left, bottom, size).fill;
  };

  const canvas = (w, h, draw) => {
    const rep = $.NSBitmapImageRep.alloc.initWithBitmapDataPlanesPixelsWidePixelsHighBitsPerSampleSamplesPerPixelHasAlphaIsPlanarColorSpaceNameBytesPerRowBitsPerPixel(
      null, w, h, 8, 4, true, false, $.NSCalibratedRGBColorSpace, 0, 0);
    const ctx = $.NSGraphicsContext.graphicsContextWithBitmapImageRep(rep);
    $.NSGraphicsContext.saveGraphicsState;
    $.NSGraphicsContext.setCurrentContext(ctx);
    ctx.setImageInterpolation($.NSImageInterpolationHigh);
    $.NSColor.clearColor.set;
    $.NSRectFillUsingOperation($.NSMakeRect(0, 0, w, h), $.NSCompositingOperationCopy);
    draw(w, h);
    ctx.flushGraphics;
    $.NSGraphicsContext.restoreGraphicsState;
    return rep;
  };

  const writeTextFile = (rel, content) => {
    $(content).writeToFileAtomicallyEncodingError(`${ROOT}/${rel}`, true, $.NSUTF8StringEncoding, null);
  };
  const savePNG = (rep, rel) => {
    const data = rep.representationUsingTypeProperties($.NSBitmapImageFileTypePNG, $());
    data.writeToFileAtomically(`${ROOT}/${rel}`, true);
  };
  const saveJPG = (rep, rel, q = 0.88) => {
    const props = $.NSDictionary.dictionaryWithObjectForKey($(q), $.NSImageCompressionFactor);
    const data = rep.representationUsingTypeProperties($.NSBitmapImageFileTypeJPEG, props);
    data.writeToFileAtomically(`${ROOT}/${rel}`, true);
  };
  const drawCenteredText = (str, cx, y, size, weight, color, kern = 0) => {
    const font = $.NSFont.systemFontOfSizeWeight(size, weight);
    const attrs = $.NSDictionary.dictionaryWithObjectsForKeys(
      $([font, color, $(kern)]),
      $([$.NSFontAttributeName, $.NSForegroundColorAttributeName, $.NSKernAttributeName])
    );
    const sz = $(str).sizeWithAttributes(attrs);
    $(str).drawAtPointWithAttributes($.NSMakePoint(cx - sz.width / 2, y), attrs);
  };

  // 1. Sinh 2 file SVG vector gốc (assets/logo-mark.svg & assets/logo.svg)
  const markSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" role="img" aria-label="GiaHao One G1 Mark">
  <path fill="#1D1D1F" d="${toSvgPath(G_PTS, G_RAD)}"/>
  <path fill="#FF6A13" d="${toSvgPath(ONE_PTS, ONE_RAD)}"/>
</svg>\n`;
  writeTextFile("assets/logo-mark.svg", markSvg);

  const logoSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 312" role="img" aria-label="GiaHao One — 6061 CNC Studio">
  <path fill="#1D1D1F" d="${toSvgPath(G_PTS, G_RAD, 94, 14, 1.72)}"/>
  <path fill="#FF6A13" d="${toSvgPath(ONE_PTS, ONE_RAD, 94, 14, 1.72)}"/>
  <text x="180" y="232" text-anchor="middle" font-family="Inter,-apple-system,BlinkMacSystemFont,'Helvetica Neue',Arial,sans-serif" font-weight="800" font-size="38" letter-spacing="4" fill="#1D1D1F">GIAHAO ONE</text>
  <rect x="64" y="251" width="232" height="1.5" rx="0.75" fill="#D2D2D7"/>
  <rect x="158" y="250" width="44" height="3.5" rx="1.75" fill="#FF6A13"/>
  <text x="180" y="280" text-anchor="middle" font-family="Inter,-apple-system,BlinkMacSystemFont,'Helvetica Neue',Arial,sans-serif" font-weight="600" font-size="13.5" letter-spacing="4.5" fill="#6E6E73">6061 CNC · STUDIO</text>
</svg>\n`;
  writeTextFile("assets/logo.svg", logoSvg);

  // 2. assets/logo-mark.png (256x256, nền trong suốt cho navbar & footer 2x retina)
  savePNG(canvas(256, 256, (w, h) => {
    drawMark(12, 12, w - 24, DARK, ORANGE);
  }), "assets/logo-mark.png");

  // 3. assets/logo.png (720x624, tỷ lệ 360:312 khớp width=180 height=156 ở #about, nền trong suốt)
  savePNG(canvas(720, 624, (w, h) => {
    // Biểu tượng G1 kích thước 344x344 ở phía trên (y_svg=14..186 => AppKit bottom=252)
    drawMark((w - 344) / 2, 252, 344, DARK, ORANGE);
    drawCenteredText("GIAHAO ONE", w / 2, 140, 74, 0.56, DARK, 6.5);
    // Thanh kẻ ngang tinh tế + vạch cam trung tâm
    rgb(210, 210, 215).setFill;
    $.NSBezierPath.bezierPathWithRoundedRectXRadiusYRadius($.NSMakeRect(128, 120, 464, 3), 1.5, 1.5).fill;
    ORANGE.setFill;
    $.NSBezierPath.bezierPathWithRoundedRectXRadiusYRadius($.NSMakeRect(316, 118, 88, 7), 3.5, 3.5).fill;
    drawCenteredText("6061 CNC · STUDIO", w / 2, 62, 27, 0.25, MUTED, 6.5);
  }), "assets/logo.png");

  // 4. Favicon 32x32 (nền bo góc trắng sạch + biểu tượng G1)
  savePNG(canvas(32, 32, (w, h) => {
    const bg = $.NSBezierPath.bezierPathWithRoundedRectXRadiusYRadius($.NSMakeRect(0, 0, w, h), 7, 7);
    rgb(255, 255, 255).setFill;
    bg.fill;
    drawMark(2, 2, w - 4, DARK, ORANGE);
  }), "assets/favicon-32.png");

  // 5. App Icons & Touch Icons (nền Đen Titan #141416 + G trắng bạc + 1 Cam tín hiệu)
  const drawDarkIcon = (s, rounded) => {
    const r = rounded ? s * 0.22 : 0;
    const bg = rounded
      ? $.NSBezierPath.bezierPathWithRoundedRectXRadiusYRadius($.NSMakeRect(0, 0, s, s), r, r)
      : $.NSBezierPath.bezierPathWithRect($.NSMakeRect(0, 0, s, s));
    DARK_BG.setFill;
    bg.fill;
    const pad = Math.round(s * 0.14);
    drawMark(pad, pad, s - pad * 2, LIGHT, ORANGE);
  };
  [[180, "assets/apple-touch-icon.png", false], [192, "assets/icon-192.png", true], [512, "assets/icon-512.png", true]]
    .forEach(([s, p, rounded]) => savePNG(canvas(s, s, (w) => drawDarkIcon(w, rounded)), p));

  // 6. OG Banner 1200x630
  const loadImg = (rel) => {
    const d = $.NSData.dataWithContentsOfFile(`${ROOT}/${rel}`);
    if (!d) return null;
    const rep = $.NSBitmapImageRep.imageRepWithData(d);
    const img = $.NSImage.alloc.initWithSize($.NSMakeSize(rep.pixelsWide, rep.pixelsHigh));
    img.addRepresentation(rep);
    return img;
  };
  const bgRel = fm.fileExistsAtPath(`${ROOT}/giahaoone_com/thiet_ke/og_bg_bo3_6061.jpg`)
    ? "giahaoone_com/thiet_ke/og_bg_bo3_6061.jpg"
    : "assets/products/vi_co_khi_edc.jpg";
  const hero = loadImg(bgRel);
  const og = canvas(1200, 630, (w, h) => {
    rgb(14, 14, 16).setFill;
    $.NSBezierPath.fillRect($.NSMakeRect(0, 0, w, h));
    if (hero) {
      const sz = hero.size;
      const drawH = 650;
      const drawW = Math.round((sz.width / sz.height) * drawH);
      hero.drawInRectFromRectOperationFraction($.NSMakeRect(w - drawW + 40, -10, drawW, drawH), $.NSZeroRect, $.NSCompositingOperationSourceOver, 1);
    }
    const grad1 = $.NSGradient.alloc.initWithStartingColorEndingColor(rgb(14, 14, 16, 1), rgb(14, 14, 16, 0.92));
    grad1.drawInRectAngle($.NSMakeRect(0, 0, 440, h), 0);
    const grad2 = $.NSGradient.alloc.initWithStartingColorEndingColor(rgb(14, 14, 16, 0.92), rgb(14, 14, 16, 0));
    grad2.drawInRectAngle($.NSMakeRect(440, 0, 260, h), 0);

    // Huy hiệu G1 mới góc trên-trái (nền tối sang trọng viền mảnh)
    const badge = $.NSBezierPath.bezierPathWithRoundedRectXRadiusYRadius($.NSMakeRect(76, 458, 92, 92), 22, 22);
    rgb(24, 24, 28).setFill;
    badge.fill;
    rgb(255, 255, 255, 0.16).setStroke;
    badge.setLineWidth(1.5);
    badge.stroke;
    drawMark(90, 472, 64, LIGHT, ORANGE);

    const drawPt = (str, x, y, size, weight, color, kern = 0) => {
      const attrs = $.NSDictionary.dictionaryWithObjectsForKeys(
        $([$.NSFont.systemFontOfSizeWeight(size, weight), color, $(kern)]),
        $([$.NSFontAttributeName, $.NSForegroundColorAttributeName, $.NSKernAttributeName]));
      $(str).drawAtPointWithAttributes($.NSMakePoint(x, y), attrs);
    };
    drawPt("GiaHao One", 74, 326, 82, 0.45, LIGHT, -1.5);
    drawPt("Nhôm CNC 6061 · In 3D Kỹ Thuật", 76, 268, 29, 0.25, rgb(215, 215, 220), 0);
    drawPt("Thiết kế & chế tác tại Việt Nam", 76, 222, 26, 0.15, rgb(156, 156, 166), 0);
    ORANGE.setFill;
    $.NSBezierPath.bezierPathWithRoundedRectXRadiusYRadius($.NSMakeRect(76, 142, 46, 4), 2, 2).fill;
    drawPt("giahao.vn", 76, 82, 29, 0.4, ORANGE, 0.3);
  });
  saveJPG(og, "assets/og-image.jpg", 0.88);

  return "✓ Đã sinh xong bộ logo G1 2.0 (SVG + PNG + Icons + og-image.jpg)";
}
