import { useState } from 'react'
import { ArrowRight, Download } from 'lucide-react'
import { PERFIL, PROJETOS, SOBRE, TIPOS } from '../data.js'
import { textoSobre } from '../lib.js'
import { BrowserFrame, PhoneFrame } from './Frames.jsx'
import Reveal from './Reveal.jsx'

const ETAPAS = [
  ['Escuta', 'Conversa sobre o negócio, o público e o que o site precisa resolver: agendar, vender, receber pedidos.'],
  ['Identidade', 'Cores, fontes e elementos visuais tirados da própria marca.'],
  ['Construção', 'Site ou app rápido e responsivo, com automações onde elas poupam trabalho: pedido pronto no WhatsApp, relatórios em PDF, lembretes.'],
  ['No ar', 'Publicação com link próprio, ajustes finais e apoio depois da entrega.'],
]

function Hero() {
  const a = PROJETOS.find((p) => p.slug === 'euquemevejo')
  const b = a
  return (
    <section className="mx-auto grid max-w-5xl items-center gap-12 px-4 pt-16 pb-20 sm:px-6 md:grid-cols-[1.15fr_1fr] md:pt-24 md:pb-24">
      <div>
        <p className="text-sm font-medium text-accent">Disponível para estágio em automação e projetos freelance</p>
        <h1 className="mt-4 text-[clamp(2rem,4.2vw,2.9rem)] leading-[1.1] font-semibold tracking-tight">
          Transformo tarefas repetitivas em processos simples e confiáveis.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{PERFIL.bio}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#projetos"
            className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 font-medium text-on-accent transition hover:brightness-110"
          >
            Ver projetos <ArrowRight className="size-4" />
          </a>
          <a
            href={PERFIL.curriculo}
            download
            className="inline-flex items-center gap-2 rounded-md border border-line px-5 py-2.5 font-medium transition hover:border-muted"
          >
            Currículo (PDF) <Download className="size-4" />
          </a>
        </div>
      </div>

      <a href={`#/projeto/${a.slug}`} className="group relative block" aria-label={`Ver o projeto ${a.nome}`}>
        <div className="rounded-lg p-5 pb-0 sm:p-7 sm:pb-0" style={{ background: a.fundo }}>
          <BrowserFrame
            src={`/shots/${a.slug}.webp`}
            alt={`Página inicial de ${a.nome}`}
            url={a.url}
            className="translate-y-2 transition duration-300 group-hover:translate-y-0"
          />
        </div>
        <PhoneFrame
          src={`/shots/${b.slug}-mobile.webp`}
          alt={`${b.nome} no celular`}
          className="absolute -bottom-6 -left-4 w-[30%] sm:-left-6"
        />
      </a>
    </section>
  )
}

function Card({ p }) {
  const texto = textoSobre(p.fundo)
  return (
    <Reveal className="min-w-0">
      <a href={`#/projeto/${p.slug}`} className="group block">
        <div
          className="relative overflow-hidden rounded-lg px-6 pt-8 ring-1 ring-black/5 transition duration-300 group-hover:shadow-[0_18px_40px_-24px_rgba(0,0,0,0.6)] sm:px-10 sm:pt-10"
          style={{ background: p.fundo, color: texto }}
        >
          <div className="relative">
            <BrowserFrame
              src={`/shots/${p.slug}.webp`}
              alt={`Página inicial de ${p.nome}`}
              url={p.url}
              className="translate-y-3 transition duration-300 group-hover:translate-y-0"
            />
            <PhoneFrame
              src={`/shots/${p.slug}-mobile.webp`}
              alt={`${p.nome} no celular`}
              className="absolute -right-2 -bottom-2 w-[24%] sm:right-[-4%]"
            />
          </div>
        </div>
        <div className="mt-4">
          <h3 className="text-xl font-semibold group-hover:underline group-hover:underline-offset-4">{p.nome}</h3>
          <p className="mt-0.5 text-sm text-muted">
            {p.tipo} · <span className="text-accent">{p.stack.slice(0, 3).join(', ')}</span>
          </p>
          <p className="mt-2 max-w-md leading-relaxed text-muted">{p.resumo}</p>
        </div>
      </a>
    </Reveal>
  )
}

function Projetos() {
  const [filtro, setFiltro] = useState('Todos')
  const lista = filtro === 'Todos' ? PROJETOS : PROJETOS.filter((p) => p.tipo === filtro)
  return (
    <section id="projetos" className="scroll-mt-20 border-t border-line">
      <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 md:py-20">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2 className="text-3xl font-semibold tracking-tight">Projetos</h2>
          <div className="flex flex-wrap gap-5 text-sm" role="tablist" aria-label="Filtrar por tipo">
            {TIPOS.map((t) => {
              const ativo = filtro === t
              return (
                <button
                  key={t}
                  role="tab"
                  aria-selected={ativo}
                  onClick={() => setFiltro(t)}
                  className={`border-b pb-0.5 transition ${
                    ativo ? 'border-ink text-ink' : 'border-transparent text-muted hover:text-ink'
                  }`}
                >
                  {t}
                </button>
              )
            })}
          </div>
        </div>
        <div className="mt-10 grid gap-x-10 gap-y-14 md:grid-cols-2">
          {lista.map((p) => (
            <Card key={p.slug} p={p} />
          ))}
        </div>
      </div>
    </section>
  )
}

function Sobre() {
  return (
    <section id="sobre" className="scroll-mt-20 border-t border-line">
      <div className="mx-auto grid max-w-5xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-[1fr_2fr] md:py-20">
        <div>
          <h2 className="text-3xl font-semibold tracking-tight">Sobre</h2>
        </div>
        <div className="grid gap-12">
          <div>
            <p className="max-w-2xl text-lg leading-relaxed">{SOBRE.texto}</p>
            <a href={PERFIL.curriculo} download className="sublinhado mt-4 inline-block font-medium">
              Baixar currículo (PDF)
            </a>
          </div>

          <div>
            <h3 className="font-semibold">IA aplicada</h3>
            <ul className="mt-3 grid list-disc gap-1.5 pl-5 leading-relaxed text-muted marker:text-line">
              {SOBRE.ia.map((t) => <li key={t}>{t}</li>)}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold">Experiência</h3>
            {SOBRE.experiencia.map((x) => (
              <div key={x.titulo} className="mt-3">
                <p>
                  {x.titulo} <span className="text-muted">· {x.periodo}</span>
                </p>
                <ul className="mt-2 grid list-disc gap-1.5 pl-5 leading-relaxed text-muted marker:text-line">
                  {x.itens.map((t) => <li key={t}>{t}</li>)}
                </ul>
              </div>
            ))}
          </div>

          <div>
            <h3 className="font-semibold">Formação</h3>
            <ul className="mt-3 grid gap-3">
              {SOBRE.formacao.map((f) => (
                <li key={f.titulo}>
                  {f.titulo}
                  <span className="block text-sm text-muted">{f.lugar} · {f.periodo}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold">Competências</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {SOBRE.competencias.map((c) => (
                <li key={c} className="rounded bg-surface px-2.5 py-1 text-sm text-muted ring-1 ring-line">{c}</li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-muted">{SOBRE.idiomas}.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function Processo() {
  return (
    <section id="processo" className="scroll-mt-20 border-t border-line bg-surface">
      <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 md:py-20">
        <h2 className="text-3xl font-semibold tracking-tight">Como eu trabalho</h2>
        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ETAPAS.map(([t, d], i) => (
            <li key={t} className="rounded-lg border border-line bg-bg p-5">
              <span className="text-3xl font-semibold text-accent">{i + 1}</span>
              <h3 className="mt-3 font-semibold">{t}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Projetos />
      <Sobre />
      <Processo />
    </>
  )
}
