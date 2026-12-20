/**
 * Roxsel Tickets v5 — Fast Retina Canvas + Non-Blocking SeatLayer Cloud Runtime
 * Mirrors generator/assets/seatlayer-runtime-v4.js with British English (en-GB)
 * number formatting so inline & external runtimes stay 100% identical.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const RUNTIME_PATH = path.resolve(__dirname, '..', 'assets', 'seatlayer-runtime-v4.js');

export function buildSeatLayerRuntimeV3() {
  if (fs.existsSync(RUNTIME_PATH)) {
    return fs.readFileSync(RUNTIME_PATH, 'utf8');
  }
  throw new Error(`Missing SeatLayer runtime source: ${RUNTIME_PATH}`);
}
