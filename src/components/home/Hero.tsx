import { ArrowRight, MapPinned, MessageCircle, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useContent, useProjects } from '../../content'
import { formatArea, formatBob } from '../../lib/format'
import { projectFigures } from '../../lib/lots'
import { useContact } from '../contact-context'
import { Mark } from '../Logo'
import { ProjectArt } from '../ProjectArt'
import { Ribbons } from '../Ribbons'

export function Hero() {
  const contact = useContact()
  const projects = useProjects()
  const { brand } = useContent()
  const featured = projects[0]
  const spotlight = featured?.lots.find((lot) => lot.status === 'disponible' && lot.block === 'D') ?? featured?.lots.find((lot) => lot.status === 'disponible')
  const figures = projects.map(projectFigures)
  const available = figures.reduce((sum, item) => sum + item.available, 0)
  const priceFrom = Math.min(...figures.map((item) => item.priceFrom ?? Infinity))

  return (
    <section className="relative isolate overflow-hidden bg-linear-to-b from-snow to-white">
      <Ribbons className="-right-10 -top-8 -z-10 h-64 w-64 opacity-95 sm:h-[440px] sm:w-[440px] lg:-right-6 lg:-top-6 lg:h-[540px] lg:w-[540px]" />
      <Ribbons className="-bottom-6 -left-6 -z-10 h-40 w-40 rotate-180 opacity-90 sm:h-72 sm:w-72" />
      <div className="absolute left-1/4 top-24 -z-10 h-96 w-96 rounded-full bg-sky/25 blur-3xl" />

      <div className="shell grid items-center gap-12 pb-16 pt-12 lg:min-h-[calc(100dvh-5rem)] lg:grid-cols-[1.02fr_1fr] lg:pb-24">
        <div className="rise">
          <p className="inline-flex items-center gap-2.5 rounded-full border border-line bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-blue shadow-soft">
            <Mark className="spin-slow h-5 w-5" />
            {brand.tagline}
          </p>

          <h1 className="mt-7 text-[2.75rem] font-extrabold leading-[1.02] text-navy sm:text-6xl xl:text-7xl">
            {brand.heroStart}{' '}
            <span className="bg-linear-to-r from-[#ee5a60] to-red-dark bg-clip-text text-transparent">{brand.heroHighlight}</span>,
            <br className="hidden sm:block" /> {brand.heroEnd}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            {brand.heroText}
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link to={featured ? `/proyectos/${featured.id}` : '/proyectos'} className="btn btn-red h-14 px-8 text-base">
              <MapPinned size={19} />
              Ver lotes disponibles
            </Link>
            <button type="button" onClick={() => contact()} className="btn btn-line h-14 px-8 text-base">
              <MessageCircle size={19} />
              Hablar con un asesor
            </button>
          </div>

          <dl className="mt-11 grid max-w-lg grid-cols-3 divide-x divide-line rounded-3xl border border-line bg-white/80 py-5 shadow-soft backdrop-blur">
            {[
              [String(projects.length), 'proyectos'],
              [String(available), 'lotes libres'],
              [Number.isFinite(priceFrom) ? formatBob(priceFrom) : '—', 'desde'],
            ].map(([value, label]) => (
              <div key={label} className="flex flex-col-reverse px-3 text-center sm:px-5">
                <dt className="mt-1 text-xs font-semibold text-muted">{label}</dt>
                <dd className="whitespace-nowrap font-display text-xl font-extrabold text-navy sm:text-2xl">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {featured && (
          <div className="rise relative mx-auto w-full max-w-xl lg:max-w-none" style={{ animationDelay: '150ms' }}>
            <Link
              to={`/proyectos/${featured.id}`}
              aria-label={`Ver ${featured.name}`}
              className="group block rounded-[2rem] border border-white bg-white/85 p-3 shadow-lift backdrop-blur transition duration-500 lg:[transform:perspective(1600px)_rotateY(-11deg)_rotateX(5deg)] lg:hover:[transform:perspective(1600px)_rotateY(-3deg)_rotateX(1deg)]"
            >
              <div className="overflow-hidden rounded-3xl bg-linear-to-br from-sky-soft to-snow">
                <ProjectArt project={featured} animated className="aspect-[4/3] w-full p-4 transition duration-500 group-hover:scale-[1.03]" />
              </div>
              <div className="flex items-center justify-between gap-4 px-3 pb-1 pt-4">
                <div>
                  <p className="font-display text-lg font-bold text-navy">{featured.name}</p>
                  <p className="text-xs font-medium text-muted">{featured.zone} · {featured.plan ? 'plano interactivo' : 'lista de lotes'}</p>
                </div>
                <span className="grid h-11 w-11 place-items-center rounded-full bg-navy text-white transition group-hover:bg-red">
                  <ArrowRight size={19} />
                </span>
              </div>
            </Link>

            {spotlight && (
              <div className="float absolute -left-2 top-6 flex items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3 shadow-lift sm:-left-8">
                <span className="h-3 w-3 rounded-full bg-[#2268c9] ring-4 ring-[#2268c9]/20" />
                <span>
                  <span className="block text-sm font-bold text-navy">Lote {spotlight.code} libre</span>
                  <span className="block text-xs text-muted">
                    {formatArea(spotlight.area)} · {formatBob(spotlight.priceBob)}
                  </span>
                </span>
              </div>
            )}
            <div className="float absolute -right-1 bottom-24 hidden items-center gap-2.5 rounded-2xl border border-line bg-white px-4 py-3 shadow-lift sm:flex lg:-right-4" style={{ animationDelay: '-3s' }}>
              <ShieldCheck size={22} className="text-red" />
              <span className="text-sm font-bold text-navy">
                Cuotas a tu medida
                <span className="block text-xs font-medium text-muted">hasta {Math.max(...projects.map((p) => p.months))} meses</span>
              </span>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
