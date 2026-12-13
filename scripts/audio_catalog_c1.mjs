import {pathToFileURL} from 'node:url';
import {c1Lessons} from '../src/c1.js';
import {audioManifest as a1} from '../src/audio-manifest.js';
import {a2AudioManifest as a2} from '../src/audio-manifest-a2.js';
import {b1AudioManifest as b1} from '../src/audio-manifest-b1.js';
import {b2AudioManifest as b2} from '../src/audio-manifest-b2.js';
import {buildLevelCatalog} from './audio_catalog_b1.mjs';

export const c1Catalog = buildLevelCatalog(c1Lessons, [a1, a2, b1, b2], 'c1');
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  console.log(JSON.stringify(c1Catalog));
}
