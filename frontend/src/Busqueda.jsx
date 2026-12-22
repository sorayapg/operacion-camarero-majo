import { useState } from 'react'
import { buscarPerfil } from './demo'

function Taza() {
  return (
    <svg aria-hidden="true" viewBox="0 0 220 132" className="mx-auto mb-4 w-36 sm:w-52">
      <ellipse cx="110" cy="114" rx="90" ry="10" fill="#eadfc8" />
      <g fill="none" stroke="#075744" strokeWidth="5" strokeLinecap="round">
        <path d="M157 54 C206 32 191 92 149 88" />
        <path d="M49 44 Q52 108 105 109 Q158 108 161 44Z" fill="#047857" />
        <ellipse cx="105" cy="44" rx="56" ry="12" fill="#ffefcf" />
        <path d="M29 108 Q109 125 181 108Z" fill="#fff" />
        <path d="M96 23 Q86 17 95 8 M114 24 Q105 16 115 4" strokeWidth="3" />
      </g>
      <path fill="#ffcf89" d="M105 92 C66 68 100 59 105 73 C110 59 144 68 105 92 M29 24l4 10 10 4-10 4-4 10-4-10-10-4 10-4z M185 8l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" />
    </svg>
  )
}

export default function Busqueda({ abrir }) {
  const [error, setError] = useState('')

  function buscar(event) {
    event.preventDefault()
    const campo = event.currentTarget.elements.codigo
    const resultado = buscarPerfil(campo.value)
    if (resultado.error) {
      setError(resultado.error)
      campo.focus()
      return
    }
    abrir(resultado.perfil)
  }

  return (
    <div className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
      <div className="text-center">
        <Taza />
        <h1 tabIndex={-1}>¿Quién te ha atendido hoy?</h1>
        <p className="mx-auto mt-4 max-w-xs">Has llegado desde el QR del local. Valora la atención sin registrarte.</p>
      </div>
      <form className="panel" onSubmit={buscar} noValidate>
        <label className="font-bold" htmlFor="codigo">Código profesional</label>
        <input id="codigo" name="codigo" required autoComplete="off" placeholder="Ej. DEMO"
          aria-invalid={!!error} aria-describedby="ayuda error-busqueda"
          onChange={() => setError('')} />
        <p id="ayuda" className="text-sm">Prueba con <strong>DEMO</strong> o con <strong>NUEVO</strong> para ver un perfil sin valoraciones.</p>
        <p id="error-busqueda" role="alert">{error}</p>
        <button className="principal mt-6">Buscar perfil <span aria-hidden="true">→</span></button>
      </form>
    </div>
  )
}
