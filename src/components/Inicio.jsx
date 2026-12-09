import { experiencias, formacao, perfil } from '../data/perfil.js'
import Cena from './Cena.jsx'

export default function Inicio() {
  const atual = experiencias[0]
  const ficha = [
    ['Hoje', `${atual.cargo} na ${atual.empresa}`],
    ['Formação', `${formacao.curso}, ${formacao.periodo.split('– ')[1]}`],
    ['Stack', perfil.stack.join(', ')],
    ['Idioma', 'Inglês avançado'],
    ['Base', perfil.local],
  ]

  return (
    <section className="inicio">
      <div className="inicio-corpo">
        <div>
          <h1>Eu conserto as máquinas. Agora quero escrever o que roda nelas.</h1>
          <p className="lide">
            Sou Felipe Costa Queiroz. Trabalho com suporte técnico desde 2025, estou concluindo o
            Técnico em Informática e busco minha primeira vaga como desenvolvedor back-end júnior.
          </p>
          <div className="acoes">
            <a className="botao" href="/curriculo-felipe-queiroz.pdf" download>Baixar currículo</a>
            <a className="botao botao-contorno" href="#contato">Entrar em contato</a>
          </div>
        </div>

        <dl className="ficha" aria-label="Resumo do perfil">
          {ficha.map(([campo, valor]) => (
            <div key={campo}>
              <dt>{campo}</dt>
              <dd>{valor}</dd>
            </div>
          ))}
        </dl>
      </div>
      <Cena />
    </section>
  )
}
