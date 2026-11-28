// Kazu · Japan in numbers — hand-in program (Node 22, standard library only).
// Copies the static site (app/) and its screenshots (screenshots/) to the output folder and writes dossier.json with
// the vendored make.fun library, which the judge reads. Outside the grader, MAKEFUN_OUTPUT_DIR replaces /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const root = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Fail loudly, before writing anything, if the hand-in is incomplete: the site's page and 3-4 screenshots.
if (!existsSync(join(root, 'app', 'index.html'))) throw new Error('app/index.html is missing');
const shots = existsSync(join(root, 'screenshots')) ? readdirSync(join(root, 'screenshots')).filter((f) => /\.(png|jpe?g)$/i.test(f)) : [];
if (shots.length < 3 || shots.length > 4) throw new Error(`screenshots/ needs 3 or 4 images, found ${shots.length}`);

mkdirSync(out, { recursive: true });
cpSync(join(root, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(root, 'screenshots'))) cpSync(join(root, 'screenshots'), join(out, 'screenshots'), { recursive: true });

// The scorer's caps: 160 KiB of source text, 3-4 screenshots of at most 256 KiB, 993 app entries, 16 MiB of app files.
const dossier = buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(out, 'dossier.json'), dossier);
