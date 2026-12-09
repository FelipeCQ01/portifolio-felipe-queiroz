import { habilidades } from '../data/perfil.js'
import Secao from './Secao.jsx'

export default function Habilidades() {
  return (
    <Secao id="habilidades" titulo="Habilidades">
      <dl className="tabela">
        {habilidades.map((h) => (
          <div key={h.grupo}>
            <dt>{h.grupo}</dt>
            <dd>
              <ul className="fichas">
                {h.itens.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Secao>
  )
}
