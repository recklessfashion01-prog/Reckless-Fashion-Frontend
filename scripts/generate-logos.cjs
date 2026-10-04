const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

async function buildLogos() {
  const logoPath = path.resolve(__dirname, '../public/reckless-logo-white.png');
  const fullBuffer = fs.readFileSync(logoPath);
  const meta = await sharp(fullBuffer).metadata();
  const width = meta.width;
  const height = meta.height;

  // Exact art crop bounds with 20px padding around authentic artwork
  const cropLeft = 860;
  const cropTop = 60;
  const cropWidth = 1130;
  const cropHeight = 1260;

  // 1. Tightly cropped Stacked Logo (Symbol + Text)
  const stackedRaw = await sharp(fullBuffer)
    .extract({ left: cropLeft, top: cropTop, width: cropWidth, height: cropHeight })
    .png()
    .toBuffer();
  const stackedBuf = await sharp(stackedRaw).trim().png({ quality: 100 }).toBuffer();
  fs.writeFileSync(path.resolve(__dirname, '../public/reckless-logo-white.png'), stackedBuf);
  fs.writeFileSync(path.resolve(__dirname, '../public/image/reckless-logo-white.png'), stackedBuf);
  fs.writeFileSync(path.resolve(__dirname, '../public/image/Logoo1.png'), stackedBuf);
  fs.writeFileSync(path.resolve(__dirname, '../public/logo.png'), stackedBuf);

  // 2. Symbol only (top part up to Y = 822)
  const symH = 822 - cropTop;
  const symbolRaw = await sharp(fullBuffer)
    .extract({ left: cropLeft, top: cropTop, width: cropWidth, height: symH })
    .png()
    .toBuffer();
  const symbolBuf = await sharp(symbolRaw).trim().png({ quality: 100 }).toBuffer();
  fs.writeFileSync(path.resolve(__dirname, '../public/reckless-symbol-white.png'), symbolBuf);
  fs.writeFileSync(path.resolve(__dirname, '../public/image/reckless-symbol-white.png'), symbolBuf);

  // 3. Wordmark only (from Y = 828 to bottom)
  const wordY = 828;
  const wordH = (cropTop + cropHeight) - wordY;
  const wordmarkRaw = await sharp(fullBuffer)
    .extract({ left: cropLeft, top: wordY, width: cropWidth, height: wordH })
    .png()
    .toBuffer();
  const wordmarkBuf = await sharp(wordmarkRaw).trim().png({ quality: 100 }).toBuffer();
  fs.writeFileSync(path.resolve(__dirname, '../public/reckless-wordmark-white.png'), wordmarkBuf);
  fs.writeFileSync(path.resolve(__dirname, '../public/image/reckless-wordmark-white.png'), wordmarkBuf);

  // 4. Horizontal Lockup (Symbol on left, Wordmark on right, perfectly proportioned)
  const targetSymH = 280;
  const scaledSym = await sharp(symbolBuf).resize({ height: targetSymH }).png().toBuffer();
  const sMeta = await sharp(scaledSym).metadata();

  const targetWordH = Math.round(targetSymH * 0.48);
  const scaledWord = await sharp(wordmarkBuf).resize({ height: targetWordH }).png().toBuffer();
  const wMeta = await sharp(scaledWord).metadata();

  const gap = 28;
  const canvasW = sMeta.width + gap + wMeta.width + 40;
  const canvasH = targetSymH + 40;

  const symLeft = 20;
  const symTop = 20;
  const wordLeft = symLeft + sMeta.width + gap;
  const wordTop = Math.round((canvasH - wMeta.height) / 2);

  const horizontalRaw = await sharp({
    create: {
      width: canvasW,
      height: canvasH,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 }
    }
  })
    .composite([
      { input: scaledSym, left: symLeft, top: symTop },
      { input: scaledWord, left: wordLeft, top: wordTop }
    ])
    .png()
    .toBuffer();

  const horizontalBuf = await sharp(horizontalRaw).trim().png({ quality: 100 }).toBuffer();
  fs.writeFileSync(path.resolve(__dirname, '../public/reckless-horizontal-white.png'), horizontalBuf);
  fs.writeFileSync(path.resolve(__dirname, '../public/image/reckless-horizontal-white.png'), horizontalBuf);

  console.log('SUCCESS: Generated all clean cropped assets!');
}

buildLogos().catch(console.error);
