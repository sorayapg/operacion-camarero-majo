import { useEffect, useRef, useState } from 'react'
import Busqueda from './Busqueda'
import Perfil from './Perfil'

export default function App() {
  const [perfil, setPerfil] = useState(null)
  const [enviada, setEnviada] = useState(false)
  const contenido = useRef(null)

  useEffect(() => {
    contenido.current.querySelector('h1').focus()
  }, [perfil, enviada])

  function volver() {
    setPerfil(null)
    setEnviada(false)
  }

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-8">
      <header className="flex flex-wrap items-center justify-between gap-3 py-6">
        <div className="flex items-center gap-3 font-bold leading-tight">
          <img width="44" height="44" src="/favicon.svg" alt="" />
          <span>Operación<br />Camarero Majo™</span>
        </div>
        <span className="rounded-full bg-amber-100 px-3 py-2 text-sm font-semibold text-amber-900">
          Modo demostración
        </span>
      </header>
      <main ref={contenido} className="py-6 sm:py-14">
        {enviada ? (
          <section className="panel mx-auto max-w-lg text-center">
            <h1 tabIndex={-1}>¡Gracias por valorar!</h1>
            <p className="my-6">Envío simulado. Tu valoración queda <strong>pendiente de moderación</strong>. En esta demo no se guarda ni se publica.</p>
            <button className="principal" onClick={volver}>Volver al inicio</button>
          </section>
        ) : perfil ? (
          <Perfil perfil={perfil} volver={volver} confirmar={() => setEnviada(true)} />
        ) : (
          <Busqueda abrir={setPerfil} />
        )}
      </main>
    </div>
  )
}
