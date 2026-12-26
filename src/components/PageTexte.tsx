import type { ReactNode } from 'react'

export function PageTexte({ titre, children }: { titre: string; children: ReactNode }) {
  return (
    <article className="mx-auto max-w-[760px] px-6 py-14 text-[17px] leading-relaxed text-texte [&_a]:text-bleu [&_a]:underline [&_h2]:mt-9 [&_h2]:mb-2 [&_h2]:text-xl [&_h2]:font-extrabold [&_h2]:text-encre [&_p]:mb-3">
      <h1 className="mb-6 text-3xl font-black text-encre md:text-4xl">{titre}</h1>
      {children}
    </article>
  )
}

/** Affiche l'information, ou un repère bien visible tant qu'elle manque. */
export function ACompleter({ valeur }: { valeur: string | null }) {
  return valeur ?? <mark className="rounded bg-amber-200 px-1.5 text-amber-950">à compléter</mark>
}
