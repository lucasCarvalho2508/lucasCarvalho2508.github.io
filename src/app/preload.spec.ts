import { PRELOAD_FADE_MS, PRELOAD_MINIMO_MS, removerPreload } from './preload';

describe('removerPreload (tela de loading)', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    document.body.innerHTML = '<div id="preload">LC Lucas Carvalho</div>';
  });

  afterEach(() => {
    vi.useRealTimers();
    document.body.innerHTML = '';
  });

  it('some suave (fade) e é removida do DOM', () => {
    removerPreload(document, PRELOAD_MINIMO_MS);
    vi.advanceTimersByTime(0);
    const el = document.getElementById('preload');
    expect(el?.classList.contains('preload-saindo')).toBe(true);
    vi.advanceTimersByTime(PRELOAD_FADE_MS);
    expect(document.getElementById('preload')).toBeNull();
  });

  it('respeita o tempo mínimo para não piscar, dentro do teto de ~1,2s', () => {
    removerPreload(document, 0);
    vi.advanceTimersByTime(PRELOAD_MINIMO_MS - 1);
    expect(document.getElementById('preload')?.classList.contains('preload-saindo')).toBe(false);
    vi.advanceTimersByTime(1 + PRELOAD_FADE_MS);
    expect(document.getElementById('preload')).toBeNull();
    expect(PRELOAD_MINIMO_MS + PRELOAD_FADE_MS).toBeLessThanOrEqual(1200);
  });

  it('sem elemento ou já saindo, não quebra (idempotente)', () => {
    document.body.innerHTML = '';
    expect(() => removerPreload(document)).not.toThrow();
    document.body.innerHTML = '<div id="preload" class="preload-saindo"></div>';
    expect(() => removerPreload(document)).not.toThrow();
  });
});
