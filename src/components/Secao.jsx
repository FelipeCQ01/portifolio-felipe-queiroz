export default function Secao({ id, titulo, variante = '', children }) {
  return (
    <section id={id} className={`secao ${variante}`} aria-labelledby={`${id}-titulo`}>
      <h2 id={`${id}-titulo`}>{titulo}</h2>
      <div className="secao-corpo">{children}</div>
    </section>
  )
}
