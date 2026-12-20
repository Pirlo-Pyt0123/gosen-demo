/** Las cintas curvas azul y roja que enmarcan la imagen de la marca. */
export function Ribbons({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 600" className={`pointer-events-none absolute ${className}`} aria-hidden="true" fill="none">
      <defs>
        <linearGradient id="ribbon-blue" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1668c4" />
          <stop offset="1" stopColor="#082653" />
        </linearGradient>
        <linearGradient id="ribbon-red" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ee4b52" />
          <stop offset="1" stopColor="#a5141d" />
        </linearGradient>
      </defs>
      <path d="M40 0C260 20 560 190 600 520V400C540 150 330 20 190 0Z" fill="url(#ribbon-blue)" />
      <path d="M190 0C340 30 540 160 600 400V300C540 130 420 30 300 0Z" fill="#dfe5ee" />
      <path d="M300 0C430 40 550 140 600 300V0Z" fill="url(#ribbon-red)" />
      <path d="M40 0C260 20 560 190 600 520" stroke="#fff" strokeOpacity="0.7" strokeWidth="2" />
      <path d="M300 0C430 40 550 140 600 300" stroke="#fff" strokeOpacity="0.8" strokeWidth="2.5" />
    </svg>
  )
}
