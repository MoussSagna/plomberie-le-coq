import { Reveal } from './Reveal'

export function QuiSuisJe() {
  return (
    <section id="qui" className="bg-oled px-6 py-16 text-white md:py-20">
      <Reveal className="mx-auto flex max-w-[820px] flex-col gap-4 text-[17px] leading-[1.7] text-[#c4ccda]">
        <p className="surtitre text-ciel">Qui suis-je ? Votre plombier de confiance</p>
        <h2 className="text-3xl leading-tight font-extrabold text-white md:text-[34px]">
          Un savoir-faire au service de vos besoins
        </h2>
        <p>
          Avec 16 ans d'expérience dans le domaine de la plomberie, j'ai acquis un savoir-faire et
          une expérience solides dans les travaux de plomberie, les installations sanitaires et le
          chauffage.
        </p>
        <p>
          Après plusieurs années d'expérience en tant que salarié, j'ai décidé de créer ma propre
          entreprise en 2019 afin de mettre mes compétences directement au service des particuliers
          et des professionnels.
        </p>
        <p>
          Aujourd'hui, avec PLOMBERIE LE COQ, je vous accompagne dans vos travaux et vos dépannages
          avec sérieux, professionnalisme et disponibilité.
        </p>
        <p>
          Mon objectif est simple : vous proposer un travail soigné, des conseils adaptés à vos
          besoins et des tarifs transparents, toujours communiqués avant le début de l'intervention.
        </p>
        <p className="font-semibold text-white">
          Votre satisfaction et la qualité du travail réalisé sont mes priorités.
        </p>
      </Reveal>
    </section>
  )
}
