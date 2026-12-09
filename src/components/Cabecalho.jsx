import { useState } from 'react'

const links = [
  ['#experiencia', 'Experiência'],
  ['#projetos', 'Projetos'],
  ['#habilidades', 'Habilidades'],
  ['#contato', 'Contato'],
]

function temaInicial() {
  const salvo = document.documentElement.dataset.tema
  if (salvo) return salvo
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'escuro' : 'claro'
}

export default function Cabecalho() {
  const [tema, setTema] = useState(temaInicial)
  const proximo = tema === 'escuro' ? 'claro' : 'escuro'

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
    <header className="cabecalho">
      <a className="marca" href="#conteudo">Felipe Queiroz</a>
      <nav aria-label="Principal">
        {links.map(([href, texto]) => (
          <a key={href} href={href}>{texto}</a>
        ))}
      </nav>
      <button type="button" className="tema" onClick={trocarTema}>
        {proximo === 'escuro' ? 'Modo noite' : 'Modo dia'}
      </button>
    </header>
  )
}
