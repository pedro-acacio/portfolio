// Molduras de navegador e de celular para os screenshots dos projetos.

export function BrowserFrame({ src, alt, url, className = '' }) {
  const dominio = url ? url.replace(/^https?:\/\//, '') : 'acesso privado'
  return (
    <div className={`overflow-hidden rounded-md bg-[#e9e5de] shadow-[0_20px_40px_-25px_rgba(0,0,0,0.45)] ring-1 ring-black/10 ${className}`}>
      <div className="flex justify-center px-3 py-1.5">
        <span className="max-w-[70%] truncate text-[10px] text-[#6d655a]">{dominio}</span>
      </div>
      <img src={src} alt={alt} loading="lazy" className="block aspect-[16/10] w-full object-cover object-top" />
    </div>
  )
}

export function PhoneFrame({ src, alt, className = '' }) {
  return (
    <div className={`rounded-[1.6rem] bg-[#141210] p-1.5 shadow-[0_25px_50px_-20px_rgba(0,0,0,0.6)] ring-1 ring-white/10 ${className}`}>
      <img src={src} alt={alt} loading="lazy" className="block aspect-[390/844] w-full rounded-[1.25rem] object-cover object-top" />
    </div>
  )
}
