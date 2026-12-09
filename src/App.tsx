import Cabecalho from './components/Cabecalho'
import Contato from './components/Contato'
import Experiencia from './components/Experiencia'
import Formacao from './components/Formacao'
import Habilidades from './components/Habilidades'
import Inicio from './components/Inicio'
import Paralelos from './components/Paralelos'
import Projetos from './components/Projetos'

export default function App() {
  return (
    <>
      <a
        href="#conteudo"
        className="sr-only z-20 bg-superficie px-4 py-3 text-destaque focus:not-sr-only focus:absolute focus:top-4 focus:left-4"
      >
        Pular para o conteúdo
      </a>
      <Cabecalho />
      <main id="conteudo">
        <Inicio />
        <Habilidades />
        <Projetos />
        <Experiencia />
        <Paralelos />
        <Formacao />
      </main>
      <Contato />
    </>
  )
}
