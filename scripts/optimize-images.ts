import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const PUBLIC_IMAGES = path.join(process.cwd(), 'docs', 'public', 'images');

async function optimizeLogos() {
  const srcDir = path.join(PUBLIC_IMAGES, 'logos');
  const outDir = path.join(PUBLIC_IMAGES, 'logos-opt');
  fs.mkdirSync(outDir, { recursive: true });

  let totalBefore = 0;
  let totalAfter = 0;

  for (const file of fs.readdirSync(srcDir)) {
    const full = path.join(srcDir, file);
    if (!fs.statSync(full).isFile()) continue;
    const ext = path.extname(file).toLowerCase();
    const base = path.basename(file, ext);

    if (ext === '.svg') {
      // SVG 已极轻量，直接保留原目录路径使用
      continue;
    }

    if (ext === '.png' || ext === '.webp' || ext === '.jpg' || ext === '.jpeg') {
      const beforeSize = fs.statSync(full).size;
      totalBefore += beforeSize;
      const outPath = path.join(outDir, `${base}.webp`);
      await sharp(full)
        .resize(256, 256, { fit: 'cover', withoutEnlargement: true })
        .webp({ quality: 84 })
        .toFile(outPath);
      const afterSize = fs.statSync(outPath).size;
      totalAfter += afterSize;
    }
  }
  console.log(
    `Logos optimized: ${(totalBefore / 1024 / 1024).toFixed(2)} MB -> ${(totalAfter / 1024).toFixed(1)} KB`
  );
}

async function optimizeEvidenceDir(subDir: string) {
  const srcDir = path.join(PUBLIC_IMAGES, subDir);
  const outDir = path.join(PUBLIC_IMAGES, 'webp', subDir);
  fs.mkdirSync(outDir, { recursive: true });

  let count = 0;
  let totalBefore = 0;
  let totalAfter = 0;

  for (const file of fs.readdirSync(srcDir)) {
    const full = path.join(srcDir, file);
    if (!fs.statSync(full).isFile()) continue;
    const ext = path.extname(file).toLowerCase();
    if (!['.png', '.jpg', '.jpeg'].includes(ext)) continue;

    const base = path.basename(file, ext);
    const outPath = path.join(outDir, `${base}.webp`);
    const beforeSize = fs.statSync(full).size;
    totalBefore += beforeSize;

    // 原始文件保持只读不变，仅生成 WebP 展示副本
    await sharp(full)
      .resize({ width: 1122, withoutEnlargement: true })
      .webp({ quality: 82 })
      .toFile(outPath);

    totalAfter += fs.statSync(outPath).size;
    count++;
  }
  console.log(
    `Evidence (${subDir}) ${count} files -> WebP: ${(totalBefore / 1024 / 1024).toFixed(2)} MB -> ${(totalAfter / 1024 / 1024).toFixed(2)} MB`
  );
}

async function main() {
  await optimizeLogos();
  await optimizeEvidenceDir('speedtests');
  await optimizeEvidenceDir('guangsu-miaoko');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
