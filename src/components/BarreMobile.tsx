import { LIEN_TEL, LIEN_WHATSAPP } from '../config/entreprise'
import { IconeMessage, IconeTelephone } from './Icones'

/** Barre fixe sur téléphone : l'appel reste toujours à portée de pouce. */
export function BarreMobile() {
  return (
    <div className="sticky bottom-0 z-30 grid grid-cols-[3fr_2fr] gap-2 border-t border-white/15 bg-oled p-2 font-bold text-white md:hidden">
      <a
        href={LIEN_TEL}
        className="flex min-h-12 items-center justify-center gap-2 rounded-lg bg-rouge"
      >
        <IconeTelephone className="size-5" />
        Appeler
      </a>
      <a
        href={LIEN_WHATSAPP}
        className="flex min-h-12 items-center justify-center gap-2 rounded-lg bg-nuit-clair"
      >
        <IconeMessage className="size-5" />
        WhatsApp
      </a>
    </div>
  )
}
