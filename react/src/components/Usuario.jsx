import React from 'react'

function Usuario({ nombre, edad, puntaje }) {
  return (
    <div className="usuario">
      <h2>{nombre}</h2>
      <p>Edad: {edad}</p>
      <p>Puntaje: {puntaje}</p>
    </div>
  )
}

export default Usuario
