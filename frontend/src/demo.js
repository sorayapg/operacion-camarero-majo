const perfiles = [
  {
    codigo: 'DEMO',
    activo: true,
    publicadas: [
      { estrellas: 5, comentario: 'Nos recomendó la tarta de la casa y fue todo un acierto.' },
      { estrellas: 4, comentario: 'Un trato muy amable incluso con la terraza llena.' },
    ],
  },
  { codigo: 'NUEVO', activo: true, publicadas: [] },
  { codigo: 'INACTIVO', activo: false, publicadas: [] },
]

export function buscarPerfil(entrada) {
  const codigo = entrada.trim().toUpperCase()
  if (!codigo) return { error: 'Introduce el código profesional.' }

  const perfil = perfiles.find(item => item.codigo === codigo)
  if (!perfil) return { error: 'Código desconocido. Revísalo y vuelve a intentarlo.' }
  if (!perfil.activo) return { error: 'Este perfil está inactivo. Prueba con otro código.' }

  return { perfil: { codigo, publicadas: perfil.publicadas } }
}

// La simulación no guarda ni añade la valoración a las publicadas.
export function simularEnvio(codigo, estrellas, comentario) {
  if (!buscarPerfil(codigo).perfil) return { error: 'El perfil no está disponible.' }
  if (!Number.isInteger(estrellas) || estrellas < 1 || estrellas > 5) {
    return { error: 'Selecciona de 1 a 5 estrellas.' }
  }
  if (!comentario.trim()) return { error: 'Escribe un comentario con texto.' }
  return { estado: 'pendiente' }
}
