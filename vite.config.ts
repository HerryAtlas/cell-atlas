import { defineConfig } from 'vite';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('.',import.meta.url));
const read = (file: string) => readFileSync(resolve(root,'demo',file),'utf8').replaceAll('\r\n','\n');
const template = () => read('specimen.html').replace('/* SPECIMEN_STYLE */',()=>read('specimen.css'));

// The two builds share exactly the same UI, modules and model constructors.
// Only the portable target inlines the dynamic imports, for file:// browsers.
export default defineConfig(({mode}) => {
  const portable = mode==='portable';
  return {
    base: './', root, publicDir: false,
    build: {
      outDir: portable ? 'dist' : 'docs',
      emptyOutDir: false,
      target: 'es2022',
      modulePreload: false,
      assetsInlineLimit: 65536,
      chunkSizeWarningLimit: 1200,
      rollupOptions: {
        input: resolve(root,'demo/specimen.ts'),
        output: {
          format:'es', inlineDynamicImports: portable,
          entryFileNames:'specimen.js', chunkFileNames:'specimen-[name].js',
        },
      },
    },
    plugins: [{
      name: 'cell-atlas-gallery',
      generateBundle: {order:'post', handler(_, bundle) {
        const entry=bundle['specimen.js'];
        if (!entry || entry.type!=='chunk') throw Error('Missing gallery entry');
        if (portable) {
          if(Object.keys(bundle).length!==1) throw Error('Portable build has external resources');
          const script=entry.code.replace(/<\/script/gi,'<\\/script');
          if(script.includes('__VITE_PRELOAD__')) throw Error('Unresolved preload helper in single file');
          const tag='<script type="module" src="./specimen.js"></script>';
          if(!template().includes(tag)) throw Error('Missing script slot');
          const source=template().replace(tag,()=>'<script type="module">'+script+'</script>');
          this.emitFile({type:'asset',fileName:'Cell Atlas 模型馆.html',source});
          delete bundle['specimen.js'];
          return;
        }
        const html=template();
        const pages=['m.html','specimen.html'];
        const resources=Object.keys(bundle).sort();
        if (!resources.every(file=>/^specimen[\w.-]*\.js$/.test(file))) throw Error('Unexpected resource path');
        const worker=read('specimen-worker.js');
        const hash=createHash('sha256').update(html).update(worker);
        for(const file of resources) {
          const chunk=bundle[file];
          if(chunk.type!=='chunk') throw Error('Unexpected external asset');
          hash.update(file).update(chunk.code);
        }
        for(const fileName of pages) this.emitFile({type:'asset',fileName,source:html});
        this.emitFile({type:'asset',fileName:'specimen-worker.js',source:worker
          .replace('BUILD_HASH',hash.digest('hex').slice(0,16))
          .replace('/* BUILD_FILES */',JSON.stringify([...pages,...resources]))});
      }}
    }]
  };
});
