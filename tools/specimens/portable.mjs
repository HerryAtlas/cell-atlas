// Bundle the live TypeScript builders and their viewer as one file:// document.
import { build } from 'vite';
import { mkdir, rename, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root=fileURLToPath(new URL('../../',import.meta.url));
const output=resolve(process.argv[2] || 'Cell Atlas 模型馆.html');
const result=await build({
  root, configFile:resolve(root,'vite.config.ts'), mode:'portable',
  build:{write:false}, logLevel:'error'
});
const artifact=result.output.find(item=>item.fileName.endsWith('.html'));
if (!artifact || result.output.length!==1 || artifact.type!=='asset') throw Error('Expected exactly one standalone document');
await mkdir(dirname(output),{recursive:true});
await writeFile(output+'.part',artifact.source);
await rename(output+'.part',output);
console.log('Built',output,Buffer.byteLength(artifact.source),'bytes');
