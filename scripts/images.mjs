// Compress pictures for the web: every .jpg/.jpeg/.png in assets/images and <event>/images becomes
// <name>.webp (1600 px wide) + <name>-800.webp (phones), then the original is removed.
// Needs ffmpeg on the PATH. Run: npm run images
import { readdirSync, existsSync, unlinkSync, statSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';

const dirs = ['assets/images', ...readdirSync('.').filter((d) => existsSync(join(d, 'images')) && d !== 'assets').map((d) => join(d, 'images'))];
for (const dir of dirs) {
  for (const f of readdirSync(dir).filter((f) => /\.(jpe?g|png)$/i.test(f))) {
    const src = join(dir, f), base = join(dir, f.replace(/\.\w+$/, ''));
    for (const [w, out] of [[1600, `${base}.webp`], [800, `${base}-800.webp`]]) {
      execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-i', src, '-vf', `scale='min(${w},iw)':-2`, '-c:v', 'libwebp', '-quality', '72', out]);
    }
    console.log(`${src} ${Math.round(statSync(src).size / 1024)} KB -> ${Math.round(statSync(`${base}.webp`).size / 1024)} KB + ${Math.round(statSync(`${base}-800.webp`).size / 1024)} KB`);
    unlinkSync(src);
  }
}
