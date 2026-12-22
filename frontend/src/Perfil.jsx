import FormularioValoracion from './FormularioValoracion'

export default function Perfil({ perfil, volver, confirmar }) {
  return (
    <>
      <button className="mb-5 min-h-11 font-semibold underline underline-offset-4" onClick={volver}>
        ← Buscar otro código
      </button>
      <div className="grid items-start gap-8 md:grid-cols-2">
        <section>
          <h1 tabIndex={-1}>Perfil {perfil.codigo}</h1>
          <h2 className="mt-6">Valoraciones publicadas</h2>
          {perfil.publicadas.length === 0 && <p className="mt-4">Aún no hay valoraciones publicadas.</p>}
          <ul>
            {perfil.publicadas.map(({ estrellas, comentario }, indice) => (
              <li key={indice} className="border-b border-emerald-900/20 py-4">
                <span className="sr-only">{estrellas} de 5 estrellas</span>
                <span aria-hidden="true" className="text-xl tracking-widest text-amber-800">
                  {'★'.repeat(estrellas)}{'☆'.repeat(5 - estrellas)}
                </span>
                <p>{comentario}</p>
              </li>
            ))}
          </ul>
        </section>
        <FormularioValoracion codigo={perfil.codigo} confirmar={confirmar} />
      </div>
    </>
  )
}
