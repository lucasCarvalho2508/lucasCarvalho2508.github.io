/**
 * Remove a tela de preload (splash do index.html) com fade suave
 * assim que o app carrega. Fica visível no mínimo ~550ms (para não
 * piscar) e some bem antes do teto de ~1,2s da rede de segurança
 * inline no index.html. Com prefers-reduced-motion, sai na hora.
 */
export const PRELOAD_MINIMO_MS = 550;
export const PRELOAD_FADE_MS = 350;

export function removerPreload(
  doc: Document = document,
  agoraMs: number = typeof performance !== 'undefined' ? performance.now() : PRELOAD_MINIMO_MS,
): void {
  const el = doc.getElementById('preload');
  if (!el || el.classList.contains('preload-saindo')) return;

  const semMovimento =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const espera = semMovimento ? 0 : Math.max(0, PRELOAD_MINIMO_MS - agoraMs);
  setTimeout(() => {
    el.classList.add('preload-saindo');
    el.setAttribute('aria-hidden', 'true');
    setTimeout(() => el.remove(), semMovimento ? 0 : PRELOAD_FADE_MS);
  }, espera);
}
