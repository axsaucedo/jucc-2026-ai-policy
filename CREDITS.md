# Credits

Third-party code used by the reel in `reel/`. No third-party images, fonts or sounds are used; the reel uses the system font. Map data is the only third-party data.

| What | Source | Licence | Used for |
| --- | --- | --- | --- |
| three.js 0.187 | https://github.com/mrdoob/three.js (npm `three`) | MIT | WebGL rendering, bundled into `reel/dist/index.html` |
| Vite 8 | https://github.com/vitejs/vite (npm `vite`) | MIT | dev server and build (not shipped) |
| vite-plugin-singlefile | https://github.com/richardtallent/vite-plugin-singlefile (npm) | MIT | inlines the build into one HTML file (not shipped) |
| world-atlas 2 (countries-110m) | https://github.com/topojson/world-atlas (npm `world-atlas`) | ISC; the underlying Natural Earth data is public domain (https://www.naturalearthdata.com) | country shapes for the globe (stop 9) and the flat map (stop 14), baked into the bundle |
| topojson-client 3 | https://github.com/topojson/topojson-client (npm) | ISC | converts the map data to shapes, bundled |
