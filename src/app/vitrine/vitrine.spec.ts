import { TestBed } from '@angular/core/testing';
import { CATEGORIAS, FORMACAO, PERFIL, PROJETOS } from './perfil';
import { GithubService, mapearRepositorios, RepositorioGitHub } from './github.service';
import { Vitrine } from './vitrine';

describe('Vitrine (página do portfólio)', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Vitrine] }).compileComponents();
  });

  it('mostra nome, cargo, formação e as categorias com os projetos do Lucas', () => {
    const fixture = TestBed.createComponent(Vitrine);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('h1')?.textContent).toContain('Lucas Carvalho');
    expect(el.textContent).toContain('Java / Spring Boot');
    expect(el.textContent).toContain('PUC PR');
    expect(el.textContent).toContain('Faculdade Líbano');
    for (const titulo of ['Projetos no ar', 'Back-end — Java', 'Front-end', 'Dados & BI — em construção']) {
      expect(el.textContent).toContain(titulo);
    }
    for (const nome of [
      'Sistema do Censo',
      'Gerenciador Financeiro',
      'bancoTech',
      'Proteção de Estoque',
      'API de Gerenciamento de Pedidos',
      'Fisio Evolução API',
      'Stranger Things — DevArt',
      'Pipeline ELT — Medalhão',
      'Engenharia de Dados — Projeto 2',
      'Dashboard Power BI — 1',
      'Dashboard Power BI — 2',
    ]) {
      expect(el.textContent).toContain(nome);
    }
    expect(PROJETOS).toHaveLength(11);
  });

  it('links públicos clicáveis; privado e pessoal sem link quebrado', () => {
    const fixture = TestBed.createComponent(Vitrine);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    const hrefs = [...el.querySelectorAll('a')].map((a) => a.getAttribute('href'));
    expect(hrefs).toContain('https://github.com/lucasCarvalho2508');
    expect(hrefs).toContain('https://censo-front.vercel.app/');
    expect(hrefs).toContain('https://github.com/lucasCarvalho2508/bancoTech');
    expect(hrefs).toContain('https://github.com/lucasCarvalho2508/-prote%C3%A7%C3%A3o-de-estoque');
    expect(hrefs).toContain('https://github.com/lucasCarvalho2508/api-gerenciamentoPedidos');
    expect(hrefs).toContain('https://github.com/lucasCarvalho2508/strangerThings-devArt');
    expect(hrefs).toContain('https://stranger-things-dev-art.vercel.app/');
    // Financeiro é app pessoal: o link dele NÃO pode aparecer na vitrine.
    expect(hrefs.join(' ')).not.toContain('financeiro-front');
    // Fisio é repo privado: sem link para "não encontrado" do GitHub.
    expect(hrefs.join(' ')).not.toContain('fisio_evolucao');
    expect(el.textContent).toContain('Privado');
    expect(el.textContent).toContain('Demo sob pedido');
    expect(el.textContent).not.toContain('Demo sob pedido · em breve');
  });

  it('dados: 2 dashboards + 2 engenharia, todos em construção', () => {
    const dados = CATEGORIAS.find((c) => c.id === 'dados');
    expect(dados?.projetos).toHaveLength(4);
    expect(dados?.projetos.every((p) => p.selo === 'Em construção')).toBe(true);
    expect(dados?.projetos.filter((p) => p.nome.startsWith('Dashboard Power BI'))).toHaveLength(2);
  });

  it('ícones são SVG de vetor inline, sem emoji', () => {
    const fixture = TestBed.createComponent(Vitrine);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelectorAll('app-icone svg').length).toBeGreaterThanOrEqual(30);
    expect(el.textContent).not.toMatch(/[\u{1F000}-\u{1FAFF}]/u);
  });
});

describe('perfil.ts (dados editáveis)', () => {
  it('todo link preenchido é https (ou arquivo local do currículo)', () => {
    const urls = [
      PERFIL.github,
      PERFIL.linkedin,
      ...PROJETOS.flatMap((p) => p.botoes.map((b) => b.url)),
    ].filter(Boolean);
    for (const url of urls) expect(url.startsWith('https://')).toBe(true);
  });

  it('formação tem graduação + 3 pós', () => {
    expect(FORMACAO).toHaveLength(4);
    expect(FORMACAO[0].instituicao).toBe('PUC PR');
  });
});

describe('GithubService (estrutura preparada)', () => {
  const repo = (extra: Partial<RepositorioGitHub>): RepositorioGitHub => ({
    name: 'projeto',
    description: 'desc',
    html_url: 'https://github.com/lucasCarvalho2508/projeto',
    language: 'Java',
    stargazers_count: 0,
    fork: false,
    archived: false,
    updated_at: '2026-12-01T00:00:00Z',
    homepage: null,
    ...extra,
  });

  it('mapeia repositórios: fora fork/arquivado, estrela primeiro', () => {
    const cards = mapearRepositorios([
      repo({ name: 'comum' }),
      repo({ name: 'forkado', fork: true }),
      repo({ name: 'velho', archived: true }),
      repo({ name: 'popular', stargazers_count: 9, homepage: 'https://exemplo.app/' }),
    ]);
    expect(cards.map((c) => c.nome)).toEqual(['popular', 'comum']);
    expect(cards[0].botoes.map((b) => b.rotulo)).toEqual(['Repositório', 'Ver rodando']);
    expect(cards[0].tags).toContain('Java');
  });

  it('fallback estático devolve os projetos curados', () => {
    const servico = new GithubService();
    expect(servico.usuario).toBe('lucasCarvalho2508');
    expect(servico.projetosEstaticos()).toBe(PROJETOS);
  });
});
