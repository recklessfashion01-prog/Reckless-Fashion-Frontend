const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

async function generateAllLogos() {
  const sourceJpegPath = path.resolve(__dirname, '../../loooooogggoooo.jpeg');
  if (!fs.existsSync(sourceJpegPath)) {
    throw new Error('Source file not found at: ' + sourceJpegPath);
  }

  console.log('Reading source image:', sourceJpegPath);

  // 1. Copy original source file directly to public
  fs.copyFileSync(sourceJpegPath, path.resolve(__dirname, '../public/loooooogggoooo.jpeg'));
  fs.copyFileSync(sourceJpegPath, path.resolve(__dirname, '../public/reckless-symbol-original.jpeg'));
  fs.copyFileSync(sourceJpegPath, path.resolve(__dirname, '../public/image/loooooogggoooo.jpeg'));

  // 2. Analyze source image to find full uncut emblem bounds
  const { data, info } = await sharp(sourceJpegPath)
    .raw()
    .toBuffer({ resolveWithObject: true });

  let minX = info.width, maxX = 0, minY = info.height, maxY = 0;
  for (let y = 0; y < info.height; y++) {
    for (let x = 0; x < info.width; x++) {
      const idx = (y * info.width + x) * info.channels;
      const r = data[idx], g = data[idx + 1], b = data[idx + 2];
      const lum = Math.max(r, g, b);
      if (lum > 8) { // Capture every faint splatter droplet
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  console.log('Emblem Bounding Box:', { minX, maxX, minY, maxY, w: maxX - minX + 1, h: maxY - minY + 1 });

  // Add 40px safe breathing room on all sides so absolutely nothing is cut off
  const pad = 40;
  const cropW = (maxX - minX + 1);
  const cropH = (maxY - minY + 1);
  const symbolSize = Math.max(cropW, cropH) + pad * 2;

  const symbolBuf = Buffer.alloc(symbolSize * symbolSize * 4, 0);
  const offsetX = Math.round((symbolSize - cropW) / 2);
  const offsetY = Math.round((symbolSize - cropH) / 2);

  for (let y = minY; y <= maxY; y++) {
    for (let x = minX; x <= maxX; x++) {
      const srcIdx = (y * info.width + x) * info.channels;
      const r = data[srcIdx], g = data[srcIdx + 1], b = data[srcIdx + 2];
      const lum = 0.299 * r + 0.587 * g + 0.114 * b;

      const dstX = offsetX + (x - minX);
      const dstY = offsetY + (y - minY);
      const dstIdx = (dstY * symbolSize + dstX) * 4;

      if (lum > 6) {
        // High quality antialiasing alpha mapping
        const alpha = Math.min(255, Math.max(0, Math.round((lum - 6) / (200 - 6) * 255)));
        symbolBuf[dstIdx] = 255;
        symbolBuf[dstIdx + 1] = 255;
        symbolBuf[dstIdx + 2] = 255;
        symbolBuf[dstIdx + 3] = alpha;
      }
    }
  }

  // Save standalone symbol
  const symbolPng = await sharp(symbolBuf, { raw: { width: symbolSize, height: symbolSize, channels: 4 } })
    .png({ quality: 100 })
    .toBuffer();

  fs.writeFileSync(path.resolve(__dirname, '../public/reckless-symbol-white.png'), symbolPng);
  fs.writeFileSync(path.resolve(__dirname, '../public/image/reckless-symbol-white.png'), symbolPng);

  // Favicon (256x256 square)
  const faviconBuf = await sharp(symbolPng)
    .resize(256, 256, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer();
  fs.writeFileSync(path.resolve(__dirname, '../public/favicon.png'), faviconBuf);

  // 3. Create Wordmark SVG & Buffer
  const wordmarkSvg = `
    <svg width="700" height="220" viewBox="0 0 700 220" xmlns="http://www.w3.org/2000/svg">
      <style>
        .brand-title {
          font-family: 'Bebas Neue', 'Oswald', 'Impact', sans-serif;
          font-size: 136px;
          font-weight: 900;
          fill: #ffffff;
          letter-spacing: 0.12em;
        }
        .brand-tagline {
          font-family: 'Space Grotesk', 'Courier New', monospace, sans-serif;
          font-size: 26px;
          font-weight: 700;
          fill: #d8ff00;
          letter-spacing: 0.32em;
        }
      </style>
      <text x="350" y="130" class="brand-title" text-anchor="middle">RECKLESS</text>
      <text x="350" y="185" class="brand-tagline" text-anchor="middle">LOUD. YOUNG. RECKLESS.</text>
    </svg>
  `;
  const wordmarkPng = await sharp(Buffer.from(wordmarkSvg)).png().toBuffer();
  fs.writeFileSync(path.resolve(__dirname, '../public/reckless-wordmark-white.png'), wordmarkPng);
  fs.writeFileSync(path.resolve(__dirname, '../public/image/reckless-wordmark-white.png'), wordmarkPng);

  // 4. Create Full Stacked Logo (Symbol on top + Wordmark below, generous padding, zero clipping)
  const stackedW = 800;
  const stackedH = 920;
  const scaledSymW = 540;
  const scaledSym = await sharp(symbolPng)
    .resize(scaledSymW, scaledSymW, { fit: 'contain' })
    .toBuffer();

  const scaledWordW = 640;
  const scaledWord = await sharp(wordmarkPng)
    .resize(scaledWordW, null, { fit: 'contain' })
    .toBuffer();
  const scaledWordMeta = await sharp(scaledWord).metadata();

  const symLeft = Math.round((stackedW - scaledSymW) / 2);
  const symTop = 30;
  const wordLeft = Math.round((stackedW - scaledWordW) / 2);
  const wordTop = symTop + scaledSymW + 15;

  const stackedFull = await sharp({
    create: {
      width: stackedW,
      height: stackedH,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 }
    }
  })
    .composite([
      { input: scaledSym, left: symLeft, top: symTop },
      { input: scaledWord, left: wordLeft, top: wordTop }
    ])
    .png({ quality: 100 })
    .toBuffer();

  fs.writeFileSync(path.resolve(__dirname, '../public/reckless-logo-white.png'), stackedFull);
  fs.writeFileSync(path.resolve(__dirname, '../public/image/reckless-logo-white.png'), stackedFull);
  fs.writeFileSync(path.resolve(__dirname, '../public/image/Logoo1.png'), stackedFull);
  fs.writeFileSync(path.resolve(__dirname, '../public/logo.png'), stackedFull);

  // 5. Create Horizontal Lockup (Symbol on left, Typography on right)
  const horizSymSize = 280;
  const horizSym = await sharp(symbolPng)
    .resize(horizSymSize, horizSymSize, { fit: 'contain' })
    .toBuffer();

  const horizWordW = 520;
  const horizWord = await sharp(wordmarkPng)
    .resize(horizWordW, null, { fit: 'contain' })
    .toBuffer();
  const horizWordMeta = await sharp(horizWord).metadata();

  const horizGap = 30;
  const horizW = 40 + horizSymSize + horizGap + horizWordW + 40;
  const horizH = horizSymSize + 60;

  const horizLeftSym = 40;
  const horizTopSym = 30;
  const horizLeftWord = horizLeftSym + horizSymSize + horizGap;
  const horizTopWord = Math.round((horizH - horizWordMeta.height) / 2);

  const horizontalFull = await sharp({
    create: {
      width: horizW,
      height: horizH,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 }
    }
  })
    .composite([
      { input: horizSym, left: horizLeftSym, top: horizTopSym },
      { input: horizWord, left: horizLeftWord, top: horizTopWord }
    ])
    .png({ quality: 100 })
    .toBuffer();

  fs.writeFileSync(path.resolve(__dirname, '../public/reckless-horizontal-white.png'), horizontalFull);
  fs.writeFileSync(path.resolve(__dirname, '../public/image/reckless-horizontal-white.png'), horizontalFull);

  console.log('✅ ALL LOGO ASSETS GENERATED FLAWLESSLY WITH COMPLETE, UNCUT EMBLEM!');
}

generateAllLogos().catch(console.error);
