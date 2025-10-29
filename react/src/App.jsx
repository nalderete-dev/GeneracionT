import React from 'react'
import Usuario from './components/Usuario'

const usuarios = [
  { id: 1, nombre: 'Nicolás', edad: 20, puntaje: 36 },
  { id: 2, nombre: 'Yesi', edad: 19, puntaje: 88 },
  { id: 3, nombre: 'Lautaro', edad: 21, puntaje: 76 },
  { id: 4, nombre: 'Juan', edad: 20, puntaje: 7 },
  { id: 5, nombre: 'Uriel', edad: 17, puntaje: 46 },
  { id: 6, nombre: 'Dana', edad: 22, puntaje: 58 },
  { id: 7, nombre: 'Ana', edad: 24, puntaje: 36 },
  { id: 8, nombre: 'Carlos', edad: 15, puntaje: 89 },
  { id: 9, nombre: 'Pedro', edad: 14, puntaje: 12 },
  { id: 10, nombre: 'Luis', edad: 23, puntaje: 57 },
  { id: 11, nombre: 'Facundo', edad: 17, puntaje: 93 },
  { id: 12, nombre: 'Carolina', edad: 25, puntaje: 49 },
  { id: 13, nombre: 'Marcela', edad: 45, puntaje: 96 },
  { id: 14, nombre: 'Valentina', edad: 18, puntaje: 170 }
]

function App() {
  return (
    <div className="container">
      <h1>Lista de Usuarios</h1>
      <div className="lista-usuarios">
        {usuarios.map(usuario => (
          <Usuario key={usuario.id} {...usuario} />
        ))}
      </div>
    </div>
  )
}

export default App
