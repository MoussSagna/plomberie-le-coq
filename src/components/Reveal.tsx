import * as m from 'motion/react-m'
import type { ReactNode } from 'react'

interface Props {
  children: ReactNode
  className?: string
  delai?: number
}

/** Fait glisser le bloc à sa place quand il entre à l'écran. Le texte reste toujours lisible. */
export function Reveal({ children, className, delai = 0 }: Props) {
  return (
    <m.div
      className={className}
      initial={{ y: 28 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, ease: 'easeOut', delay: delai }}
    >
      {children}
    </m.div>
  )
}
