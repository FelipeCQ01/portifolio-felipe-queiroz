import { paralelos } from '../data/perfil.js'
import Secao from './Secao.jsx'

export default function Paralelos() {
  return (
    <Secao id="sobre" titulo="O que levo da bancada para o código" variante="secao-larga">
      <dl className="paralelos">
        {paralelos.map((p) => (
          <div key={p.bancada}>
            <dt>{p.bancada}</dt>
            <dd>{p.codigo}</dd>
          </div>
        ))}
      </dl>
    </Secao>
  )
}
