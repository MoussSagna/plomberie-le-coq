import { IconeBouclier } from './Icones'
import { Reveal } from './Reveal'

export function Tarifs() {
  return (
    <section id="tarifs" className="px-6 py-16">
      <Reveal className="mx-auto flex max-w-[1000px] flex-col gap-6 rounded-2xl border-2 border-[#e3e8f1] p-7 md:flex-row md:items-center md:gap-10 md:p-10">
        <IconeBouclier className="size-14 shrink-0 text-bleu-vif" />
        <div className="flex flex-col gap-2.5">
          <h2 className="text-[26px] font-extrabold">Des tarifs transparents</h2>
          <p className="text-[17px] leading-relaxed text-texte">
            Chez PLOMBERIE LE COQ, la transparence est essentielle. Le prix de votre intervention
            vous est communiqué avant le début des travaux. Aucun travail supplémentaire ne sera
            réalisé sans vous avoir préalablement informé et demandé votre accord.
          </p>
        </div>
      </Reveal>
    </section>
  )
}
