#!/usr/bin/env node

/**
 * Generate every raster app icon from the canonical Slist.png artwork.
 *
 * Keeping one source prevents Web, Electron, Windows, Android, and iOS
 * packages from drifting back to different product identities.
 */

const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const ROOT = path.join(__dirname, '..');
const SOURCE = path.join(ROOT, 'Slist.png');
const LIGHT_BACKGROUND = { r: 248, g: 249, b: 246, alpha: 1 };

const resolve = (relativePath) => path.join(ROOT, relativePath);

const writePng = async (relativePath, pipeline) => {
  const outputPath = resolve(relativePath);
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  await pipeline.png().toFile(outputPath);
  console.log(`  ${relativePath}`);
};

const resizeSource = (size) =>
  sharp(SOURCE).resize(size, size, { fit: 'cover', position: 'center' });

const makeMark = async (size, color, fillRatio = 0.82) => {
  const maxMarkSize = Math.max(1, Math.round(size * fillRatio));
  const { data, info } = await sharp(SOURCE)
    .greyscale()
    .negate()
    .linear(1.4, -40)
    .trim({ background: '#000000', threshold: 8 })
    .resize(maxMarkSize, maxMarkSize, { fit: 'inside' })
    .raw()
    .toBuffer({ resolveWithObject: true });

  const rgba = Buffer.alloc(info.width * info.height * 4);
  for (let pixel = 0; pixel < info.width * info.height; pixel += 1) {
    rgba[pixel * 4] = color.r;
    rgba[pixel * 4 + 1] = color.g;
    rgba[pixel * 4 + 2] = color.b;
    rgba[pixel * 4 + 3] = data[pixel];
  }

  const mark = await sharp(rgba, {
    raw: { width: info.width, height: info.height, channels: 4 },
  })
    .png()
    .toBuffer();

  return sharp({
    create: {
      width: size,
      height: size,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    },
  }).composite([{ input: mark, gravity: 'center' }]);
};

const makeWideIcon = async (width, height) => {
  const iconSize = Math.round(height * 0.72);
  const icon = await resizeSource(iconSize).png().toBuffer();
  return sharp({
    create: {
      width,
      height,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    },
  }).composite([{ input: icon, gravity: 'center' }]);
};

const buildIco = (images) => {
  const directorySize = 6 + images.length * 16;
  const totalSize =
    directorySize + images.reduce((sum, image) => sum + image.data.length, 0);
  const output = Buffer.alloc(totalSize);

  output.writeUInt16LE(0, 0);
  output.writeUInt16LE(1, 2);
  output.writeUInt16LE(images.length, 4);

  let dataOffset = directorySize;
  images.forEach(({ size, data }, index) => {
    const entryOffset = 6 + index * 16;
    output.writeUInt8(size === 256 ? 0 : size, entryOffset);
    output.writeUInt8(size === 256 ? 0 : size, entryOffset + 1);
    output.writeUInt8(0, entryOffset + 2);
    output.writeUInt8(0, entryOffset + 3);
    output.writeUInt16LE(1, entryOffset + 4);
    output.writeUInt16LE(32, entryOffset + 6);
    output.writeUInt32LE(data.length, entryOffset + 8);
    output.writeUInt32LE(dataOffset, entryOffset + 12);
    data.copy(output, dataOffset);
    dataOffset += data.length;
  });

  return output;
};

const generateSquareSets = async () => {
  const buildSizes = [16, 24, 32, 48, 64, 128, 256, 300, 512, 1024, 1080];
  for (const size of buildSizes) {
    await writePng(`build/icons/${size}x${size}.png`, resizeSource(size));
  }
  for (const size of [300, 1080, 2160]) {
    await writePng(`build/icons/sq${size}x${size}.png`, resizeSource(size));
  }
  await writePng('build/icon.png', resizeSource(512));
  await writePng('electron/assets/icons/icon_256x256.png', resizeSource(256));

  const webTargets = [
    ['src/assets/icons/apple-touch-icon.png', 180],
    ['src/assets/icons/favicon-16x16.png', 16],
    ['src/assets/icons/favicon-32x32.png', 32],
    ['src/assets/icons/favicon-192x192.png', 192],
    ['src/assets/icons/icon-72x72.png', 72],
    ['src/assets/icons/icon-96x96.png', 96],
    ['src/assets/icons/icon-128x128.png', 128],
    ['src/assets/icons/icon-144x144.png', 144],
    ['src/assets/icons/icon-192x192.png', 192],
    ['src/assets/icons/icon-512x512.png', 512],
    ['src/assets/icons/mstile-150x150.png', 150],
  ];
  for (const [target, size] of webTargets) {
    await writePng(target, resizeSource(size));
  }
};

const generateFavicon = async () => {
  const sizes = [16, 32, 48, 64, 128, 256];
  const images = await Promise.all(
    sizes.map(async (size) => ({
      size,
      data: await resizeSource(size).png().toBuffer(),
    })),
  );
  fs.writeFileSync(resolve('src/favicon.ico'), buildIco(images));
  console.log('  src/favicon.ico');
};

const generateAndroidIcons = async () => {
  const densities = [
    ['mdpi', 48, 108],
    ['hdpi', 72, 162],
    ['xhdpi', 96, 216],
    ['xxhdpi', 144, 324],
    ['xxxhdpi', 192, 432],
  ];

  for (const [density, legacySize, foregroundSize] of densities) {
    await writePng(
      `android/app/src/main/res/mipmap-${density}/ic_launcher.png`,
      resizeSource(legacySize),
    );
    await writePng(
      `android/app/src/main/res/mipmap-${density}/ic_launcher_round.png`,
      resizeSource(legacySize),
    );
    await writePng(
      `android/app/src/main/res/mipmap-${density}/ic_launcher_foreground.png`,
      await makeMark(foregroundSize, { r: 0, g: 0, b: 0 }, 0.62),
    );
  }

  for (const [density, size] of [
    ['mdpi', 24],
    ['xhdpi', 48],
    ['xxhdpi', 72],
  ]) {
    await writePng(
      `android/app/src/main/res/drawable-${density}/ic_stat_sp.png`,
      await makeMark(size, { r: 255, g: 255, b: 255 }, 0.84),
    );
  }
};

const generateTrayIcons = async () => {
  for (const [suffix, size] of [
    ['', 16],
    ['@2x', 32],
  ]) {
    await writePng(
      `electron/assets/icons/tray-ico-d${suffix}.png`,
      await makeMark(size, { r: 255, g: 255, b: 255 }, 0.9),
    );
    await writePng(
      `electron/assets/icons/tray-ico-l${suffix}.png`,
      await makeMark(size, { r: 0, g: 0, b: 0 }, 0.9),
    );
    await writePng(
      `electron/assets/icons/indicator/stopped-d${suffix}.png`,
      await makeMark(size, { r: 255, g: 255, b: 255 }, 0.9),
    );
    await writePng(
      `electron/assets/icons/indicator/stopped-l${suffix}.png`,
      await makeMark(size, { r: 0, g: 0, b: 0 }, 0.9),
    );
  }
};

const generateAppxIcons = async () => {
  const appxDirectory = resolve('build/appx');
  const files = fs.readdirSync(appxDirectory).filter((file) => file.endsWith('.png'));
  for (const file of files) {
    const relativePath = `build/appx/${file}`;
    const { width, height } = await sharp(resolve(relativePath)).metadata();
    const pipeline =
      width === height ? resizeSource(width) : await makeWideIcon(width, height);
    await writePng(relativePath, pipeline);
  }
};

const generateIosIcon = async () => {
  await writePng(
    'ios/App/App/Assets.xcassets/AppIcon.appiconset/AppIcon-512@2x.png',
    resizeSource(1024)
      .flatten({ background: LIGHT_BACKGROUND })
      .removeAlpha()
      .toColorspace('srgb'),
  );
};

const main = async () => {
  if (!fs.existsSync(SOURCE)) {
    throw new Error(`Canonical icon is missing: ${SOURCE}`);
  }

  console.log('Generating Slist app icons from Slist.png:');
  await generateSquareSets();
  await generateFavicon();
  await generateAndroidIcons();
  await generateTrayIcons();
  await generateAppxIcons();
  await generateIosIcon();
  console.log('Done. Run npm run generate:mac-icon to refresh build/icon.icns.');
};

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
