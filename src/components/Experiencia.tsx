import type { ReactNode } from 'react'
import { experiencias, perfil } from '../data/perfil'
import Secao from './Secao'

interface ParadaProps {
  children: ReactNode
  tipo: 'proxima' | 'atual' | 'anterior'
  ultima?: boolean
}

function Parada({ children, tipo, ultima = false }: ParadaProps) {
  return (
    <li className={`relative pl-10 ${ultima ? '' : 'pb-10'}`}>
      {!ultima && (
        <span
          aria-hidden="true"
          className={`absolute top-6 -bottom-1 left-2 border-l-4 border-destaque ${tipo === 'proxima' ? 'border-dotted' : ''}`}
        />
      )}
      <span
        aria-hidden="true"
        className={`absolute top-1 left-0 size-5 rounded-full border-4 border-destaque ${tipo === 'atual' ? 'bg-amarelo' : 'bg-fundo'}`}
      />
      {children}
    </li>
  )
}

const titulo = 'font-titulo text-[1.375rem] font-semibold'

// A trajetória é desenhada como uma linha de bonde, com uma parada por etapa.
export default function Experiencia() {
  return (
    <Secao id="experiencia" titulo="Experiência">
      <ol>
        <Parada tipo="proxima">
          <p className="text-suave">Próxima parada</p>
          <h3 className={titulo}>{perfil.objetivo}</h3>
        </Parada>
        {experiencias.map((e, i) => (
          <Parada key={e.cargo} tipo={i === 0 ? 'atual' : 'anterior'} ultima={i === experiencias.length - 1}>
            <h3 className={titulo}>{e.cargo}</h3>
            <p className="text-suave">{e.empresa}, {e.periodo}</p>
            {e.nota && (
              <p className="mt-2 inline-block rounded-full bg-tom-amarelo px-3 py-0.5 text-[0.9375rem] font-semibold">{e.nota}</p>
            )}
            <ul className="mt-3 list-disc space-y-1.5 pl-5 marker:text-destaque">
              {e.itens.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </Parada>
        ))}
      </ol>
    </Secao>
  )
}
