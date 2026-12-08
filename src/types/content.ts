export interface PropostaItem {
  titulo: string
  texto: string
  icone?: string
}
export interface Servico {
  nome: string
  descricao: string
  preco?: string | null
}
export interface Depoimento {
  autor: string
  texto: string
  nota?: number | null
  fonte: string
}
export interface FaqItem {
  pergunta: string
  resposta: string
}
export interface Horario {
  dias: string
  abre: string
  fecha: string
}
export interface Plano {
  nome: string
  tipo?: string
  preco: string
  periodo?: string
  destaque?: boolean
}
export interface Unidade {
  nome: string
  endereco: string
  bairro?: string
  cidade: string
  uf?: string
  cep?: string
  whatsapp: string
  telefone?: string
  mapsUrl?: string
  destaque?: string
  horarios?: Horario[]
  planos: Plano[]
}

export interface Textos {
  previa: string
  unidadesTitulo: string
  servicosLead: string
  planosNota: string
  planoSelo: string
  mensagemPlano: string
}

export interface SiteContent {
  textos: Textos
  unidades?: Unidade[]
  empresa: {
    nome: string
    slogan: string
    descricao: string
    fundacao?: number | null
    logo?: string
  }
  nicho: { id: string; subnicho?: string }
  schemaType: string
  hero: { titulo: string; subtitulo: string; cta: string; imagem?: string; imagemAlt?: string }
  proposta: { titulo: string; itens: PropostaItem[] }
  servicos: Servico[]
  sobre: { titulo: string; texto: string; imagem?: string; imagemAlt?: string }
  galeria?: { src: string; alt: string }[]
  diferenciais: { texto: string }[]
  depoimentos: Depoimento[]
  faq: FaqItem[]
  localizacao: {
    endereco: string
    bairro?: string
    cidade: string
    uf?: string
    cep?: string
    mapsUrl?: string
  }
  horarios: Horario[]
  contato: {
    whatsapp: string
    mensagemWhatsapp?: string
    telefone?: string
    email?: string
    instagram?: string
  }
  seo: { titulo: string; descricao: string; imagemOg?: string }
}
