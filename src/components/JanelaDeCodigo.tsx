import type { ReactNode } from 'react'
import { experiencias, formacao, perfil } from '../data/perfil'

const Texto = ({ children }: { children: string }) => (
  <span className="text-editor-string">'{children}'</span>
)

function Campo({ nome, children }: { nome: string; children: ReactNode }) {
  return (
    <>
      <span className="text-editor-chave">'{nome}'</span> {'=>'} {children},
    </>
  )
}

// O resumo do perfil, escrito como um arquivo PHP.
export default function JanelaDeCodigo() {
  const atual = experiencias[0]
  const campos: [string, ReactNode][] = [
    ['nome', <Texto>{perfil.nome}</Texto>],
    ['hoje', <Texto>{`${atual.cargo} na ${atual.empresa}`}</Texto>],
    ['formacao', <Texto>{formacao.curso}</Texto>],
    ['stack', <>[{perfil.stack.map((s, i) => <span key={s}>{i > 0 && ', '}<Texto>{s}</Texto></span>)}]</>],
    ['idioma', <Texto>Inglês avançado</Texto>],
    ['base', <Texto>{perfil.local}</Texto>],
    ['busco', <Texto>{perfil.objetivo}</Texto>],
  ]

  const linhas: { recuo?: boolean; conteudo: ReactNode }[] = [
    { conteudo: <span className="text-editor-variavel">{'<?php'}</span> },
    { conteudo: ' ' },
    { conteudo: <><span className="text-editor-variavel">$dev</span> = [</> },
    ...campos.map(([nome, valor]) => ({ recuo: true, conteudo: <Campo nome={nome}>{valor}</Campo> })),
    { conteudo: '];' },
  ]

  return (
    <figure aria-label="Resumo do perfil em código PHP" className="min-w-0 overflow-hidden rounded-2xl bg-editor text-editor-texto">
      <figcaption className="flex bg-editor-aba font-mono text-sm">
        <span className="bg-editor px-5 py-2.5">perfil.php</span>
      </figcaption>
      <code className="block py-4 pr-4 font-mono text-[0.8125rem] leading-7 [font-variant-ligatures:none] sm:text-sm sm:leading-7">
        {linhas.map(({ recuo, conteudo }, i) => (
          <span key={i} className="flex">
            <span aria-hidden="true" className="w-11 shrink-0 pr-4 text-right text-editor-numero select-none">{i + 1}</span>
            <span className={`min-w-0 ${recuo ? 'pl-8 -indent-4' : ''}`}>{conteudo}</span>
          </span>
        ))}
      </code>
    </figure>
  )
}
