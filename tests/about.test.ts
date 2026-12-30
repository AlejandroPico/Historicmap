import { execFileSync } from 'node:child_process';
import { describe, expect, it } from 'vitest';
import { aboutContent, updateDate } from '../src/about';

declare const __UPDATED_AT__: string;

describe('Acerca de', () => {
  it('escribe la fecha en el idioma de la interfaz', () => {
    expect(updateDate('2026-12-30', 'es')).toBe('30 de diciembre de 2026');
    expect(updateDate('2027-01-01', 'en-GB')).toBe('1 January 2027');
  });
  it('muestra la versión y la fecha recibidas', () => {
    const html = aboutContent('9.9.9', './', '2027-01-02');
    expect(html).toContain('<dd>9.9.9</dd>');
    expect(html).toContain('<time datetime="2027-01-02">2 de enero de 2027</time>');
  });
  it('la compilación toma la fecha del último commit', () => {
    expect(__UPDATED_AT__).toBe(execFileSync('git', ['log', '-1', '--format=%cs'], { encoding: 'utf8' }).trim());
  });
});
