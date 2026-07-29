const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

// CRC32 Table
const crcTable = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) {
    c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
  }
  crcTable[n] = c;
}

function crc32(buf) {
  let crc = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    crc = crcTable[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function makeChunk(type, data) {
  const lenBuf = Buffer.alloc(4);
  lenBuf.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.alloc(4);
  const crcVal = crc32(Buffer.concat([typeBuf, data]));
  crcBuf.writeUInt32BE(crcVal, 0);
  return Buffer.concat([lenBuf, typeBuf, data, crcBuf]);
}

function createPng(width, height, getPixelFn) {
  const rawData = Buffer.alloc(height * (1 + width * 4));
  let offset = 0;
  for (let y = 0; y < height; y++) {
    rawData[offset++] = 0; // Filter type 0
    for (let x = 0; x < width; x++) {
      const [r, g, b, a = 255] = getPixelFn(x, y);
      rawData[offset++] = r;
      rawData[offset++] = g;
      rawData[offset++] = b;
      rawData[offset++] = a;
    }
  }

  const compressedData = zlib.deflateSync(rawData);

  const header = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0; // compression
  ihdr[11] = 0; // filter
  ihdr[12] = 0; // interlace

  const ihdrChunk = makeChunk('IHDR', ihdr);
  const idatChunk = makeChunk('IDAT', compressedData);
  const iendChunk = makeChunk('IEND', Buffer.alloc(0));

  return Buffer.concat([header, ihdrChunk, idatChunk, iendChunk]);
}

function generateAppIcon(size) {
  return createPng(size, size, (x, y) => {
    const cx = size / 2;
    const cy = size / 2;
    const radius = size * 0.36;
    const distSq = (x - cx) * (x - cx) + (y - cy) * (y - cy);

    if (distSq <= radius * radius) {
      const dist = Math.sqrt(distSq);
      const strokeWidth = size * 0.04;
      if (dist >= radius - strokeWidth) {
        return [174, 226, 57]; // Cor4 #AEE239
      }
      if (Math.abs(dist - radius * 0.5) < strokeWidth * 0.5 || Math.abs(x - cx) < strokeWidth * 0.4) {
        return [174, 226, 57];
      }
      return [255, 255, 255];
    }
    return [0, 168, 198]; // Cor1 #00A8C6
  });
}

function generateSplash(width, height) {
  return createPng(width, height, (x, y) => {
    const cx = width / 2;
    const cy = height / 2;
    const iconSize = Math.min(width, height) * 0.18;
    const radius = iconSize / 2;
    const distSq = (x - cx) * (x - cx) + (y - cy) * (y - cy);

    if (distSq <= radius * radius) {
      const dist = Math.sqrt(distSq);
      const strokeWidth = iconSize * 0.05;
      if (dist >= radius - strokeWidth) {
        return [174, 226, 57];
      }
      if (Math.abs(dist - radius * 0.5) < strokeWidth * 0.5) {
        return [174, 226, 57];
      }
      return [0, 168, 198];
    }
    return [249, 242, 231]; // Cor3 #F9F2E7
  });
}

console.log("Generating PWA Assets...");
const targetDir = __dirname;

fs.writeFileSync(path.join(targetDir, 'apple-touch-icon.png'), generateAppIcon(180));
fs.writeFileSync(path.join(targetDir, 'icon-192.png'), generateAppIcon(192));
fs.writeFileSync(path.join(targetDir, 'icon-512.png'), generateAppIcon(512));

const splashes = [
  { name: 'splash-1170x2532.png', w: 1170, h: 2532 },
  { name: 'splash-1284x2778.png', w: 1284, h: 2778 },
  { name: 'splash-1179x2556.png', w: 1179, h: 2556 },
  { name: 'splash-1290x2796.png', w: 1290, h: 2796 },
  { name: 'splash-828x1792.png', w: 828, h: 1792 },
  { name: 'splash-750x1334.png', w: 750, h: 1334 }
];

splashes.forEach(s => {
  fs.writeFileSync(path.join(targetDir, s.name), generateSplash(s.w, s.h));
  console.log(`Created ${s.name}`);
});

console.log("All PWA Assets generated successfully!");
