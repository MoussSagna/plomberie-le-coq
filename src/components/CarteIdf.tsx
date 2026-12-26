import { DEPARTEMENTS, VUE_CARTE, WISSOUS } from '../data/carteIdf'

export function CarteIdf() {
  return (
    <svg
      role="img"
      aria-label="Carte de l'Île-de-France, avec Wissous au sud de Paris"
      viewBox={`-4 -4 ${VUE_CARTE.largeur + 8} ${VUE_CARTE.hauteur + 8}`}
      className="w-full max-w-[540px]"
    >
      {DEPARTEMENTS.map(({ code, trace }) => (
        <path
          key={code}
          d={trace}
          fill="#24407a"
          stroke="#8fa9d9"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      ))}
      <circle cx={WISSOUS.x} cy={WISSOUS.y} r="20" fill="#e2231a" opacity="0.35" />
      <circle cx={WISSOUS.x} cy={WISSOUS.y} r="8" fill="#e2231a" stroke="#fff" strokeWidth="3" />
      <text
        x={WISSOUS.x + 28}
        y={WISSOUS.y + 9}
        fill="#fff"
        stroke="#0f1e3b"
        strokeWidth="5"
        paintOrder="stroke"
        fontSize="26"
        fontWeight="700"
      >
        Wissous
      </text>
    </svg>
  )
}
