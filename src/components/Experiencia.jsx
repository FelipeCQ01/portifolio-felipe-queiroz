import { experiencias, perfil } from '../data/perfil.js'
import Secao from './Secao.jsx'

// A trajetória é desenhada como uma linha de bonde, com uma parada por etapa.
export default function Experiencia() {
  return (
    <Secao id="experiencia" titulo="Experiência">
      <ol className="linha">
        <li className="parada parada-proxima">
          <p className="detalhe">Próxima parada</p>
          <h3>{perfil.objetivo}</h3>
        </li>
        {experiencias.map((e, i) => (
          <li key={e.cargo} className={i === 0 ? 'parada parada-atual' : 'parada'}>
            <h3>{e.cargo}</h3>
            <p className="detalhe">{e.empresa}, {e.periodo}</p>
            {e.nota && <p className="nota">{e.nota}</p>}
            <ul>
              {e.itens.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </li>
        ))}
      </ol>
    </Secao>
  )
}
