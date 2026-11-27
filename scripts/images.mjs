import { existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';
import { education, projects } from '../src/content.mjs';

export async function prepareImages(output) {
  mkdirSync(output, { recursive: true });
  const images = projects.map(({ slug, image }) => ({ slug, ...image }));
  for (const degree of education) {
    if (degree.image) images.push({ slug: 'degree', ...degree.image });
  }
  for (const { slug, file } of images) {
    if (!existsSync(file)) continue;
    for (const width of [320, 640, 1200]) {
      await sharp(file).rotate().resize({ width, withoutEnlargement: true })
        .webp({ quality: 86 }).toFile(join(output, `${slug}-${width}.webp`));
    }
  }
  if (!existsSync('Portfolio.jpg')) return;
  const { width, height } = await sharp('Portfolio.jpg').metadata();
  const crop = { left: Math.round(width * .30), top: Math.round(height * .28),
    width: Math.round(width * .46), height: Math.round(width * .49) };
  for (const size of [220, 440]) {
    await sharp('Portfolio.jpg').extract(crop).resize({ width: size }).webp({ quality: 87 })
      .toFile(join(output, `portrait-${size}.webp`));
  }
  await sharp('Portfolio.jpg').rotate().resize({ width: 1200, withoutEnlargement: true })
    .webp({ quality: 86 }).toFile(join(output, 'portrait-full.webp'));
}
