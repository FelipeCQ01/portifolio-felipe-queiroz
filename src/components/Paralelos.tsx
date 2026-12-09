import { paralelos } from '../data/perfil'
import Secao from './Secao'

const tons = ['bg-tom-amarelo', 'bg-tom-verde', 'bg-tom-coral']

export default function Paralelos() {
  return (
    <Secao id="sobre" titulo="O que levo da bancada para o código" larga className="pt-2! md:pt-2!">
      <dl className="grid gap-4 md:grid-cols-3">
        {paralelos.map((p, i) => (
          <div key={p.bancada} className={`rounded-2xl p-6 ${tons[i % tons.length]}`}>
            <dt>{p.bancada}</dt>
            <dd className="mt-2 font-titulo text-[1.375rem] leading-tight font-semibold text-pretty">{p.codigo}</dd>
          </div>
        ))}
      </dl>
    </Secao>
  )
}
