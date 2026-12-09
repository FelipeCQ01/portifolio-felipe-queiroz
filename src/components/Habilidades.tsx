import { habilidades } from '../data/perfil'
import Etiquetas from './Etiquetas'
import Secao from './Secao'

export default function Habilidades() {
  return (
    <Secao id="habilidades" titulo="Habilidades">
      <dl className="space-y-4">
        {habilidades.map((h) => (
          <div key={h.grupo} className="grid items-baseline gap-x-6 gap-y-1.5 sm:grid-cols-[9.5rem_1fr]">
            <dt className="text-suave">{h.grupo}</dt>
            <dd><Etiquetas itens={h.itens} destaque={h.dev ?? false} /></dd>
          </div>
        ))}
      </dl>
    </Secao>
  )
}
