import { formacao } from '../data/perfil'
import Secao from './Secao'

export default function Formacao() {
  return (
    <Secao id="formacao" titulo="Formação" className="pt-2! md:pt-2!">
      <h3 className="font-titulo text-[1.375rem] font-semibold">{formacao.curso}</h3>
      <p className="text-suave">{formacao.instituicao}, {formacao.periodo}</p>
      <p className="mt-3">{formacao.foco}. Disciplinas: {formacao.disciplinas.join(', ').toLowerCase()}.</p>
      <p className="mt-3">Meu próximo passo nos estudos é entrar na faculdade para seguir carreira em desenvolvimento.</p>
    </Secao>
  )
}
