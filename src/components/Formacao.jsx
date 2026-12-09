import { formacao } from '../data/perfil.js'
import Secao from './Secao.jsx'

export default function Formacao() {
  return (
    <Secao id="formacao" titulo="Formação">
      <article className="formacao">
        <h3>{formacao.curso}</h3>
        <p className="detalhe">{formacao.instituicao}, {formacao.periodo}</p>
        <p>{formacao.foco}. Disciplinas: {formacao.disciplinas.join(', ').toLowerCase()}.</p>
        <p>Depois do técnico, pretendo entrar na faculdade para seguir carreira em desenvolvimento.</p>
      </article>
    </Secao>
  )
}
