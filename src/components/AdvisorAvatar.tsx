import type { Advisor } from '../data/advisors'

const TONES: Record<Advisor['tone'], string> = {
  red: 'from-[#ee5a60] to-red-dark',
  blue: 'from-[#4d97d6] to-blue',
  navy: 'from-blue to-navy-950',
}

export function AdvisorAvatar({ advisor, className = 'h-12 w-12 text-sm' }: { advisor: Advisor; className?: string }) {
  const initials = advisor.name
    .split(' ')
    .map((word) => word[0])
    .slice(0, 2)
    .join('')
  return (
    <span className={`grid shrink-0 place-items-center rounded-full bg-linear-to-br font-display font-bold text-white ${TONES[advisor.tone]} ${className}`} aria-hidden="true">
      {initials}
    </span>
  )
}
