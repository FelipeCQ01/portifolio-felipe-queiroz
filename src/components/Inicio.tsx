import foto from '../assets/felipe.jpg'
import { perfil } from '../data/perfil'
import Cena from './Cena'
import JanelaDeCodigo from './JanelaDeCodigo'

const botao = 'rounded-full border-2 px-6 py-2.5 font-semibold'

export default function Inicio() {
  return (
    <section className="overflow-hidden bg-ceu">
      <div className="lateral grid items-center gap-x-14 gap-y-9 pt-8 pb-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:pt-10">
        <div>
          <div className="flex items-center gap-5">
            <img
              src={foto}
              alt={`Foto de ${perfil.nome}`}
              width={200}
              height={200}
              className="size-28 shrink-0 rounded-full border-4 border-amarelo object-cover sm:size-32"
            />
            <p className="leading-snug">
              <span className="block font-titulo text-2xl font-bold">{perfil.nome}</span>
              <span className="text-suave">Back-end com {perfil.stack.slice(0, 2).join(' e ')}</span>
            </p>
          </div>
          <h1 className="mt-6 font-titulo text-4xl leading-[1.06] font-bold tracking-tight sm:text-5xl">
            Eu conserto as máquinas. Agora quero escrever o que roda nelas.
          </h1>
          <p className="mt-5 max-w-xl text-lg text-suave">
            Trabalho com suporte técnico desde 2025, estou concluindo o Técnico em Informática e busco
            minha primeira vaga como desenvolvedor back-end júnior.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="/curriculo-felipe-queiroz.pdf"
              download
              className={`${botao} border-botao bg-botao text-botao-texto hover:border-botao-sobre hover:bg-botao-sobre`}
            >
              Baixar currículo
            </a>
            <a href="#projetos" className={`${botao} border-texto hover:bg-superficie`}>Ver projetos</a>
          </div>
        </div>
        <JanelaDeCodigo />
      </div>
      <Cena />
    </section>
  )
}
