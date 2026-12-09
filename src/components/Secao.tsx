import type { ReactNode } from 'react'

interface Props {
  id: string
  titulo: string
  children: ReactNode
  /** Título em cima, com o conteúdo ocupando a largura toda. */
  larga?: boolean
  className?: string
}

export default function Secao({ id, titulo, children, larga = false, className = '' }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className={`lateral grid gap-x-12 gap-y-7 py-11 md:py-16 ${larga ? '' : 'md:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)]'} ${className}`}
    >
      <h2 id={`${id}-titulo`} className="font-titulo text-3xl font-bold tracking-tight md:text-4xl">
        {titulo}
      </h2>
      <div className="min-w-0">{children}</div>
    </section>
  )
}
