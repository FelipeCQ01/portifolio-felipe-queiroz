import type { Experiencia, Formacao, GrupoDeHabilidades, Paralelo, Perfil, Projeto } from '../types'

// Todo o conteúdo do site E do currículo (/curriculo) sai deste arquivo.

export const perfil: Perfil = {
  nome: 'Felipe Costa Queiroz',
  objetivo: 'Desenvolvedor Back-end Júnior',
  stack: ['PHP', 'Laravel', 'MySQL'],
  local: 'Santa Teresa, Rio de Janeiro',
  email: 'felipcoqueiroz@gmail.com',
  // O número não fica no código, porque este repositório é público.
  // Ele vem do arquivo .env no computador. Sem ele, como no site publicado, o WhatsApp não aparece.
  telefone: import.meta.env.VITE_TELEFONE,
  linkedin: 'linkedin.com/in/felipe-costa-queiroz',
  github: 'github.com/FelipeCQ01',
  site: 'felipe-queiroz-dev.vercel.app',

  resumoCurriculo:
    'Técnico em Informática formado pelo Colégio Santo Inácio, com foco em desenvolvimento back-end em PHP, Laravel e MySQL. Atuo na área de TI desde março de 2025 e fui efetivado como auxiliar técnico após o estágio. Trago da assistência técnica a prática de diagnosticar problemas, priorizar demandas e documentar soluções. Busco minha primeira oportunidade como desenvolvedor júnior e pretendo cursar o ensino superior na área.',
}

export const experiencias: Experiencia[] = [
  {
    cargo: 'Auxiliar técnico',
    empresa: 'Apnetworks',
    periodo: 'mai. 2026 – atual',
    nota: 'Efetivado após o estágio',
    itens: [
      'Faço a triagem de 12 a 18 equipamentos por semana e priorizo os reparos mais urgentes.',
      'Diagnostico falhas e recupero máquinas que seriam substituídas, reduzindo a troca de equipamentos.',
      'Faço manutenção de impressoras e notebooks, com devolução no mesmo dia.',
      'Mantenho a documentação técnica e o inventário de equipamentos.',
    ],
  },
  {
    cargo: 'Estagiário de suporte de informática',
    empresa: 'Apnetworks',
    periodo: 'mar. 2025 – mai. 2026',
    itens: [
      'Abri e acompanhei tickets de suporte técnico.',
      'Dei suporte a sistemas Windows e Linux, com instalação, configuração e atualização de software.',
      'Formatei computadores, fiz backup de dados e configurei periféricos.',
    ],
  },
]

export const formacao: Formacao = {
  curso: 'Técnico em Informática',
  foco: 'Foco em programação',
  instituicao: 'Colégio Santo Inácio, Rio de Janeiro',
  periodo: 'fev. 2025 – dez. 2026',
  disciplinas: [
    'Lógica de programação',
    'Programação web',
    'Desenvolvimento back-end',
    'Desenvolvimento front-end',
    'Banco de dados',
    'Desenvolvimento de sistemas',
  ],
}

export const habilidades: GrupoDeHabilidades[] = [
  { grupo: 'Linguagens', itens: ['PHP', 'JavaScript', 'SQL', 'HTML', 'CSS'], dev: true },
  { grupo: 'Frameworks', itens: ['Laravel', 'Bootstrap'], dev: true },
  { grupo: 'Banco de dados', itens: ['MySQL'], dev: true },
  { grupo: 'Ferramentas', itens: ['Git', 'Pacote Office'], dev: true },
  { grupo: 'Sistemas', itens: ['Windows', 'Linux'] },
  {
    grupo: 'Infraestrutura',
    itens: ['Diagnóstico de hardware e software', 'backup', 'redes (básico)', 'segurança da informação (básico)'],
  },
  { grupo: 'Idiomas', itens: ['Inglês avançado'] },
]

export const paralelos: Paralelo[] = [
  {
    bancada: 'Triagem de equipamentos',
    codigo: 'Entender o que é urgente antes de sair resolvendo.',
  },
  {
    bancada: 'Diagnóstico de falhas',
    codigo: 'Reproduzir o erro, isolar a causa e só então corrigir.',
  },
  {
    bancada: 'Tickets e documentação',
    codigo: 'Registrar o que foi feito para a próxima pessoa não começar do zero.',
  },
]

// Para adicionar um projeto, copie um bloco { ... } e troque os dados.
// Com noCurriculo: true, ele também aparece no currículo.
export const projetos: Projeto[] = [
  {
    nome: 'Oficina Mecânica',
    status: 'Em desenvolvimento',
    descricao:
      'Sistema web para gestão de oficinas, iniciado no curso técnico. Tem cadastro completo de mecânicos (CRUD), com validação e arquitetura MVC, e banco já modelado para os próximos módulos: carros e serviços.',
    tecnologias: ['PHP', 'Laravel', 'MySQL', 'Blade', 'Bootstrap'],
    link: 'https://github.com/FelipeCQ01/oficina-mecanica-laravel',
    noCurriculo: true,
  },
  {
    nome: 'StudyMind ENEM',
    status: 'Protótipo',
    descricao:
      'Assistente de estudos para o ENEM criado no Google NotebookLM. Uma cadeia de dez prompts usa fontes oficiais e o desempenho do estudante para definir prioridades, montar sessões de estudo e analisar erros.',
    tecnologias: ['Google NotebookLM', 'Engenharia de prompts', 'Markdown'],
    link: 'https://github.com/FelipeCQ01/studymind-enem',
    noCurriculo: true,
  },
  {
    nome: 'Este portfólio',
    descricao:
      'Site em React e TypeScript, estilizado com Tailwind CSS e publicado na Vercel. Também roda em Docker, com Nginx. O currículo é gerado a partir dos mesmos dados da página.',
    tecnologias: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Docker', 'Vercel'],
    link: 'https://github.com/FelipeCQ01/portifolio-felipe-queiroz',
    noCurriculo: false,
  },
]
