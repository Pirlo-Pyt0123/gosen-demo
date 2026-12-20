import type { Advisor } from '../data/advisors'

const TONES: Record<Advisor['tone'], string> = {
  red: 'bg-red',
  blue: 'bg-blue',
  navy: 'bg-navy',
}

export function AdvisorAvatar({ advisor, className = 'h-12 w-12 text-sm' }: { advisor: Advisor; className?: string }) {
  const initials = advisor.name
    .split(' ')
    .map((word) => word[0])
    .slice(0, 2)
    .join('')
  return (
    <span className={`grid shrink-0 place-items-center rounded-lg font-display font-bold text-white ${TONES[advisor.tone]} ${className}`} aria-hidden="true">
      {initials}
    </span>
  )
}
