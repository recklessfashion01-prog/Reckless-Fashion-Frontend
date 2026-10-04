const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

async function process() {
  const logoPath = path.resolve(__dirname, '../public/reckless-logo-white.png');
  const img = sharp(logoPath);
  const meta = await img.metadata();
  const { data, info } = await img.raw().toBuffer({ resolveWithObject: true });

  // Find split line
  let bestY = 0;
  let minCount = Infinity;
  for (let y = Math.floor(info.height * 0.5); y < Math.floor(info.height * 0.75); y++) {
    let count = 0;
    for (let x = 0; x < info.width; x++) {
      if (data[(y * info.width + x) * 4 + 3] > 20) count++;
    }
    if (count < minCount) {
      minCount = count;
      bestY = y;
    }
  }
  console.log('Split row in reckless-logo-white.png:', bestY, 'count:', minCount);

  // 1. Symbol
  const symbolBuf = await sharp(logoPath)
    .extract({ left: 0, top: 0, width: info.width, height: bestY })
    .trim()
    .png({ quality: 100 })
    .toBuffer();
  fs.writeFileSync(path.resolve(__dirname, '../public/reckless-symbol-white.png'), symbolBuf);

  // 2. Wordmark
  const wordmarkBuf = await sharp(logoPath)
    .extract({ left: 0, top: bestY, width: info.width, height: info.height - bestY })
    .trim()
    .png({ quality: 100 })
    .toBuffer();
  fs.writeFileSync(path.resolve(__dirname, '../public/reckless-wordmark-white.png'), wordmarkBuf);

  // 3. Horizontal lockup
  const symMeta = await sharp(symbolBuf).metadata();
  const wordMeta = await sharp(wordmarkBuf).metadata();

  const symH = 300;
  const scaledSym = await sharp(symbolBuf).resize({ height: symH }).toBuffer();
  const scaledSymMeta = await sharp(scaledSym).metadata();

  const wordH = Math.round(symH * 0.55);
  const scaledWord = await sharp(wordmarkBuf).resize({ height: wordH }).toBuffer();
  const scaledWordMeta = await sharp(scaledWord).metadata();

  const gap = 36;
  const totalW = scaledSymMeta.width + gap + scaledWordMeta.width;
  const totalH = symH;

  const horizontalBuf = await sharp({
    create: {
      width: totalW,
      height: totalH,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 }
    }
  }).composite([
    { input: scaledSym, left: 0, top: 0 },
    { input: scaledWord, left: scaledSymMeta.width + gap, top: Math.round((totalH - scaledWordMeta.height) / 2) }
  ]).png({ quality: 100 }).toBuffer();

  fs.writeFileSync(path.resolve(__dirname, '../public/reckless-horizontal-white.png'), horizontalBuf);

  // Copy images to public/image/ as well so backward compatible
  fs.writeFileSync(path.resolve(__dirname, '../public/image/reckless-symbol-white.png'), symbolBuf);
  fs.writeFileSync(path.resolve(__dirname, '../public/image/reckless-logo-white.png'), fs.readFileSync(logoPath));
  fs.writeFileSync(path.resolve(__dirname, '../public/image/Logoo1.png'), fs.readFileSync(logoPath));

  console.log('All transparent logo variations created successfully!');
}

process().catch(console.error);
