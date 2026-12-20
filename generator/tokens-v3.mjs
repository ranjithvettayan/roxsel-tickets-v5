import path from 'node:path';
import { fileURLToPath } from 'node:url';
export { V3_PALETTE, roxselMarkSvg, SVG_ICONS, V3_FIG_ICONS } from '../../sun_6_dec/generator/tokens-v3.mjs';

const __tokDir = path.dirname(fileURLToPath(import.meta.url));
export const SUN6_ROOT = path.resolve(__tokDir, '..', '..', 'sun_6_dec');
export const ASSETS_DIR = path.join(SUN6_ROOT, 'sources', 'figma_assets');
export const FONT_SOURCE_DIR = path.join(SUN6_ROOT, 'sources', 'roxsel_fonts');

export const PHOTOS = {
  symphony: `${ASSETS_DIR}/hero-symphony.jpg`,
  festival: `${ASSETS_DIR}/event-festival.jpg`,
  charity: `${ASSETS_DIR}/event-charity.jpg`,
};
