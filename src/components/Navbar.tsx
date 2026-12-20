import { Lock, Menu, MessageCircle, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useContact } from './contact-context'
import { Logo } from './Logo'

const LINKS = [
  { label: 'Inicio', to: '/' },
  { label: 'Proyectos', to: '/proyectos' },
  { label: 'Cómo comprar', to: '/?seccion=como-comprar' },
  { label: 'Asesores', to: '/?seccion=asesores' },
  { label: 'Preguntas', to: '/?seccion=preguntas' },
]

export function Navbar() {
  const [menu, setMenu] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname, search } = useLocation()
  const contact = useContact()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const isActive = (to: string) => {
    if (to.includes('?')) return pathname === '/' && search === to.slice(1)
    if (to === '/') return pathname === '/' && !search
    return pathname.startsWith(to)
  }

  return (
    <header className={`sticky top-0 z-50 border-b backdrop-blur-xl transition ${scrolled || menu ? 'border-line bg-white/90 shadow-soft' : 'border-transparent bg-white/70'}`}>
      <div className="shell flex h-16 items-center sm:h-20 justify-between gap-4">
        <Link to="/" aria-label="Ir al inicio" onClick={() => setMenu(false)}>
          <Logo />
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-1 lg:flex">
          {LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              aria-current={isActive(link.to) ? 'page' : undefined}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${isActive(link.to) ? 'bg-sky-soft text-blue' : 'text-ink/75 hover:bg-snow hover:text-navy'}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link to="/admin" aria-label="Panel de administración" title="Panel de administración" className="hidden h-11 w-11 place-items-center rounded-full border border-line text-navy transition hover:border-blue/40 hover:text-blue lg:grid">
            <Lock size={17} />
          </Link>
          <button type="button" onClick={() => contact()} className="btn btn-red hidden h-11 sm:inline-flex">
            <MessageCircle size={17} />
            Hablar con un asesor
          </button>
          <button type="button" aria-label={menu ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={menu} onClick={() => setMenu((open) => !open)} className="grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-line text-navy lg:hidden">
            {menu ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {menu && (
        <nav aria-label="Principal" className="shell rise space-y-1 pb-5 lg:hidden">
          {LINKS.map((link) => (
            <Link key={link.to} to={link.to} onClick={() => setMenu(false)} className={`block rounded-2xl px-4 py-3 text-base font-semibold ${isActive(link.to) ? 'bg-sky-soft text-blue' : 'text-ink'}`}>
              {link.label}
            </Link>
          ))}
          <Link to="/admin" className="flex items-center gap-2.5 rounded-2xl px-4 py-3 text-base font-semibold text-ink">
            <Lock size={17} className="text-red" />
            Panel de administración
          </Link>
          <button type="button" onClick={() => { setMenu(false); contact() }} className="btn btn-red w-full sm:hidden">
            <MessageCircle size={17} />
            Hablar con un asesor
          </button>
        </nav>
      )}
    </header>
  )
}
