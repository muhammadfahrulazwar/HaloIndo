import {pathToFileURL} from 'node:url';
import {bipa7Lessons} from '../src/bipa7.js';
import {audioManifest as a1} from '../src/audio-manifest.js';
import {a2AudioManifest as a2} from '../src/audio-manifest-a2.js';
import {b1AudioManifest as b1} from '../src/audio-manifest-b1.js';
import {b2AudioManifest as b2} from '../src/audio-manifest-b2.js';
import {c1AudioManifest as c1} from '../src/audio-manifest-c1.js';
import {c2AudioManifest as c2} from '../src/audio-manifest-c2.js';
import {buildLevelCatalog} from './audio_catalog_b1.mjs';

export const bipa7Catalog = buildLevelCatalog(bipa7Lessons, [a1, a2, b1, b2, c1, c2], 'bipa7');
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  console.log(JSON.stringify(bipa7Catalog));
}
