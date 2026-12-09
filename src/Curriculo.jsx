import { useEffect } from 'react'
import { experiencias, formacao, habilidades, perfil, projetos } from './data/perfil.js'
import './curriculo.css'

function formatarTelefone(valor) {
  const n = (valor ?? '').replace(/\D/g, '')
  return n.length === 11 ? `(${n.slice(0, 2)}) ${n.slice(2, 7)}-${n.slice(7)}` : null
}

export default function Curriculo() {
  const telefone = formatarTelefone(new URLSearchParams(window.location.search).get('tel'))
  const destaques = projetos.filter((p) => p.noCurriculo)

  useEffect(() => {
    document.title = `Currículo - ${perfil.nome}`
  }, [])

  return (
    <div className="cv-pagina">
      <div className="cv-barra">
        <a href="/">Voltar ao site</a>
        <button type="button" onClick={() => window.print()}>Salvar em PDF</button>
      </div>

      <main className="cv">
        <header>
          <h1>{perfil.nome}</h1>
          <p className="cv-objetivo">{perfil.objetivo} | {perfil.stack.join(', ')}</p>
          <p className="cv-contato">
            <span>{perfil.local}</span>
            {telefone && <span>{telefone}</span>}
            <a href={`mailto:${perfil.email}`}>{perfil.email}</a>
          </p>
          <p className="cv-contato">
            <a href={`https://www.${perfil.linkedin}`}>{perfil.linkedin}</a>
            <a href={`https://${perfil.github}`}>{perfil.github}</a>
          </p>
        </header>

        <section>
          <h2>Resumo profissional</h2>
          <p>{perfil.resumoCurriculo}</p>
        </section>

        <section>
          <h2>Competências</h2>
          <ul className="cv-competencias">
            {habilidades.map((h) => (
              <li key={h.grupo}><strong>{h.grupo}:</strong> {h.itens.join(', ')}</li>
            ))}
          </ul>
        </section>

        {destaques.length > 0 && (
          <section>
            <h2>Projetos</h2>
            {destaques.map((p) => (
              <article key={p.nome}>
                <h3>{p.nome}</h3>
                <p>{p.descricao}</p>
                <p>Tecnologias: {p.tecnologias.join(', ')}</p>
                {p.link && <a href={p.link}>{p.link.replace('https://', '')}</a>}
              </article>
            ))}
          </section>
        )}

        <section>
          <h2>Formação acadêmica</h2>
          <article>
            <div className="cv-linha">
              <h3>{formacao.curso}</h3>
              <span>{formacao.periodo}</span>
            </div>
            <p className="cv-empresa">{formacao.instituicao}</p>
            <p>{formacao.foco}. Disciplinas: {formacao.disciplinas.join(', ').toLowerCase()}.</p>
          </article>
        </section>

        <section>
          <h2>Experiência profissional</h2>
          {experiencias.map((e) => (
            <article key={e.cargo}>
              <div className="cv-linha">
                <h3>{e.cargo}</h3>
                <span>{e.periodo}</span>
              </div>
              <p className="cv-empresa">{e.empresa}{e.nota && ` | ${e.nota}`}</p>
              <ul>
                {e.itens.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </article>
          ))}
        </section>
      </main>
    </div>
  )
}
