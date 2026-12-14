import { useEffect, useState } from 'react'
import { ArrowUpRight, Moon, Sun } from 'lucide-react'
import { PERFIL } from './data.js'
import { useHashRoute } from './lib.js'
import Home from './components/Home.jsx'
import Projeto from './components/Projeto.jsx'

function lerTema() {
  try {
    return localStorage.getItem('tema')
  } catch {
    return null
  }
}

function useTema() {
  const [tema, setTema] = useState(lerTema)
  useEffect(() => {
    if (tema) document.documentElement.dataset.theme = tema
    try {
      if (tema) localStorage.setItem('tema', tema)
    } catch {
      /* navegação privada: segue só nesta visita */
    }
  }, [tema])
  const escuroAgora = () =>
    tema ? tema === 'dark' : true
  return [escuroAgora, () => setTema(escuroAgora() ? 'light' : 'dark')]
}

function Nav() {
  const [escuro, alternar] = useTema()
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-bg/90 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:px-6">
        <a href="#/" className="font-semibold">{PERFIL.nome}</a>
        <nav className="flex items-center gap-5 text-sm">
          <a href="#projetos" className="hidden text-muted hover:text-ink sm:block">Projetos</a>
          <a href="#sobre" className="hidden text-muted hover:text-ink sm:block">Sobre</a>
          <a href="#processo" className="hidden text-muted hover:text-ink sm:block">Processo</a>
          <a href="#contato" className="text-muted hover:text-ink">Contato</a>
          <button
            onClick={alternar}
            aria-label="Alternar tema claro/escuro"
            className="text-muted transition hover:text-ink"
          >
            {escuro() ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </button>
        </nav>
      </div>
    </header>
  )
}

// mailto: não faz nada em quem não tem app de e-mail configurado (comum no
// Windows com Gmail no navegador), então o botão ao lado copia o endereço.
function BotaoEmail() {
  const [copiado, setCopiado] = useState(false)
  async function copiar() {
    try {
      await navigator.clipboard.writeText(PERFIL.email)
      setCopiado(true)
      setTimeout(() => setCopiado(false), 2500)
    } catch {
      window.location.href = `mailto:${PERFIL.email}`
    }
  }
  return (
    <button type="button" onClick={copiar} className="text-sm text-muted underline underline-offset-4 hover:text-ink">
      {copiado ? 'copiado' : 'copiar'}
    </button>
  )
}

function Contato() {
  const links = [
    PERFIL.linkedin && ['LinkedIn', PERFIL.linkedin],
    PERFIL.instagram && ['Instagram', PERFIL.instagram],
    ['GitHub', PERFIL.github],
  ].filter(Boolean)
  return (
    <section id="contato" className="scroll-mt-20 border-t border-line">
      <div className="mx-auto grid max-w-5xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-[1fr_2fr] md:py-20">
        <h2 className="text-3xl font-semibold tracking-tight">Contato</h2>
        <div>
          <p className="max-w-2xl text-2xl leading-snug font-medium">
            Estou aberto a vagas de desenvolvedor full-stack e a projetos freelance.
          </p>
          {PERFIL.whatsapp && (
            <a
              href={PERFIL.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 font-medium text-on-accent transition hover:brightness-110"
            >
              Falar no WhatsApp <ArrowUpRight className="size-4" />
            </a>
          )}
          {PERFIL.email && (
            <p className="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <a href={`mailto:${PERFIL.email}`} className="sublinhado font-medium">{PERFIL.email}</a>
              <BotaoEmail />
            </p>
          )}
          <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
            {links.map(([rotulo, href]) => (
              <a key={rotulo} href={href} target="_blank" rel="noreferrer" className="sublinhado font-medium">
                {rotulo}
              </a>
            ))}
          </p>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  const rota = useHashRoute()
  const slug = rota.match(/^\/projeto\/([\w-]+)/)?.[1]

  // Âncoras como #projetos ou #contato: rola até a seção (inclusive vindo
  // de uma página de projeto, que primeiro volta para a home).
  useEffect(() => {
    if (slug || rota.startsWith('/')) return
    requestAnimationFrame(() => document.getElementById(rota)?.scrollIntoView())
  }, [rota, slug])

  useEffect(() => {
    if (!slug) document.title = `${PERFIL.nome} | ${PERFIL.titulo}`
  }, [slug])

  return (
    <>
      <Nav />
      <main>{slug ? <Projeto key={slug} slug={slug} /> : <Home />}</main>
      <Contato />
      <footer>
        <div className="mx-auto flex max-w-5xl flex-wrap justify-between gap-2 border-t border-line px-4 py-6 text-sm text-muted sm:px-6">
          <span>© {new Date().getFullYear()} {PERFIL.nome}</span>
          <span>{PERFIL.cidade}</span>
        </div>
      </footer>
    </>
  )
}
