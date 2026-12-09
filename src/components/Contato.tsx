import { perfil } from '../data/perfil'

const link = 'underline underline-offset-4 hover:decoration-2 focus-visible:outline-amarelo'

export default function Contato() {
  return (
    <footer id="contato" className="lateral bg-rodape py-12 text-white md:py-20">
      <h2 className="font-titulo text-3xl font-bold tracking-tight md:text-5xl">Tem uma vaga júnior? Vamos conversar.</h2>
      <a href={`mailto:${perfil.email}`} className={`${link} mt-5 mb-7 inline-block text-lg font-semibold wrap-anywhere text-amarelo md:text-2xl`}>
        {perfil.email}
      </a>
      <p className="flex flex-wrap gap-x-7 gap-y-2">
        <a className={link} href={`https://www.${perfil.linkedin}`}>LinkedIn</a>
        <a className={link} href={`https://${perfil.github}`}>GitHub</a>
        <a className={link} href="/curriculo-felipe-queiroz.pdf" download>Currículo em PDF</a>
      </p>
    </footer>
  )
}
