import { useState } from 'react'
import { simularEnvio } from './demo'

export default function FormularioValoracion({ codigo, confirmar }) {
  const [estrellas, setEstrellas] = useState(0)
  const [error, setError] = useState('')

  function enviar(event) {
    event.preventDefault()
    const campos = event.currentTarget.elements
    const resultado = simularEnvio(codigo, estrellas, campos.comentario.value)
    if (resultado.estado === 'pendiente') {
      confirmar()
      return
    }
    setError(resultado.error)
    if (!estrellas) campos.estrellas[0].focus()
    else campos.comentario.focus()
  }

  return (
    <form className="panel" onSubmit={enviar} onChange={() => setError('')} noValidate>
      <h2>Tu valoración</h2>
      <fieldset className="my-5" aria-describedby="error-envio">
        <legend className="font-semibold">Puntuación obligatoria</legend>
        <div className="flex flex-wrap">
          {[1, 2, 3, 4, 5].map(valor => (
            <label key={valor} className="cursor-pointer">
              <input className="peer sr-only" type="radio" name="estrellas" value={valor}
                required checked={valor === estrellas} onChange={() => setEstrellas(valor)}
                aria-label={valor === 1 ? '1 estrella' : valor + ' estrellas'} />
              <span aria-hidden="true" className="block size-11 rounded-lg text-center text-4xl text-amber-800 hover:bg-amber-100 peer-focus-visible:outline-3 peer-focus-visible:outline-emerald-800">
                {valor <= estrellas ? '★' : '☆'}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <label htmlFor="comentario" className="font-semibold">Comentario obligatorio</label>
      <textarea id="comentario" name="comentario" required rows="4"
        aria-describedby="privacidad error-envio" placeholder="¿Cómo ha sido la atención?" />
      <p className="text-sm" id="privacidad">Usa datos ficticios. Evita nombres y datos personales.</p>
      <p role="alert" id="error-envio">{error}</p>
      <button className="principal mt-6">Simular envío</button>
    </form>
  )
}
