// Flat map of South America and Europe for stop 14 (Natural Earth 110m via world-atlas).
import { feature } from 'topojson-client';
import world from 'world-atlas/countries-110m.json';

const LON0 = -95, LAT0 = 72, K = 6.9, X0 = 60, Y0 = 115;
const px = (lon, lat) => [X0 + (lon - LON0) * K, Y0 + (LAT0 - lat) * K];
let cache = null;
function paths() {
  if (cache) return cache;
  const fs = feature(world, world.objects.countries).features;
  cache = fs.map((f) => {
    const polys = f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates;
    const d = polys.map((p) => p.map((ring) => 'M' + ring.map(([lo, la]) => px(lo, la).map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z').join('')).join('');
    return { id: f.id, d };
  });
  return cache;
}
export function mapSVG() {
  const [ux, uy] = px(-56.2, -34.9), [bx, by] = px(4.35, 50.85);
  const cx = (ux + bx) / 2 - 260, cy = (uy + by) / 2 - 60;
  const land = paths().map((p) => `<path d="${p.d}" fill="${p.id === '858' ? '#ff6a2b' : '#2a3442'}" ${p.id === '858' ? 'class="pop" style="--d:.7s"' : ''}/>`).join('');
  return `<svg class="abs a" style="left:0;top:0;width:1100px;height:1080px;--d:.1s" viewBox="0 0 1100 1080">
    <defs><clipPath id="mc"><rect x="40" y="110" width="1040" height="900"/></clipPath></defs>
    <g clip-path="url(#mc)" stroke="#07090d" stroke-width="1">${land}</g>
    <path class="draw" pathLength="1" d="M${ux} ${uy} Q${cx} ${cy} ${bx} ${by}" fill="none" stroke="#ff6a2b" stroke-width="6" stroke-linecap="round" style="--d:1.0s;--dur:1.5s"/>
    <circle class="ripple" cx="${ux}" cy="${uy}" r="16" fill="none" stroke="#ff6a2b" stroke-width="4"/>
    <circle class="pop" style="--d:2.3s" cx="${bx}" cy="${by}" r="10" fill="#fff"/>
  </svg>`;
}
