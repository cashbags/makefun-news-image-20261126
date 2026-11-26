// news-image-20261126 — entrypoint (Node 22, standard library only).
//
// The entry is one image, entry.png, shipped in this repository beside this
// file. Running the program copies that image to the output directory the
// grader provides ($MAKEFUN_OUTPUT_DIR, default /output). Before writing
// anything it validates the shipped file: the eight-byte PNG signature, the
// IHDR chunk with width and height of at most 1024 each, and a total size of
// at most 1 MiB. The program reads nothing else, touches no network, and
// writes the same bytes on every run, so two runs are byte-identical.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const MAX_FILE_BYTES = 1048576; // 1 MiB
const MAX_DIMENSION = 1024;

const repoRoot = dirname(fileURLToPath(import.meta.url));
const shipped = join(repoRoot, 'entry.png');
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const destination = join(outDir, 'entry.png');

function fail(message) {
  throw new Error('entry.png failed validation: ' + message);
}

function readAndValidate() {
  const bytes = readFileSync(shipped);
  if (bytes.length < 33) fail('file is shorter than a PNG header');
  if (!bytes.subarray(0, 8).equals(PNG_MAGIC)) fail('bad PNG signature');
  if (bytes.readUInt32BE(12) !== 0x49484452) fail('no IHDR chunk after signature');
  const width = bytes.readUInt32BE(16);
  const height = bytes.readUInt32BE(20);
  if (width > MAX_DIMENSION || height > MAX_DIMENSION) {
    fail(`dimensions ${width}x${height} exceed the ${MAX_DIMENSION}x${MAX_DIMENSION} cap`);
  }
  if (bytes.length > MAX_FILE_BYTES) {
    fail(`size ${bytes.length} bytes exceeds the 1 MiB cap`);
  }
  return { bytes, width, height };
}

const { bytes, width, height } = readAndValidate();
mkdirSync(outDir, { recursive: true });
copyFileSync(shipped, destination);

// The copy must land whole: same byte count on disk as the source.
if (statSync(destination).size !== bytes.length) fail('copy is incomplete');
console.log(`wrote ${destination} (${width}x${height}, ${bytes.length} bytes)`);
