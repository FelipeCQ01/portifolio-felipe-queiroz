export interface Perfil {
  nome: string
  objetivo: string
  stack: string[]
  local: string
  email: string
  telefone?: string
  linkedin: string
  github: string
  site: string
  resumoCurriculo: string
}

export interface Experiencia {
  cargo: string
  empresa: string
  periodo: string
  nota?: string
  itens: string[]
}

export interface Formacao {
  curso: string
  foco: string
  instituicao: string
  periodo: string
  disciplinas: string[]
}

export interface GrupoDeHabilidades {
  grupo: string
  itens: string[]
  /** Grupos ligados a desenvolvimento aparecem com mais destaque no site. */
  dev?: boolean
}

export interface Paralelo {
  bancada: string
  codigo: string
}

export interface Projeto {
  nome: string
  /** Ex.: 'Em desenvolvimento'. Aparece ao lado do nome. */
  status?: string
  descricao: string
  tecnologias: string[]
  link?: string
  /** Se for true, o projeto também aparece no currículo. */
  noCurriculo: boolean
}
