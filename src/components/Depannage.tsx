import { ENTREPRISE, LIEN_TEL } from '../config/entreprise'
import { DEPANNAGES } from '../data/prestations'
import { Reveal } from './Reveal'

export function Depannage() {
  return (
    <section id="depannage" className="bg-oled px-6 py-14 text-white">
      <Reveal className="conteneur grid items-center gap-x-14 gap-y-8 lg:grid-cols-[1fr_1.3fr]">
        <div className="flex flex-col gap-3.5">
          <p className="surtitre text-[#ff5a50]">Dépannage plomberie</p>
          <h2 className="text-3xl leading-tight font-extrabold md:text-[34px]">
            Une fuite, une panne, un problème de plomberie ?
          </h2>
          <p className="text-[17px] leading-relaxed text-[#b9c3d6]">
            Appelez tous les jours pour présenter votre problème et convenir d'un rendez-vous.
            Disponible 7 jours sur 7 sur rendez-vous, selon les disponibilités.
          </p>
          <a
            href={LIEN_TEL}
            className="mt-1.5 self-start rounded-lg bg-rouge px-6 py-3.5 font-bold hover:bg-rouge-fonce"
          >
            Appeler le {ENTREPRISE.telephone}
          </a>
        </div>
        <div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {DEPANNAGES.map((texte) => (
              <li key={texte} className="rounded-[10px] border border-[#1e2533] bg-[#10141c] p-4">
                {texte}
              </li>
            ))}
          </ul>
          <p className="px-1 pt-3 text-[13px] text-[#8e99ae]">
            * Selon la configuration et la complexité de l'installation.
          </p>
        </div>
      </Reveal>
    </section>
  )
}
