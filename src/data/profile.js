// Fonte única dos dados públicos do currículo.
// Alimenta a página (React), o PDF (api/cv.js), a imagem de compartilhamento (api/og.jsx)
// e o /resume.json gerado no build (vite.config.js).
// Só entra aqui o que pode ser público: nada de telefone, documentos, nomes de
// ferramentas internas ou dados de clientes da empresa.

export const profile = {
  name: "Marcelo Luciano Filho",
  role: "Analista de Sistemas",
  headline: "Analista de Sistemas · ERP Odoo, Python, SQL e React",
  stack: ["ERP Odoo", "Python", "SQL", "React"],
  location: "Florianópolis, SC",
  email: "marceloluciano30@gmail.com",
  links: {
    site: "https://portfolio-marcelo-filho.vercel.app/",
    linkedin: "https://www.linkedin.com/in/marcelo-luciano-filho",
    github: "https://github.com/MarceloLucianoF",
    cv: "/api/cv",
  },
  photo: "/marcelo.webp",

  // Frase de apoio da primeira tela.
  pitch:
    "Analista de sistemas na Focalle Engenharia Viária. Transformo necessidades de negócio em requisitos, processos e software.",

  // Parágrafo do campo azul (sobre a trajetória).
  story: "Comecei na bancada, montando equipamentos de fiscalização de trânsito.",
  storyMore:
    "Em três anos e meio na mesma empresa passei pelo processamento de dados e pelo suporte a servidores Linux até chegar à análise de sistemas, onde hoje levanto requisitos, modelo processos e desenvolvo no ERP Odoo.",

  // Resumo usado no PDF e nos metadados.
  summary:
    "Analista de Sistemas com base em infraestrutura Linux, PostgreSQL e automação. Atuo no levantamento de requisitos, na modelagem de processos e dados e no desenvolvimento e customização do ERP Odoo com Python e SQL, incluindo integrações por APIs. Uso React e JavaScript quando a solução pede uma interface própria.",

  about:
    "Trabalho entre quem usa o sistema e quem o mantém. A base veio da operação: servidores Linux, Docker, PostgreSQL e diagnóstico de falhas em equipamentos de campo. Hoje desenvolvo e customizo o ERP Odoo com Python e SQL e uso React quando a solução pede uma interface própria. Três regras guiam o trabalho: resolver o problema imediato, estruturar o conhecimento para que ele não volte e automatizar o que pode crescer.",

  facts: [
    { label: "Cargo atual", value: "Analista de Sistemas" },
    { label: "Na Focalle desde", value: "junho de 2023" },
    { label: "Base", value: "Florianópolis, SC" },
  ],

  // Áreas de atuação: a lista de comandos da página.
  areas: [
    {
      key: "A",
      name: "Análise de sistemas",
      text: "Levanto requisitos com as áreas, mapeio processos e modelo os dados antes de propor a solução no ERP.",
      where: "Cargo atual na Focalle.",
    },
    {
      key: "B",
      name: "ERP e integrações",
      text: "Módulos e relatórios no Odoo com Python e SQL, integrações entre sistemas por APIs e planos de teste unitários e integrados.",
      where: "Cargo atual na Focalle.",
    },
    {
      key: "C",
      name: "Interfaces em React",
      text: "Telas responsivas em React, JavaScript e Tailwind CSS, do celular ao desktop, com tema claro e escuro.",
      where: "BohTreinar, BohComprar e este site.",
    },
    {
      key: "D",
      name: "Infraestrutura Linux",
      text: "Servidores Debian e CentOS, Docker, PostgreSQL, acesso remoto por SSH e VPN e diagnóstico de falhas em produção.",
      where: "Suporte técnico na Focalle, de 2023 a 2026.",
    },
    {
      key: "E",
      name: "IA e conhecimento",
      text: "Documentação assistida por IA, engenharia de prompts e bases de conhecimento que a equipe consulta no dia a dia.",
      where: "Base de conhecimento do suporte e desenvolvimento com agentes de IA.",
    },
  ],

  // Resultados documentados (LinkedIn, suporte técnico). Sem percentuais inventados.
  results: {
    context: "No suporte técnico da Focalle, entre 2023 e 2026",
    items: [
      { value: "16+", caption: "manuais técnicos consolidados numa base de conhecimento criada do zero" },
      { value: "200+", caption: "comandos operacionais Linux documentados" },
      { value: "15+", caption: "problemas recorrentes com procedimento de diagnóstico" },
      { value: "1", caption: "ferramenta de IA para automatizar a escrita de manuais" },
    ],
    note: "Também escrevi scripts em Python e consultas SQL para diagnósticos operacionais, relatórios e correção de esquemas de banco.",
  },

  experience: [
    {
      company: "Focalle Engenharia Viária",
      location: "Florianópolis, SC",
      span: "jun/2023 – atual",
      roles: [
        {
          title: "Analista de Sistemas",
          period: "abr/2026 – atual",
          current: true,
          promotion: "Promoção interna após dois anos e quatro meses no suporte técnico.",
          summary: "Ponte entre as áreas de negócio e a tecnologia.",
          bullets: [
            "Levantamento de requisitos e modelagem de processos e dados.",
            "Desenvolvimento e customização do ERP Odoo: módulos, relatórios e ajustes com Python e SQL.",
            "Integrações entre sistemas por APIs.",
            "Planos de teste unitários e integrados e documentação técnica das melhorias.",
          ],
        },
        {
          title: "Suporte Técnico",
          period: "dez/2023 – abr/2026",
          summary: "Sustentação de sistemas de monitoramento viário e de equipamentos metrológicos.",
          bullets: [
            "Servidores Linux (Debian e CentOS), containers Docker e bancos PostgreSQL.",
            "Redes e acesso remoto por túneis SSH e VPN (OpenVPN e WireGuard).",
            "Base de conhecimento criada do zero e ferramenta de IA para gerar manuais.",
            "Scripts Python e consultas SQL para diagnóstico, relatórios e correção de esquemas.",
          ],
        },
        {
          title: "Auxiliar de Processamento",
          period: "out/2023 – nov/2023",
          summary: "Processamento de dados de campo e validação de registros de infrações.",
          bullets: [],
        },
        {
          title: "Assistente Técnico",
          period: "jun/2023 – set/2023",
          summary: "Montagem, testes e diagnóstico inicial de equipamentos, câmeras e sensores.",
          bullets: [],
        },
      ],
    },
    {
      company: "Sulminas Fios & Cabos",
      location: "Poços de Caldas, MG",
      span: "jul/2022 – dez/2022",
      roles: [
        {
          title: "Estagiário de TI",
          period: "jul/2022 – dez/2022",
          summary: "Servidores, rede e firewall, e relatórios de estoque e faturamento automatizados com SQL e Excel.",
          bullets: [],
        },
      ],
    },
    {
      company: "Sistema COC de Ensino",
      location: "Poços de Caldas, MG",
      span: "fev/2022 – jun/2022",
      roles: [
        {
          title: "Estagiário",
          period: "fev/2022 – jun/2022",
          summary: "Suporte de primeiro nível, manutenção de equipamentos e apoio a professores.",
          bullets: [],
        },
      ],
    },
  ],

  projects: [
    {
      id: "bohtreinar",
      name: "BohTreinar",
      kind: "App de treino para aluno e treinador",
      status: "Em produção",
      url: "https://bohtreinar.com",
      repo: null,
      problem:
        "Fichas de treino circulam em PDF e planilha: o aluno não registra o que fez e o treinador não acompanha a evolução.",
      solution:
        "Fichas, execução série a série com descanso, histórico, evolução, chat com o treinador e um assistente de IA. Funciona sem internet e instala como app.",
      role:
        "Produto e análise: requisitos, regras de acesso por papel, prioridades e validação. Conduzo o desenvolvimento com agentes de IA, revisando, testando e aprovando cada publicação.",
      architecture:
        "React no navegador. Um Worker da Cloudflare serve o app e intermedia a IA, sem chave no cliente. Firebase Auth e Firestore com regras que isolam cada aluno e cada treinador. Android com Capacitor.",
      challenges:
        "Isolar os dados por papel nas regras do banco, manter o treino funcionando offline e corrigir as barras fixas do Safari no iPhone.",
      learned:
        "Regra de acesso se testa como código: as regras do Firestore têm testes no emulador, ao lado de mais de 1.200 testes automatizados do app.",
      state: "No ar em bohtreinar.com. Versão Android em preparação para a Google Play. Código privado.",
      stack: ["React", "Tailwind CSS", "Cloudflare Workers", "Firebase Auth", "Firestore", "Capacitor"],
      images: {
        main: { src: "/projetos/inicio.webp", alt: "Tela inicial do BohTreinar com o treino do dia e a semana", w: 780, h: 1688 },
        side: [
          { src: "/projetos/treino.webp", alt: "Execução de um treino no BohTreinar, série a série", w: 780, h: 1688 },
          { src: "/projetos/evolucao.webp", alt: "Gráficos de evolução de carga no BohTreinar", w: 780, h: 1688 },
        ],
        video: { src: "/projetos/descanso.webm", poster: "/projetos/descanso.webp", alt: "Contagem do descanso entre séries no BohTreinar" },
      },
    },
    {
      id: "bohcomprar",
      name: "BohComprar",
      kind: "Lista de compras que soma o carrinho",
      status: "Em desenvolvimento",
      url: "https://bohcomprar.marcelo-labs.workers.dev",
      repo: null,
      problem: "No corredor do mercado ninguém sabe quanto a compra já deu até chegar ao caixa.",
      solution:
        "Marca o item, digita o preço e vê o total e quanto resta do limite. Funciona offline e guarda tudo no aparelho, sem login e sem servidor de dados.",
      role: "Ideia, requisitos e validação de uso. Desenvolvido com agentes de IA, com 58 testes automatizados.",
      architecture: "React 19 com TypeScript e Vite, PWA com cache offline e publicação num Worker da Cloudflare.",
      challenges: "Agrupar os itens por corredor a partir do nome, aprendendo com as correções, e lembrar o último preço de cada item sem servidor.",
      learned: "Sem backend, o dado nunca sai do celular; em troca, o backup em JSON vira responsabilidade do app.",
      state: "Publicado para teste. Falta validar numa compra real. Código privado.",
      stack: ["React", "TypeScript", "Vite", "PWA", "Cloudflare Workers"],
      images: {
        main: { src: "/projetos/bohcomprar-light.webp", alt: "BohComprar com três itens no carrinho somando R$ 52,18 de um limite de R$ 250", w: 780, h: 1688 },
        side: [
          { src: "/projetos/bohcomprar-dark.webp", alt: "BohComprar no tema escuro, com a lista separada por seção do mercado", w: 780, h: 1688 },
        ],
      },
    },
    {
      id: "portfolio",
      name: "Este portfólio",
      kind: "Site, currículo em PDF e imagem de compartilhamento",
      status: "Em produção",
      url: "https://portfolio-marcelo-filho.vercel.app/",
      repo: "https://github.com/MarceloLucianoF/portfolio",
      problem: "Currículo, site e LinkedIn desatualizam em ritmos diferentes.",
      solution:
        "Um único arquivo de dados alimenta a página, o currículo em PDF gerado na hora e a imagem que aparece quando o link é compartilhado.",
      role: "Conteúdo, arquitetura e código.",
      architecture: "React e Vite com Tailwind CSS. Funções da Vercel geram o PDF (pdf-lib) e a imagem de compartilhamento (@vercel/og).",
      challenges: "Tema claro e escuro sem piscar no carregamento e texto do PDF selecionável para sistemas de recrutamento.",
      learned: "Dado público e dado privado precisam de lugares diferentes desde o início.",
      state: "No ar. Código aberto no GitHub.",
      stack: ["React", "Vite", "Tailwind CSS", "Vercel Functions", "pdf-lib"],
      images: {
        main: { src: "/projetos/curriculo.webp", alt: "Primeira página do currículo em PDF gerado por este site", w: 1191, h: 1684 },
        side: [],
        wide: { src: "/projetos/og.webp", alt: "Imagem de compartilhamento gerada por este site: Analista de Sistemas, Marcelo Luciano Filho", w: 1200, h: 630 },
      },
    },
  ],

  skills: [
    "Python",
    "SQL e PostgreSQL",
    "ERP Odoo",
    "APIs REST",
    "React e JavaScript",
    "Tailwind CSS",
    "Linux e Docker",
    "Git e GitHub",
    "Levantamento de requisitos",
    "Modelagem de processos e dados",
  ],

  education: [
    { course: "Tecnólogo em Análise e Desenvolvimento de Sistemas", institution: "Estácio", period: "2023 – 2025" },
    { course: "Técnico em Eletrônica", institution: "Instituto Educacional São João da Escócia", period: "2020 – 2022" },
  ],

  certifications: [
    "Introduction to Cybersecurity",
    "Treinamento IA",
    "Customer Success",
    "Introdução ao Customer Success",
  ],

  languages: ["Inglês técnico", "Espanhol básico"],
};

export default profile;
