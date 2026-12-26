export function Provisoire({ children }: { children: string }) {
  return (
    <p className="rounded-xl border-2 border-dashed border-amber-500 bg-amber-50 p-5 text-base text-amber-950">
      <strong>À compléter.</strong> {children}
    </p>
  )
}
