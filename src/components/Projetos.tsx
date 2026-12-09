import { projetos } from '../data/perfil'
import Etiquetas from './Etiquetas'
import Secao from './Secao'

export default function Projetos() {
  return (
    <Secao id="projetos" titulo="Projetos" className="bg-ceu">
      <div className="space-y-4">
        {projetos.map((p) => (
          <article key={p.nome} className="space-y-3 rounded-2xl bg-superficie p-6 md:p-8">
            <h3 className="font-titulo text-[1.375rem] font-semibold">{p.nome}</h3>
            <p>{p.descricao}</p>
            <Etiquetas itens={p.tecnologias} />
            {p.link && (
              <a href={p.link} className="inline-block font-semibold text-destaque underline underline-offset-4 hover:decoration-2">
                Ver código no GitHub
              </a>
            )}
          </article>
        ))}
      </div>
    </Secao>
  )
}
