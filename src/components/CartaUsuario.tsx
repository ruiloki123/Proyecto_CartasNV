import { useState, useEffect } from 'react'
import type {  Carta, CartaFormData } from '../types/Carta'

interface CartaUsuarioProps {
  onSubmit: (carta: CartaFormData) => void
  cartaEditando: Carta | null
  onCancel: () => void
}

const CartaUsuario = ({ onSubmit, cartaEditando, onCancel }: CartaUsuarioProps) => {
  const [formData, setFormData] = useState<CartaFormData>({
    nombre: '',
    descripcion: '',
    ataque: 0,
    defensa: 0
  })

  const [errors, setErrors] = useState<Partial<CartaFormData>>({})

  useEffect(() => {
    if (cartaEditando) {
      setFormData({
        nombre: cartaEditando.nombre,
        descripcion: cartaEditando.descripcion,
        ataque: cartaEditando.ataque,
        defensa: cartaEditando.defensa
      })
    } else {
      setFormData({
        nombre: '',
        descripcion: '',
        ataque: 0,
        defensa: 0
      })
    }
  }, [cartaEditando])

  const validarFormulario = (): boolean => {
    const nuevosErrores: Partial<CartaFormData> = {}

    if (!formData.nombre.trim()) {
      nuevosErrores.nombre = 'El nombre de la carta es requerido'
    } else if (formData.nombre.length < 2) {
      nuevosErrores.nombre = 'El nombre debe tener al menos 2 caracteres'
    }

    if (!formData.descripcion.trim()) {
      nuevosErrores.descripcion = 'La descripción es requerida'
    } else if (formData.descripcion.length < 10) {
      nuevosErrores.descripcion = 'La descripción debe tener al menos 10 caracteres'
    }

    if (formData.ataque < 0) {
      nuevosErrores.ataque = 0
    } else if (formData.ataque > 10000) {
      nuevosErrores.ataque = 0
    }

    if (formData.defensa < 0) {
      nuevosErrores.defensa = 0
    } else if (formData.defensa > 10000) {
      nuevosErrores.defensa = 0
    }

    setErrors(nuevosErrores)
    return Object.keys(nuevosErrores).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (validarFormulario()) {
      onSubmit(formData)
      if (!cartaEditando) {
        setFormData({ 
          nombre: '', 
          descripcion: '', 
          ataque: 0, 
          defensa: 0
        })
      }
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: name === 'ataque' || name === 'defensa' ? parseInt(value) || 0 : value
    }))
    
    // Limpiar error cuando el usuario empiece a escribir
    if (errors[name as keyof CartaFormData]) {
      setErrors(prev => ({
        ...prev,
        [name]: undefined
      }))
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-xl p-6 border-2 border-gold">
      <h2 className="text-2xl font-bold mb-6 text-gray-800 border-b pb-2">
        {cartaEditando ? '✏️ Editar Carta' : '🃏 Agregar Nueva Carta'}
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="nombre" className="block text-sm font-medium text-gray-700">
            Nombre de la Carta *
          </label>
          <input
            type="text"
            id="nombre"
            name="nombre"
            value={formData.nombre}
            onChange={handleChange}
            className={`mt-1 block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.nombre ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Ej: Dragón Blanco de Ojos Azules"
          />
          {errors.nombre && (
            <p className="mt-1 text-sm text-red-600">{errors.nombre}</p>
          )}
        </div>

        <div>
          <label htmlFor="descripcion" className="block text-sm font-medium text-gray-700">
            Descripción *
          </label>
          <textarea
            id="descripcion"
            name="descripcion"
            value={formData.descripcion}
            onChange={handleChange}
            rows={3}
            className={`mt-1 block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.descripcion ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Describe la carta, sus habilidades y características..."
          />
          {errors.descripcion && (
            <p className="mt-1 text-sm text-red-600">{errors.descripcion}</p>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="ataque" className="block text-sm font-medium text-gray-700">
              Puntos de Ataque *
            </label>
            <input
              type="number"
              id="ataque"
              name="ataque"
              value={formData.ataque || ''}
              onChange={handleChange}
              className={`mt-1 block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.ataque ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="0"
              min="0"
              max="10000"
            />
            {errors.ataque && (
              <p className="mt-1 text-sm text-red-600">{errors.ataque}</p>
            )}
          </div>

          <div>
            <label htmlFor="defensa" className="block text-sm font-medium text-gray-700">
              Puntos de Defensa *
            </label>
            <input
              type="number"
              id="defensa"
              name="defensa"
              value={formData.defensa || ''}
              onChange={handleChange}
              className={`mt-1 block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.defensa ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="0"
              min="0"
              max="10000"
            />
            {errors.defensa && (
              <p className="mt-1 text-sm text-red-600">{errors.defensa}</p>
            )}
          </div>
        </div>

        <div className="flex space-x-4 pt-4">
          <button
            type="submit"
            className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-4 rounded-md hover:from-blue-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition duration-200 font-medium shadow-lg"
          >
            {cartaEditando ? '🔄 Actualizar Carta' : '✅ Agregar Carta'}
          </button>
          
          {cartaEditando && (
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 bg-gray-500 text-white py-3 px-4 rounded-md hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition duration-200 font-medium"
            >
              ❌ Cancelar
            </button>
          )}
        </div>
      </form>
    </div>
  )
}

export default CartaUsuario