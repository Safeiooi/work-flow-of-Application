import {build} from 'esbuild';
import {existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
const parent = new URL('../', import.meta.url);
const root = existsSync(new URL('case-library.js', parent)) ? parent : new URL('web/', parent);
await build({
  entryPoints:[fileURLToPath(new URL('scene.jsx',import.meta.url))],
  outfile:fileURLToPath(new URL('assets/simulator.js',root)),
  alias:{'case-data':fileURLToPath(new URL('case-library.js',root))},
  bundle:true,minify:true,legalComments:'eof',
});
