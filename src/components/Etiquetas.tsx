interface Props {
  itens: string[]
  destaque?: boolean
}

export default function Etiquetas({ itens, destaque = true }: Props) {
  const cor = destaque ? 'border-tom-verde bg-tom-verde' : 'border-linha'
  return (
    <ul className="flex flex-wrap gap-2">
      {itens.map((item) => (
        <li key={item} className={`rounded-full border px-3.5 py-0.5 font-medium first-letter:uppercase ${cor}`}>
          {item}
        </li>
      ))}
    </ul>
  )
}
