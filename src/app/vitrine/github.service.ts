import { Injectable } from '@angular/core';
import { PERFIL, PROJETOS, Projeto } from './perfil';

/**
 * Ponte com a API pública do GitHub — preparada, mas ainda NÃO ligada
 * na tela. A vitrine hoje mostra os projetos estáticos de `perfil.ts`
 * (curadoria manual, que é o que recrutador deve ver primeiro).
 *
 * Quando o Lucas quiser "todo projeto que sobe no Git aparece aqui":
 *   1. chamar `buscarProjetosDoGitHub()` no componente;
 *   2. se voltar lista, mostrar numa seção "Do GitHub";
 *   3. se der erro/offline, o fallback estático continua no ar.
 * Sem token: a API pública permite ~60 chamadas/hora por IP, de sobra
 * para uma vitrine. Nunca coloque token no front.
 */

export interface RepositorioGitHub {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  fork: boolean;
  archived: boolean;
  updated_at: string;
  homepage: string | null;
  topics?: string[];
}

/** Converte a resposta crua da API em cards da vitrine (função pura, testável). */
export function mapearRepositorios(repos: RepositorioGitHub[]): Projeto[] {
  return repos
    .filter((r) => !r.fork && !r.archived)
    .sort(
      (a, b) =>
        b.stargazers_count - a.stargazers_count ||
        b.updated_at.localeCompare(a.updated_at),
    )
    .map((r) => ({
      icone: 'codigo' as const,
      nome: r.name,
      descricao: r.description?.trim() || 'Projeto no GitHub — clique para ver o código.',
      tags: [r.language, ...(r.topics ?? [])].filter((t): t is string => !!t).slice(0, 6),
      botoes: [
        { icone: 'github' as const, rotulo: 'Repositório', url: r.html_url, destaque: !r.homepage },
        ...(r.homepage
          ? [{ icone: 'externo' as const, rotulo: 'Ver rodando', url: r.homepage, destaque: true }]
          : []),
      ],
    }));
}

@Injectable({ providedIn: 'root' })
export class GithubService {
  /** Usuário extraído do link do perfil, ex.: lucasCarvalho2508. */
  readonly usuario = PERFIL.github.replace(/\/+$/, '').split('/').pop() ?? '';

  /** Projetos estáticos curados — o fallback que sempre funciona. */
  projetosEstaticos(): Projeto[] {
    return PROJETOS;
  }

  /**
   * Busca os repositórios públicos. Qualquer falha (offline, limite da
   * API, resposta estranha) devolve o fallback estático, nunca quebra a tela.
   */
  async buscarProjetosDoGitHub(): Promise<Projeto[]> {
    try {
      const resposta = await fetch(
        `https://api.github.com/users/${this.usuario}/repos?per_page=100&sort=updated`,
        { headers: { Accept: 'application/vnd.github+json' } },
      );
      if (!resposta.ok) return this.projetosEstaticos();
      const dados: unknown = await resposta.json();
      if (!Array.isArray(dados) || dados.length === 0) return this.projetosEstaticos();
      return mapearRepositorios(dados as RepositorioGitHub[]);
    } catch {
      return this.projetosEstaticos();
    }
  }
}
