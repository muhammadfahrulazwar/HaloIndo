import {pathToFileURL} from 'node:url';
import {b2Lessons} from '../src/b2.js';
import {audioManifest as a1} from '../src/audio-manifest.js';
import {a2AudioManifest as a2} from '../src/audio-manifest-a2.js';
import {b1AudioManifest as b1} from '../src/audio-manifest-b1.js';
import {buildLevelCatalog} from './audio_catalog_b1.mjs';

export const b2Catalog = buildLevelCatalog(b2Lessons, [a1, a2, b1], 'b2');
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  console.log(JSON.stringify(b2Catalog));
}
