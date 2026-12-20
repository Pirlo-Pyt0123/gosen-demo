import { ExternalLink, HelpCircle, LogOut, Map, RotateCcw, Settings, ShieldCheck, Users } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { Logo, Mark } from '../components/Logo'
import { Ribbons } from '../components/Ribbons'
import { resetContent } from '../content'

const LINKS = [
  { to: '/admin', label: 'Proyectos', icon: Map },
  { to: '/admin/asesores', label: 'Asesores', icon: Users },
  { to: '/admin/preguntas', label: 'Preguntas', icon: HelpCircle },
  { to: '/admin/sitio', label: 'Sitio', icon: Settings },
]

const SESSION = 'gosen-demo-admin'

/** Entrada simulada: no hay cuentas ni contraseñas, solo un botón. */
function Login({ onEnter }: { onEnter: () => void }) {
  return (
    <main className="relative isolate grid min-h-dvh place-items-center overflow-hidden bg-linear-to-br from-navy to-navy-950 p-5">
      <Ribbons className="-right-6 -top-6 -z-10 h-72 w-72 sm:h-[480px] sm:w-[480px]" />
      <Ribbons className="-bottom-6 -left-6 -z-10 h-64 w-64 rotate-180 sm:h-[420px] sm:w-[420px]" />
      <div className="rise w-full max-w-sm rounded-[2rem] bg-white p-8 text-center shadow-lift">
        <Mark className="spin-slow mx-auto h-20 w-20" />
        <h1 className="mt-5 text-2xl font-extrabold text-navy">Panel de administración</h1>
        <p className="mt-2 text-sm text-muted">Desde aquí se cambia lo que ve el visitante. En esta demo los cambios quedan solo en este navegador.</p>
        <button type="button" onClick={onEnter} className="btn btn-red mt-7 h-13 w-full text-base">
          <ShieldCheck size={19} />
          Entrar como administrador
        </button>
        <Link to="/" className="mt-4 inline-block text-sm font-bold text-blue hover:text-red">
          Volver al sitio
        </Link>
      </div>
    </main>
  )
}

export default function AdminLayout() {
  const [inside, setInside] = useState(() => sessionStorage.getItem(SESSION) === '1')
  const [confirming, setConfirming] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => window.scrollTo({ top: 0 }), [pathname])

  if (!inside) {
    return (
      <Login
        onEnter={() => {
          sessionStorage.setItem(SESSION, '1')
          setInside(true)
        }}
      />
    )
  }

  const reset = () => {
    if (!confirming) return setConfirming(true)
    resetContent()
    setConfirming(false)
  }

  const exit = () => {
    sessionStorage.removeItem(SESSION)
    setInside(false)
  }

  const tool = 'flex w-full cursor-pointer items-center gap-3 rounded-2xl px-4 py-2.5 text-sm font-semibold text-white/65 transition hover:bg-white/10 hover:text-white'

  return (
    <div className="min-h-dvh bg-snow lg:pl-64">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col bg-navy-950 p-4 lg:flex">
        <Logo light className="px-2 py-2" />
        <nav aria-label="Panel" className="mt-8 space-y-1">
          {LINKS.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} end={to !== '/admin' || !pathname.startsWith('/admin/proyectos')} className={({ isActive }) => `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold transition ${isActive ? 'bg-red text-white shadow-soft' : 'text-white/70 hover:bg-white/10 hover:text-white'}`}>
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="mt-auto space-y-1 border-t border-white/10 pt-3">
          <Link to="/" className={tool}>
            <ExternalLink size={16} />
            Ver sitio público
          </Link>
          <button type="button" onClick={reset} onBlur={() => setConfirming(false)} className={tool}>
            <RotateCcw size={16} />
            {confirming ? '¿Seguro? Toca otra vez' : 'Reiniciar demo'}
          </button>
          <button type="button" onClick={exit} className={tool}>
            <LogOut size={16} />
            Salir
          </button>
        </div>
      </aside>

      <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-line bg-white/90 px-4 backdrop-blur-xl lg:hidden">
        <Logo />
        <div className="flex gap-1.5">
          <Link to="/" aria-label="Ver sitio público" className="grid h-10 w-10 place-items-center rounded-full border border-line text-navy">
            <ExternalLink size={17} />
          </Link>
          <button type="button" aria-label={confirming ? 'Confirmar reinicio de la demo' : 'Reiniciar demo'} onClick={reset} onBlur={() => setConfirming(false)} className={`grid h-10 w-10 cursor-pointer place-items-center rounded-full border ${confirming ? 'border-red bg-red text-white' : 'border-line text-navy'}`}>
            <RotateCcw size={17} />
          </button>
          <button type="button" aria-label="Salir" onClick={exit} className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-line text-navy">
            <LogOut size={17} />
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 p-4 pb-28 sm:p-8 lg:pb-10">
        <Outlet />
      </main>

      <nav aria-label="Panel" className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t border-line bg-white pb-[env(safe-area-inset-bottom)] shadow-lift lg:hidden">
        {LINKS.map(({ to, label, icon: Icon }) => (
          <NavLink key={to} to={to} end={to !== '/admin' || !pathname.startsWith('/admin/proyectos')} className={({ isActive }) => `flex flex-col items-center gap-1 py-2.5 text-[11px] font-bold ${isActive ? 'text-red' : 'text-muted'}`}>
            <Icon size={20} />
            {label}
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
