import { useState } from 'react'
import { PERFIL, PROJETOS, SOBRE, TIPOS } from '../data.js'
import { textoSobre } from '../lib.js'
import { BrowserFrame, PhoneFrame } from './Frames.jsx'
import Reveal from './Reveal.jsx'

const ETAPAS = [
  ['Escuta', 'Conversa sobre o negócio, o público e o que o site precisa resolver: agendar, vender, receber pedidos.'],
  ['Identidade', 'Cores, fontes e elementos visuais tirados da própria marca.'],
  ['Construção', 'Site rápido, responsivo e com os botões certos: WhatsApp, agenda, catálogo.'],
  ['No ar', 'Publicação com link próprio, ajustes finais e apoio depois da entrega.'],
]

function Hero() {
  return (
    <section className="mx-auto max-w-5xl px-4 pt-20 pb-20 sm:px-6 md:pt-28 md:pb-24">
      <h1 className="max-w-3xl text-[clamp(2rem,4.6vw,3.25rem)] leading-[1.1] font-semibold tracking-tight">
        Pedro Acácio, desenvolvedor full-stack em Fortaleza.
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{PERFIL.bio}</p>
      <p className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
        <a href="#projetos" className="sublinhado font-medium">Ver projetos</a>
        <a href={PERFIL.curriculo} download className="sublinhado font-medium">Baixar currículo (PDF)</a>
        <a href="#contato" className="sublinhado font-medium">Contato</a>
      </p>
    </section>
  )
}

function Card({ p }) {
  const texto = textoSobre(p.fundo)
  return (
    <Reveal className="min-w-0">
      <a href={`#/projeto/${p.slug}`} className="group block">
        <div className="relative overflow-hidden rounded-md px-6 pt-8 sm:px-10 sm:pt-10" style={{ background: p.fundo, color: texto }}>
          <div className="relative">
            <BrowserFrame
              src={`/shots/${p.slug}.webp`}
              alt={`Página inicial de ${p.nome}`}
              url={p.url}
              className="translate-y-3 transition duration-300 group-hover:translate-y-1"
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
          <p className="mt-0.5 text-sm text-muted">{p.tipo}, {p.ano}</p>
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
          <h2 className="text-2xl font-semibold">Projetos</h2>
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
          <h2 className="text-2xl font-semibold">Sobre</h2>
        </div>
        <div className="grid gap-12">
          <div>
            <p className="max-w-2xl text-lg leading-relaxed">{SOBRE.texto}</p>
            <a href={PERFIL.curriculo} download className="sublinhado mt-4 inline-block font-medium">
              Baixar currículo (PDF)
            </a>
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
            <p className="mt-3 leading-relaxed text-muted">{SOBRE.competencias.join(', ')}.</p>
            <p className="mt-2 leading-relaxed text-muted">{SOBRE.idiomas}.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function Processo() {
  return (
    <section id="processo" className="scroll-mt-20 border-t border-line">
      <div className="mx-auto grid max-w-5xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-[1fr_2fr] md:py-20">
        <h2 className="text-2xl font-semibold">Como eu trabalho</h2>
        <ol className="grid gap-6 sm:grid-cols-2">
          {ETAPAS.map(([t, d], i) => (
            <li key={t}>
              <h3 className="font-semibold">
                <span className="text-muted">{i + 1}.</span> {t}
              </h3>
              <p className="mt-1.5 leading-relaxed text-muted">{d}</p>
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
