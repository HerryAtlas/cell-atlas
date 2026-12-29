import { build } from 'vite';
import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('.',import.meta.url));
const docs = resolve(root, 'docs');
await mkdir(docs,{recursive:true});

// Keep the existing classroom shells and script URLs, including the desktop
// host's allowlist. Model builders are shared with the Vite gallery.
for (const [entry,file] of [['main','cell-atlas'],['textbook','textbook'],['models','models']]) {
  await build({
    root, configFile:false, publicDir:false, base:'./', logLevel:'error',
    build:{
      target:['chrome110','safari16','firefox110'],
      emptyOutDir:false, outDir:docs,
      rollupOptions:{
        input:resolve(root,'demo/'+entry+'.js'),
        output:{format:'iife',entryFileNames:file+'.js',inlineDynamicImports:true},
      },
    },
  });
}
await copyFile(resolve(root, 'demo/model-previews.jpg'), resolve(docs, 'model-previews.jpg'));
await copyFile(resolve(root, 'src/experiment-steps.js'), resolve(docs, 'experiment-steps.js'));
await copyFile(resolve(root, 'src/atlas-glass.css'), resolve(docs, 'atlas-glass.css'));
await copyFile(resolve(root, 'demo/index.html'), resolve(docs, 'index.html'));
await copyFile(resolve(root, 'demo/style.css'), resolve(docs, 'style.css'));
await copyFile(resolve(root, 'demo/textbook.html'), resolve(docs, 'textbook.html'));
await copyFile(resolve(root, 'demo/textbook.css'), resolve(docs, 'textbook.css'));
const lessonShell = await readFile(resolve(root, 'src/lesson-ui/shell.html'), 'utf8');
const lessonCSS = await readFile(resolve(root, 'src/lesson-ui/lesson.css'), 'utf8');
await writeFile(resolve(docs, 'models.html'), (await readFile(resolve(root, 'demo/models.html'), 'utf8')).replace('<!-- LESSON_SHELL -->', lessonShell));
await writeFile(resolve(docs, 'models.css'), (await readFile(resolve(root, 'demo/models.css'), 'utf8')).replace('/* LESSON_STYLES */', lessonCSS));
await copyFile(resolve(root, 'demo/guide.html'), resolve(docs, 'guide.html'));
await copyFile(resolve(root, 'demo/guide.css'), resolve(docs, 'guide.css'));
await copyFile(resolve(root, 'demo/_headers'), resolve(docs, '_headers'));
await copyFile(resolve(root, 'icon.svg'), resolve(docs, 'icon.svg'));
await copyFile(resolve(root, 'media/cover.jpg'), resolve(docs, 'cover.jpg'));
await writeFile(resolve(docs, '.nojekyll'), '');
await build({root,configFile:resolve(root,'vite.config.ts'),logLevel:'warn'});
console.log('Built classroom and procedural gallery with Vite:', docs);
