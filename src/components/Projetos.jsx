import { projetos } from '../data/perfil.js'
import Secao from './Secao.jsx'

export default function Projetos() {
  return (
    <Secao id="projetos" titulo="Projetos" variante="secao-ceu">
      {projetos.map((p) => (
        <article key={p.nome} className="projeto">
          <h3>{p.nome}</h3>
          <p>{p.descricao}</p>
          <ul className="fichas">
            {p.tecnologias.map((t) => <li key={t}>{t}</li>)}
          </ul>
          {p.link && <a href={p.link}>Ver código no GitHub</a>}
        </article>
      ))}
    </Secao>
  )
}
