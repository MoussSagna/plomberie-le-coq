import { AFFICHER_PROVISOIRE } from '../config/entreprise'
import { REALISATIONS, type Realisation } from '../data/realisations'
import { Provisoire } from './Provisoire'
import { Reveal } from './Reveal'

function Photo({ src, titre, moment }: { src: string; titre: string; moment?: string }) {
  return (
    <div className="relative">
      <img
        src={src}
        alt={moment ? `${titre}, ${moment.toLowerCase()} les travaux` : titre}
        loading="lazy"
        className="aspect-4/3 w-full rounded-xl object-cover"
      />
      {moment && (
        <span className="absolute top-3 left-3 rounded-md bg-nuit px-2.5 py-1 text-sm font-bold text-white">
          {moment}
        </span>
      )}
    </div>
  )
}

export function Realisations({ chantiers = REALISATIONS }: { chantiers?: Realisation[] }) {
  if (chantiers.length === 0 && !AFFICHER_PROVISOIRE) return null

  return (
    <section id="realisations" className="px-6 py-16 md:py-20">
      <div className="conteneur flex flex-col gap-8">
        <h2 className="text-3xl font-extrabold md:text-[38px]">Nos réalisations</h2>
        {chantiers.length === 0 && (
          <Provisoire>
            Les photos de chantier apparaîtront ici. Cette section reste masquée sur le site publié
            tant qu'il n'y a pas de photo.
          </Provisoire>
        )}
        <div className="grid gap-x-6 gap-y-10 md:grid-cols-2">
          {chantiers.map(({ titre, avant, apres }) => (
            <Reveal key={titre}>
              <figure className="flex flex-col gap-3">
                <div className={avant ? 'grid grid-cols-2 gap-2' : ''}>
                  {avant && <Photo src={avant} titre={titre} moment="Avant" />}
                  <Photo src={apres} titre={titre} moment={avant && 'Après'} />
                </div>
                <figcaption className="font-semibold">{titre}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
