import Cabecalho from './components/Cabecalho.jsx'
import Inicio from './components/Inicio.jsx'
import Paralelos from './components/Paralelos.jsx'
import Experiencia from './components/Experiencia.jsx'
import Projetos from './components/Projetos.jsx'
import Habilidades from './components/Habilidades.jsx'
import Formacao from './components/Formacao.jsx'
import Contato from './components/Contato.jsx'

export default function App() {
  return (
    <>
      <a className="pular" href="#conteudo">Pular para o conteúdo</a>
      <Cabecalho />
      <main id="conteudo">
        <Inicio />
        <Paralelos />
        <Experiencia />
        <Projetos />
        <Habilidades />
        <Formacao />
      </main>
      <Contato />
    </>
  )
}
