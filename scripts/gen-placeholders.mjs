import { mkdirSync, writeFileSync } from 'fs';
import { resolve } from 'path';

const root = resolve(process.cwd());
const imgDir = resolve(root, 'public/images');
const logoDir = resolve(root, 'public/logos');
mkdirSync(imgDir, { recursive: true });
mkdirSync(logoDir, { recursive: true });

const GREEN = '#113B24';
const GOLD = '#E2C015';
const GRAY = '#B4B4B4';

// Simple repeating "road" motif used on service tiles + hero.
function motif(id, base) {
  return `
  <defs>
    <linearGradient id="g${id}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${base}" stop-opacity="1"/>
      <stop offset="1" stop-color="#0c2c1b" stop-opacity="1"/>
    </linearGradient>
    <pattern id="p${id}" width="120" height="120" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
      <rect width="120" height="120" fill="none"/>
      <line x1="0" y1="0" x2="0" y2="120" stroke="#ffffff" stroke-opacity="0.05" stroke-width="2"/>
    </pattern>
  </defs>`;
}

// Service tiles (800x600), brand gradient + label + icon dot.
const services = {
  landverkehr: 'Landverkehr',
  seefracht: 'Seefracht',
  luftfracht: 'Luftfracht',
  spezial: 'Spezialtransporte',
  schwertransport: 'Schwertransporte',
  obc: 'On Board Courier',
};

let i = 0;
for (const [file, label] of Object.entries(services)) {
  i += 1;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
  ${motif(i, GREEN)}
  <rect width="800" height="600" fill="url(#g${i})"/>
  <rect width="800" height="600" fill="url(#p${i})"/>
  <circle cx="120" cy="120" r="34" fill="${GOLD}" fill-opacity="0.9"/>
  <text x="60" y="520" font-family="Georgia, serif" font-size="42" fill="#ffffff" fill-opacity="0.92" font-weight="600">${label}</text>
  <text x="60" y="560" font-family="Arial, sans-serif" font-size="20" fill="${GOLD}" letter-spacing="3">BNP LOGISTICS</text>
</svg>`;
  writeFileSync(resolve(imgDir, `${file}.svg`), svg.trim());
}

// Hero poster (1600x900)
const hero = `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900" viewBox="0 0 1600 900">
  ${motif('H', GREEN)}
  <rect width="1600" height="900" fill="url(#gH)"/>
  <rect width="1600" height="900" fill="url(#pH)"/>
  <g stroke="${GOLD}" stroke-opacity="0.35" stroke-width="2" fill="none">
    <path d="M0 680 C 400 600, 800 760, 1600 640"/>
    <path d="M0 740 C 500 700, 1000 820, 1600 700"/>
  </g>
  <g fill="${GOLD}">
    <circle cx="300" cy="652" r="6"/>
    <circle cx="780" cy="700" r="6"/>
    <circle cx="1240" cy="668" r="6"/>
  </g>
</svg>`;
writeFileSync(resolve(imgDir, 'hero-poster.svg'), hero.trim());

// Partner logos (200x60) — neutral wordmarks for the marquee.
const partners = ['NORDFRACHT', 'AEROLINK', 'MARITIMA', 'TERRAVIA', 'CARGOPLUS'];
partners.forEach((name, idx) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="220" height="60" viewBox="0 0 220 60">
  <rect width="220" height="60" rx="8" fill="none"/>
  <circle cx="30" cy="30" r="14" fill="none" stroke="${GREEN}" stroke-width="3"/>
  <circle cx="30" cy="30" r="5" fill="${GOLD}"/>
  <text x="58" y="38" font-family="Georgia, serif" font-size="22" font-weight="700" fill="${GREEN}" letter-spacing="1">${name}</text>
</svg>`;
  writeFileSync(resolve(logoDir, `partner-${idx + 1}.svg`), svg.trim());
});

console.log('Placeholders generated:', Object.keys(services).length, 'services,', partners.length, 'logos, 1 hero poster.');
