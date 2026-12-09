import { useEffect, type ReactNode } from 'react'
import { experiencias, formacao, habilidades, perfil, projetos } from './data/perfil'
import { linkWhatsapp } from './whatsapp'

function Bloco({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <section className="mt-[3.8mm]">
      <h2 className="mb-[1.2mm] break-after-avoid text-[12.5pt] font-bold text-vinho">{titulo}</h2>
      <div className="space-y-[2.6mm]">{children}</div>
    </section>
  )
}

function TituloComPeriodo({ titulo, periodo }: { titulo: string; periodo: string }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-[5mm]">
      <h3 className="text-[10.8pt] font-bold">{titulo}</h3>
      <span className="whitespace-nowrap text-cv-suave">{periodo}</span>
    </div>
  )
}

const contato = 'flex flex-wrap gap-x-[5mm] gap-y-[0.5mm] text-[9.5pt] text-cv-suave'

export default function Curriculo() {
  // O PDF de public/ vai para o GitHub, então o telefone só entra em /curriculo?telefone
  const comTelefone = new URLSearchParams(window.location.search).has('telefone')
  const telefone = comTelefone ? perfil.telefone : undefined
  const destaques = projetos.filter((p) => p.noCurriculo)

  useEffect(() => {
    document.title = `Currículo - ${perfil.nome}`
  }, [])

  return (
    <div className="min-h-screen bg-cv-fundo px-4 pt-6 pb-12 print:min-h-0 print:bg-white print:p-0">
      <div className="mx-auto mb-4 flex max-w-[210mm] items-center justify-between print:hidden">
        <a href="/" className="text-vinho underline underline-offset-4">Voltar ao site</a>
        <button type="button" onClick={() => window.print()} className="rounded bg-vinho px-4 py-2.5 font-semibold text-white">
          Salvar em PDF
        </button>
      </div>

      {/* Arial sem kerning: assim os sistemas de RH leem os espaços do PDF corretamente. */}
      <main className="mx-auto max-w-[210mm] bg-white px-5 py-6 font-[Arial,Helvetica,sans-serif] text-[10pt] leading-[1.38] text-cv-texto [font-kerning:none] sm:px-[17mm] sm:py-[15mm] print:max-w-none print:p-0">
        <header className="border-b-2 border-vinho pb-[3mm]">
          <h1 className="text-[23pt] font-bold">{perfil.nome}</h1>
          <p className="mt-[1.5mm] text-[12pt] font-bold text-vinho">{perfil.objetivo} | {perfil.stack.join(', ')}</p>
          <p className={`${contato} mt-[2.5mm]`}>
            <span>{perfil.local}</span>
            {telefone && <a href={linkWhatsapp(telefone)}>{telefone}</a>}
            <a href={`mailto:${perfil.email}`}>{perfil.email}</a>
          </p>
          <p className={`${contato} mt-[1mm]`}>
            <a href={`https://www.${perfil.linkedin}`}>{perfil.linkedin}</a>
            <a href={`https://${perfil.github}`}>{perfil.github}</a>
            <a href={`https://${perfil.site}`}>{perfil.site}</a>
          </p>
        </header>

        <Bloco titulo="Resumo profissional">
          <p>{perfil.resumoCurriculo}</p>
        </Bloco>

        <Bloco titulo="Competências">
          <ul className="space-y-[0.6mm]">
            {habilidades.map((h) => (
              <li key={h.grupo}><strong>{h.grupo}:</strong> {h.itens.join(', ')}</li>
            ))}
          </ul>
        </Bloco>

        {destaques.length > 0 && (
          <Bloco titulo="Projetos">
            {destaques.map((p) => (
              <article key={p.nome} className="break-inside-avoid">
                <div className="flex flex-wrap items-baseline justify-between gap-x-[5mm]">
                  <h3 className="text-[10.8pt] font-bold">{p.nome}{p.status && ` (${p.status.toLowerCase()})`}</h3>
                  {p.link && <a href={p.link} className="text-cv-suave">{p.link.replace('https://', '')}</a>}
                </div>
                <p className="text-cv-suave">{p.tecnologias.join(', ')}</p>
                <p>{p.descricao}</p>
              </article>
            ))}
          </Bloco>
        )}

        <Bloco titulo="Formação acadêmica">
          <article className="break-inside-avoid">
            <TituloComPeriodo titulo={formacao.curso} periodo={formacao.periodo} />
            <p className="text-cv-suave">{formacao.instituicao}</p>
            <p>{formacao.foco}. Disciplinas: {formacao.disciplinas.join(', ').toLowerCase()}.</p>
          </article>
        </Bloco>

        <Bloco titulo="Experiência profissional">
          {experiencias.map((e) => (
            <article key={e.cargo} className="break-inside-avoid">
              <TituloComPeriodo titulo={e.cargo} periodo={e.periodo} />
              <p className="text-cv-suave">{e.empresa}{e.nota && ` | ${e.nota}`}</p>
              <ul className="mt-[1mm] list-disc space-y-[0.6mm] pl-[4.5mm]">
                {e.itens.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </article>
          ))}
        </Bloco>
      </main>
    </div>
  )
}
