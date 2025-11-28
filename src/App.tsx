import { useState } from 'react'
import type { Carta, CartaFormData } from './types/Carta'
import CartaUsuario from './components/CartaUsuario'
import ListaCartas from './components/ListaCartas'
import './index.css'

function App() {
  const [cartas, setCartas] = useState<Carta[]>([
    { 
      id: 1, 
      nombre: 'Dragón Blanco de Ojos Azules', 
      descripcion: 'Dragón legendario de inmenso poder', 
      ataque: 3000, 
      defensa: 2500
    },
    { 
      id: 2, 
      nombre: 'Mago Oscuro', 
      descripcion: 'El hechicero más poderoso en términos de ataque y defensa', 
      ataque: 2500, 
      defensa: 2100
    },
    { 
      id: 3, 
      nombre: 'Kuriboh', 
      descripcion: 'Pequeña criatura esponjosa que protege a su dueño', 
      ataque: 300, 
      defensa: 200
    }
  ])

  const [cartaEditando, setCartaEditando] = useState<Carta | null>(null)

  const agregarCarta = (cartaData: CartaFormData) => {
    const nuevaCarta: Carta = {
      id: Date.now(),
      ...cartaData
    }
    setCartas([...cartas, nuevaCarta])
  }

  const actualizarCarta = (cartaData: CartaFormData) => {
    if (cartaEditando) {
      setCartas(cartas.map(carta => 
        carta.id === cartaEditando.id 
          ? { ...carta, ...cartaData }
          : carta
      ))
      setCartaEditando(null)
    }
  }

  const eliminarCarta = (id: number) => {
    setCartas(cartas.filter(carta => carta.id !== id))
  }

  const editarCarta = (carta: Carta) => {
    setCartaEditando(carta)
  }

  const cancelarEdicion = () => {
    setCartaEditando(null)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 to-purple-900 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center text-white mb-2">
          🃏 Colección de Cartas
        </h1>
        <p className="text-center text-blue-200 mb-8">
          Gestiona tu colección de cartas de juego
        </p>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <CartaUsuario
              onSubmit={cartaEditando ? actualizarCarta : agregarCarta}
              cartaEditando={cartaEditando}
              onCancel={cancelarEdicion}
            />
          </div>
          
          <div>
            <ListaCartas
              cartas={cartas}
              onEdit={editarCarta}
              onDelete={eliminarCarta}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default App