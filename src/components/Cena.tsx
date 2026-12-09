// Ilustração do bondinho de Santa Teresa passando sobre os Arcos da Lapa.
// As cores vêm do index.css, então a cena vira noite no tema escuro.

const LARGURA = 2400
const VAO = 80

// Uma parede só, com os vãos recortados em duas fileiras.
const arcos: string[] = [`M0 150H${LARGURA}V360H0Z`]
for (let x = 0; x < LARGURA; x += VAO) {
  arcos.push(`M${x + 17} 236V196a23 23 0 0 1 46 0V236Z`)
  arcos.push(`M${x + 17} 360V278a23 23 0 0 1 46 0V360Z`)
}

const casas: [x: number, y: number, cor: string][] = [
  [960, 98, 'fill-casa-coral'], [1000, 82, 'fill-casa-branca'], [1038, 92, 'fill-casa-amarela'],
  [1330, 96, 'fill-casa-branca'], [1368, 84, 'fill-casa-coral'], [1408, 100, 'fill-casa-amarela'],
]

const estrelas: [x: number, y: number][] = [
  [180, 40], [420, 84], [640, 26], [860, 62], [1010, 22], [1180, 44],
  [1390, 30], [1600, 70], [1790, 24], [1990, 58], [2230, 36],
]

function Bonde() {
  return (
    <g className="animate-chegada motion-reduce:animate-none">
      <path className="fill-none stroke-cabo stroke-[1.5]" d="M85 72 L104 38" />
      <rect className="fill-bonde-janela" x="8" y="84" width="154" height="36" />
      <g className="fill-tinta">
        <circle cx="54" cy="104" r="7" /><rect x="45" y="110" width="18" height="12" rx="5" />
        <circle cx="84" cy="101" r="7" /><rect x="75" y="107" width="18" height="14" rx="5" />
        <circle cx="143" cy="103" r="7" /><rect x="134" y="109" width="18" height="12" rx="5" />
      </g>
      <g className="fill-amarelo">
        <rect x="-5" y="70" width="180" height="10" rx="5" />
        <rect x="4" y="78" width="162" height="8" />
        {[4, 35, 66, 97, 128, 160].map((x) => <rect key={x} x={x} y="84" width="6" height="36" />)}
        <rect x="0" y="116" width="170" height="25" rx="4" />
      </g>
      <rect className="fill-bonde-faixa" x="0" y="125" width="170" height="5" />
      <g className="fill-tinta">
        <rect x="14" y="140" width="142" height="4" />
        <circle cx="40" cy="143" r="7" />
        <circle cx="130" cy="143" r="7" />
      </g>
    </g>
  )
}

export default function Cena() {
  return (
    <svg className="block h-[clamp(200px,23vw,360px)] w-full" viewBox={`0 0 ${LARGURA} 360`} preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <g className="fill-estrela">
        {estrelas.map(([x, y]) => <circle key={x} cx={x} cy={y} r="2" />)}
      </g>
      <circle className="fill-astro" cx="1440" cy="46" r="30" />

      <path className="fill-morro-longe" d="M0 250C200 170 330 150 520 190S760 230 860 200C960 170 1010 120 1110 130S1390 220 1480 200C1520 190 1535 60 1590 42C1650 26 1690 110 1720 170C1760 196 1800 140 1860 144S2000 200 2120 180S2320 150 2400 190V360H0Z" />
      <path className="fill-morro-perto" d="M0 200C160 130 300 110 460 150S740 190 880 130C990 88 1100 92 1200 124S1370 92 1470 128S1760 210 1940 160S2260 110 2400 160V360H0Z" />

      {casas.map(([x, y, cor]) => (
        <g key={x}>
          <rect className={cor} x={x} y={y} width="30" height="50" />
          <path className="fill-telhado" d={`M${x - 4} ${y}L${x + 15} ${y - 13}L${x + 34} ${y}Z`} />
          <rect className="fill-casa-janela" x={x + 6} y={y + 10} width="7" height="10" />
          <rect className="fill-casa-janela" x={x + 18} y={y + 10} width="7" height="10" />
        </g>
      ))}

      <path className="fill-none stroke-cabo stroke-[1.5]" d={`M0 38H${LARGURA}`} />
      <path className="fill-arcos" fillRule="evenodd" d={arcos.join('')} />
      <rect className="fill-trilho" y="148" width={LARGURA} height="6" />
      <g transform="translate(1115 0)"><Bonde /></g>
      <path className="fill-fundo" d="M0 336C300 306 620 346 980 328S1640 310 1900 332S2260 340 2400 322V361H0Z" />
    </svg>
  )
}
