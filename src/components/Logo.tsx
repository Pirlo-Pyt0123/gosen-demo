import { useId } from 'react'
import { useContent } from '../content'

const PETAL = 'M-35-245C60-285 262-258 345-132c38 58 36 108 30 137C300-10 150-80 60-150 10-190-30-220-35-245Z'
const FOLD = 'M-35-245C60-285 262-258 345-132c-70-44-140-72-215-82C60-224 5-232-35-245Z'


/** El molinete del logo: cuatro pétalos alrededor de un punto. */
export function Mark({ className = '' }: { className?: string }) {
  const id = useId()
  const blue = `url(#${id}blue)`
  const red = `url(#${id}red)`

  return (
    <svg viewBox="-390 -390 780 780" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}blue`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2a6fa8" />
          <stop offset="1" stopColor="#93c0e2" />
        </linearGradient>
        <linearGradient id={`${id}red`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ee5a60" />
          <stop offset="1" stopColor="#bd1d25" />
        </linearGradient>
      </defs>
      {[blue, blue, red, red].map((fill, index) => (
        <g key={index} transform={`rotate(${index * 90})`}>
          <path d={PETAL} fill={fill} />
          <path d={FOLD} fill="#000" opacity="0.1" />
        </g>
      ))}
      <circle r="88" fill={red} />
    </svg>
  )
}

export function Logo({ light = false, className = '' }: { light?: boolean; className?: string }) {
  const { brand } = useContent()

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <Mark className="h-11 w-11 shrink-0" />
      <span className="flex flex-col font-display leading-none">
        <span className={`text-[11px] font-extrabold uppercase tracking-[0.2em] ${light ? 'text-sky' : 'text-blue'}`}>{brand.prefix}</span>
        <span className={`text-[26px] font-extrabold uppercase leading-[0.95] ${light ? 'text-white' : 'text-red'}`}>{brand.name}</span>
        <span className={`mt-0.5 text-[8px] font-bold uppercase tracking-[0.24em] ${light ? 'text-white/70' : 'text-[#5791bf]'}`}>
          {brand.tagline}
        </span>
      </span>
    </span>
  )
}
