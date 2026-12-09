import { perfil } from '../data/perfil.js'

export default function Contato() {
  return (
    <footer id="contato" className="contato">
      <div className="contato-corpo">
        <h2>Tem uma vaga júnior? Vamos conversar.</h2>
        <a className="contato-email" href={`mailto:${perfil.email}`}>{perfil.email}</a>
        <p>
          <a href={`https://www.${perfil.linkedin}`}>LinkedIn</a>
          <a href={`https://${perfil.github}`}>GitHub</a>
          <a href="/curriculo-felipe-queiroz.pdf" download>Currículo em PDF</a>
        </p>
      </div>
    </footer>
  )
}
