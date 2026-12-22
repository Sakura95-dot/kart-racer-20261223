// Neon Harbor Grand Prix — 霓虹港湾大奖赛
// Entry point for the make.fun kart-racer bounty: builds the dossier
// (game source + screenshots) into MAKEFUN_OUTPUT_DIR using the
// vendored kit helper, then sanity-checks what it produced.
import { mkdirSync, writeFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DOSSIER_MAX_BYTES } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, 'out');

// Caps mirroring the bounty gate: a single-file game well under the
// size limit, four screenshots, dossier text with room to spare.
const CAPS = {
  text_max_bytes: 2 * 1024 * 1024,
  screenshots: { max: 4, max_bytes: 1024 * 1024 },
  game_max_files: 8,
  game_max_bytes: 1024 * 1024,
  game_path_max_bytes: 200,
};

function main(): void {
  const gameFile = join(here, 'game', 'index.html');
  const gameBytes = statSync(gameFile).size;
  if (gameBytes === 0) throw new Error('game/index.html is empty');

  const dossier = buildDossier(here, CAPS);
  if (dossier.length === 0) throw new Error('dossier came out empty');
  if (dossier.length > DOSSIER_MAX_BYTES) {
    throw new Error(`dossier is ${dossier.length} bytes, over the ${DOSSIER_MAX_BYTES} cap`);
  }

  mkdirSync(outDir, { recursive: true });
  const outFile = join(outDir, 'dossier.md');
  writeFileSync(outFile, dossier);
  console.log(`kart-racer-20261223: game ${gameBytes} bytes, dossier ${dossier.length} bytes -> ${outFile}`);
}

main();
