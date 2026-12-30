import { execFileSync } from 'node:child_process';
import { defineConfig, type Plugin } from 'vitest/config';
import { writeEncyclopedia } from './scripts/build-encyclopedia.mjs';

/** Compila enciclopedia/_generado al arrancar y al cambiar páginas durante el desarrollo. */
function encyclopedia(): Plugin {
  const compile = () => { const r = writeEncyclopedia(); for (const e of r.errors) console.error('[enciclopedia] ' + e); };
  return {
    name: 'historicmap-encyclopedia',
    buildStart() { compile(); },
    configureServer(server) {
      const changed = (file: string) => {
        if (!/[\\/]enciclopedia[\\/]/.test(file) || /[\\/]_generado[\\/]/.test(file) || !file.endsWith('.md')) return;
        compile(); server.ws.send({ type: 'full-reload' });
      };
      server.watcher.on('add', changed); server.watcher.on('change', changed); server.watcher.on('unlink', changed);
    }
  };
}

/** Fecha (AAAA-MM-DD) del commit que se compila: la que muestra «Acerca de». Sin git, el día de la compilación. */
function updatedAt(): string {
  try {
    const day = execFileSync('git', ['log', '-1', '--format=%cs'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(day)) return day;
  } catch { /* copia sin repositorio */ }
  return new Date().toISOString().slice(0, 10);
}

export default defineConfig({ base: './', define: { __UPDATED_AT__: JSON.stringify(updatedAt()) }, plugins: [encyclopedia()], test:{include:['tests/*.test.ts'],maxWorkers:1,testTimeout:30000}, build: { target: 'esnext', chunkSizeWarningLimit: 1200 } });
