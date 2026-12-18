/**
 * ============================================================
 *  EDITE AQUI, LUCAS — todos os links e textos da vitrine
 *  ficam neste arquivo só. Não precisa mexer no resto.
 * ============================================================
 *  Link vazio ('') = botão aparece sem clicar.
 *  Quando tiver o link, é só colar entre as aspas.
 *  `sufixo: ''` tira o "· em breve" do botão sem link
 *  (ex.: "Demo sob pedido", "Em construção").
 */

import type { NomeIcone } from './icone';

export interface BotaoProjeto {
  /** Ícone de vetor ao lado do rótulo. */
  icone?: NomeIcone;
  rotulo: string;
  /** URL completa (https://...) ou '' para botão sem link. */
  url: string;
  destaque?: boolean;
  /** Texto depois do "·" quando não há link. Padrão: 'em breve'. */
  sufixo?: string;
}

export interface Projeto {
  /** Ícone de vetor do card. */
  icone: NomeIcone;
  nome: string;
  descricao: string;
  tags: string[];
  /** Selo curto no canto do card, ex.: "No ar", "Privado", "Em construção". */
  selo?: string;
  botoes: BotaoProjeto[];
}

export interface Categoria {
  id: string;
  titulo: string;
  nota: string;
  icone: NomeIcone;
  projetos: Projeto[];
}

export interface Formacao {
  curso: string;
  instituicao: string;
  tipo: string;
}

export const PERFIL = {
  nome: 'Lucas Carvalho',
  iniciais: 'LC',
  cargo: 'Desenvolvedor Java / Spring Boot + Dados & BI',
  frase:
    'Construo sistemas reais de ponta a ponta: API em Spring, tela limpa no celular e dados virando dashboard. Clique nos projetos e veja funcionando.',
  github: 'https://github.com/lucasCarvalho2508',
  /** TODO Lucas: cole aqui a URL do seu LinkedIn. */
  linkedin: '',
  /** TODO Lucas: coloque o PDF em public/curriculo.pdf e troque para 'curriculo.pdf'. */
  curriculoPdf: '',
};

export const FORMACAO: Formacao[] = [
  { curso: 'Inteligência Artificial Aplicada', instituicao: 'PUC PR', tipo: 'Graduação' },
  { curso: 'Business Intelligence e Banco de Dados', instituicao: 'Faculdade Líbano', tipo: 'Pós-graduação' },
  { curso: 'Inteligência Artificial', instituicao: 'Faculdade Líbano', tipo: 'Pós-graduação' },
  { curso: 'Engenharia de Software com Métodos Ágeis', instituicao: 'Faculdade Líbano', tipo: 'Pós-graduação' },
];

export const CATEGORIAS: Categoria[] = [
  {
    id: 'no-ar',
    titulo: 'Projetos no ar',
    nota: 'Sistemas reais, feitos para pessoas reais e já publicados. Clique e veja funcionando.',
    icone: 'externo',
    projetos: [
      {
        icone: 'lista',
        nome: 'Sistema do Censo',
        descricao:
          'Correção de registros do Censo da Educação Superior (41/42) direto no navegador: busca por CPF, campos divergentes em vermelho, vínculos em accordion e download do TXT pronto para o sistema do Censo. Testado com arquivo real de 30.957 registros.',
        tags: ['Angular', 'TypeScript', 'PWA', 'IndexedDB'],
        selo: 'No ar',
        botoes: [
          { icone: 'externo', rotulo: 'Ver rodando', url: 'https://censo-front.vercel.app/', destaque: true },
          { icone: 'github', rotulo: 'Repositório', url: '' },
        ],
      },
      {
        icone: 'carteira',
        nome: 'Gerenciador Financeiro',
        descricao:
          'Controle de gastos por cartão para duas pessoas na mesma renda: total geral e por cartão de cara, parcelas mês a mês, dashboard com gráficos e sincronização entre dois celulares via planilha.',
        tags: ['Angular', 'PWA', 'Apps Script', 'Google Sheets'],
        // App pessoal (Lucas e mãe): de propósito SEM link público aqui.
        // A vitrine mostra o projeto; a demo é apresentada sob pedido.
        selo: 'Uso pessoal',
        botoes: [{ icone: 'olho', rotulo: 'Demo sob pedido', url: '', sufixo: '' }],
      },
    ],
  },
  {
    id: 'back-end',
    titulo: 'Back-end — Java',
    nota: 'APIs e sistemas em Java. Os públicos abrem direto no GitHub; o privado é apresentado em demo.',
    icone: 'codigo',
    projetos: [
      {
        icone: 'banco',
        nome: 'bancoTech',
        descricao:
          'Back-end em Java de um banco digital: contas, operações e regras do domínio bancário, com o código aberto no GitHub para ver a estrutura e a organização do projeto.',
        tags: ['Java', 'Back-end'],
        selo: 'Público',
        botoes: [
          {
            icone: 'github',
            rotulo: 'Repositório',
            url: 'https://github.com/lucasCarvalho2508/bancoTech',
            destaque: true,
          },
        ],
      },
      {
        icone: 'caixa',
        nome: 'Proteção de Estoque',
        descricao:
          'Back-end em Java para controle e proteção de estoque: cadastro, movimentações e regras de negócio do inventário, com código público no GitHub.',
        tags: ['Java', 'Back-end', 'Estoque'],
        selo: 'Público',
        botoes: [
          {
            icone: 'github',
            rotulo: 'Repositório',
            // Nome exato do repo: '-proteção-de-estoque' (URL codificada).
            url: 'https://github.com/lucasCarvalho2508/-prote%C3%A7%C3%A3o-de-estoque',
            destaque: true,
          },
        ],
      },
      {
        icone: 'carrinho',
        nome: 'API de Gerenciamento de Pedidos',
        descricao:
          'API em Java para gerenciamento de pedidos: cadastro, consulta e acompanhamento dos pedidos e seus itens, com código público no GitHub.',
        tags: ['Java', 'API', 'Back-end'],
        selo: 'Público',
        botoes: [
          {
            icone: 'github',
            rotulo: 'Repositório',
            url: 'https://github.com/lucasCarvalho2508/api-gerenciamentoPedidos',
            destaque: true,
          },
        ],
      },
      {
        icone: 'saude',
        nome: 'Fisio Evolução API',
        descricao:
          'API de evolução de fisioterapia: professora, estagiários e pacientes com regras de vínculo e acesso, JWT, Flyway e testes. Prontuário completo por paciente, metas e sessões.',
        tags: ['Java', 'Spring Boot', 'PostgreSQL', 'Flyway', 'JWT', 'Swagger'],
        // Repositório privado (fisio_evolucao): sem link aqui para não
        // mandar o visitante para um "não encontrado" do GitHub.
        // Quando tornar público, cole a URL do repo num botão novo.
        selo: 'Privado',
        botoes: [
          { icone: 'olho', rotulo: 'Demo sob pedido', url: '', sufixo: '' },
          // TODO Lucas: quando subir a API num provedor gratuito,
          // cole aqui a URL do Swagger (ex.: https://.../swagger-ui.html).
          { icone: 'api', rotulo: 'Swagger — testar a API', url: '', destaque: true },
        ],
      },
    ],
  },
  {
    id: 'front-end',
    titulo: 'Front-end',
    nota: 'Interfaces e páginas: o que a pessoa vê, clica e usa.',
    icone: 'tela',
    projetos: [
      {
        icone: 'tela',
        nome: 'Stranger Things — DevArt',
        descricao:
          'Página temática de Stranger Things feita em HTML e CSS: layout, cores e clima da série montados na mão, como estudo de front-end e design de página.',
        tags: ['HTML', 'CSS', 'Front-end'],
        selo: 'No ar',
        botoes: [
          {
            icone: 'externo',
            rotulo: 'Ver rodando',
            url: 'https://stranger-things-dev-art.vercel.app/',
            destaque: true,
          },
          {
            icone: 'github',
            rotulo: 'Repositório',
            url: 'https://github.com/lucasCarvalho2508/strangerThings-devArt',
          },
        ],
      },
    ],
  },
  {
    id: 'dados',
    titulo: 'Dados & BI — em construção',
    nota: 'O que está nascendo agora: 2 dashboards em Power BI e 2 projetos de engenharia de dados, sempre com dados fictícios para mostrar.',
    icone: 'grafico',
    projetos: [
      {
        icone: 'pipeline',
        nome: 'Pipeline ELT — Medalhão',
        descricao:
          'Pipeline de dados com arquitetura medalhão: ingestão em Python, bronze/silver/gold no PostgreSQL, transformações com dbt, star schema com tabela calendário, KPIs prontos para o Power BI e orquestração com Airflow.',
        tags: ['Python', 'dbt', 'PostgreSQL', 'Power BI', 'Airflow'],
        selo: 'Em construção',
        botoes: [{ icone: 'pipeline', rotulo: 'Em construção', url: '', sufixo: '' }],
      },
      {
        icone: 'banco',
        nome: 'Engenharia de Dados — Projeto 2',
        descricao:
          'Segundo projeto de engenharia de dados em construção: ingestão, limpeza e modelagem até a camada pronta para consumo, com dados fictícios.',
        tags: ['Engenharia de dados', 'ETL/ELT', 'SQL'],
        selo: 'Em construção',
        botoes: [{ icone: 'pipeline', rotulo: 'Em construção', url: '', sufixo: '' }],
      },
      {
        icone: 'grafico',
        nome: 'Dashboard Power BI — 1',
        descricao:
          'Dashboard em Power BI em construção, com dados fictícios: indicadores, filtros e leitura rápida para decidir sem caçar número em planilha.',
        tags: ['Power BI', 'DAX', 'Dashboard'],
        selo: 'Em construção',
        botoes: [{ icone: 'grafico', rotulo: 'Em construção', url: '', sufixo: '' }],
      },
      {
        icone: 'grafico',
        nome: 'Dashboard Power BI — 2',
        descricao:
          'Segundo dashboard em Power BI em construção, também com dados fictícios: outra visão dos dados, com KPIs e comparativos por período.',
        tags: ['Power BI', 'DAX', 'KPIs'],
        selo: 'Em construção',
        botoes: [{ icone: 'grafico', rotulo: 'Em construção', url: '', sufixo: '' }],
      },
    ],
  },
];

/** Todos os projetos, na ordem das categorias (fallback do GitHubService). */
export const PROJETOS: Projeto[] = CATEGORIAS.flatMap((categoria) => categoria.projetos);
