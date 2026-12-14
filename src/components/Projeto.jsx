import { useEffect } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Lock } from 'lucide-react'
import { PROJETOS } from '../data.js'
import { textoSobre } from '../lib.js'
import { BrowserFrame, PhoneFrame } from './Frames.jsx'

export default function Projeto({ slug }) {
  const i = PROJETOS.findIndex((p) => p.slug === slug)
  const p = PROJETOS[i]

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    document.title = p ? `${p.nome} | Pedro Acácio` : 'Projeto não encontrado'
  }, [p])

  if (!p) {
    return (
      <section className="mx-auto max-w-6xl px-4 py-32 text-center sm:px-6">
        <h1 className="text-3xl font-semibold">Projeto não encontrado</h1>
        <a href="#/" className="mt-6 inline-block text-accent underline">Voltar ao início</a>
      </section>
    )
  }

  const proximo = PROJETOS[(i + 1) % PROJETOS.length]
  const anterior = PROJETOS[(i - 1 + PROJETOS.length) % PROJETOS.length]
  const texto = textoSobre(p.fundo)

  return (
    <article>
      <header style={{ background: p.fundo, color: texto }}>
        <div className="mx-auto max-w-5xl px-4 pt-8 pb-16 sm:px-6 md:pb-20">
          <a href="#/" className="inline-flex items-center gap-1.5 text-sm opacity-75 hover:opacity-100">
            <ArrowLeft className="size-4" /> Todos os projetos
          </a>
          <h1 className="mt-10 text-[clamp(2.2rem,5vw,3.5rem)] leading-tight font-semibold tracking-tight">{p.nome}</h1>
          <p className="mt-1 opacity-75">{p.tipo}, {p.ano}</p>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed opacity-90">{p.resumo}</p>
          {p.url ? (
            <a
              href={p.url}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-1.5 rounded-md px-4 py-2 text-sm font-semibold"
              style={{ background: texto, color: p.fundo }}
            >
              Visitar o site <ArrowUpRight className="size-4" />
            </a>
          ) : (
            <p className="mt-6 inline-flex items-center gap-1.5 text-sm opacity-80">
              <Lock className="size-4" /> {p.status} · repositório privado
            </p>
          )}
          <div className="relative mt-12 md:mt-16">
            <BrowserFrame src={`/shots/${p.slug}.webp`} alt={`Página inicial de ${p.nome}`} url={p.url} />
            <PhoneFrame
              src={`/shots/${p.slug}-mobile.webp`}
              alt={`${p.nome} no celular`}
              className="absolute right-3 -bottom-10 w-[26%] max-w-[220px] md:right-10"
            />
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-4 pt-20 pb-16 sm:px-6 md:pt-24">
        <dl className="grid gap-6 border-b border-line pb-10 sm:grid-cols-3">
          <div>
            <dt className="text-sm text-muted">Cliente</dt>
            <dd className="mt-1">{p.cliente}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted">Onde</dt>
            <dd className="mt-1">{p.local}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted">Tecnologia</dt>
            <dd className="mt-1">{p.stack.join(', ')}</dd>
          </div>
        </dl>

        <div className="grid gap-12 border-b border-line py-12 md:grid-cols-[1fr_2fr] md:gap-16">
          <h2 className="text-3xl font-semibold tracking-tight">O desafio</h2>
          <p className="max-w-2xl text-lg leading-relaxed">{p.desafio}</p>
        </div>

        <div className="grid gap-12 border-b border-line py-12 md:grid-cols-[1fr_2fr] md:gap-16">
          <h2 className="text-3xl font-semibold tracking-tight">O que foi feito</h2>
          <ul className="grid max-w-2xl list-disc gap-2.5 pl-5 leading-relaxed text-muted marker:text-line">
            {p.entregas.map((e) => (
              <li key={e}>{e}</li>
            ))}
          </ul>
        </div>

        <div className="grid gap-12 py-12 md:grid-cols-[1fr_2fr] md:gap-16">
          <h2 className="text-3xl font-semibold tracking-tight">Identidade</h2>
          <div>
            <p className="text-muted">Fontes: {p.fontes.split(' · ').join(', ')}</p>
            <div className="mt-5 flex flex-wrap gap-4">
              {p.paleta.map((c) => (
                <div key={c}>
                  <div className="h-14 w-20 rounded ring-1 ring-black/10" style={{ background: c }} />
                  <p className="mt-1.5 font-mono text-xs text-muted">{c}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <nav className="mt-8 flex flex-wrap justify-between gap-4 border-t border-line pt-8" aria-label="Outros projetos">
          <a href={`#/projeto/${anterior.slug}`} className="group">
            <span className="flex items-center gap-1.5 text-sm text-muted"><ArrowLeft className="size-4" /> Anterior</span>
            <span className="mt-1 block text-lg font-semibold group-hover:underline group-hover:underline-offset-4">{anterior.nome}</span>
          </a>
          <a href={`#/projeto/${proximo.slug}`} className="group text-right">
            <span className="flex items-center justify-end gap-1.5 text-sm text-muted">Próximo <ArrowRight className="size-4" /></span>
            <span className="mt-1 block text-lg font-semibold group-hover:underline group-hover:underline-offset-4">{proximo.nome}</span>
          </a>
        </nav>
      </div>
    </article>
  )
}
