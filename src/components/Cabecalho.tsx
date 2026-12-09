import { useState } from 'react'

type Tema = 'claro' | 'escuro'

const links = [
  { href: '#habilidades', texto: 'Habilidades' },
  { href: '#projetos', texto: 'Projetos' },
  { href: '#experiencia', texto: 'Experiência' },
  { href: '#contato', texto: 'Contato' },
]

function temaInicial(): Tema {
  const salvo = document.documentElement.dataset.tema
  if (salvo === 'claro' || salvo === 'escuro') return salvo
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'escuro' : 'claro'
}

export default function Cabecalho() {
  const [tema, setTema] = useState<Tema>(temaInicial)
  const proximo: Tema = tema === 'escuro' ? 'claro' : 'escuro'

  function trocarTema() {
    document.documentElement.dataset.tema = proximo
    try {
      localStorage.setItem('tema', proximo)
    } catch {
      // Sem armazenamento disponível, o tema vale só para esta visita.
    }
    setTema(proximo)
  }

  return (
    <header className="lateral sticky top-0 z-10 flex flex-wrap items-center gap-x-7 gap-y-1 bg-ceu py-3">
      <a href="#conteudo" className="mr-auto font-titulo text-xl font-bold">Felipe Queiroz</a>
      <nav
        aria-label="Principal"
        className="order-last flex w-full justify-between gap-2 text-[0.9375rem] font-medium sm:order-none sm:w-auto sm:gap-7 sm:text-base"
      >
        {links.map(({ href, texto }) => (
          <a key={href} href={href} className="py-1.5 underline-offset-4 hover:text-destaque hover:underline">{texto}</a>
        ))}
      </nav>
      <button
        type="button"
        onClick={trocarTema}
        className="rounded-full bg-superficie px-4 py-1.5 text-[0.9375rem] font-semibold whitespace-nowrap hover:text-destaque"
      >
        {proximo === 'escuro' ? 'Modo noite' : 'Modo dia'}
      </button>
    </header>
  )
}
