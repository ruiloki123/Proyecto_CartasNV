import type { Carta } from '../types/Carta'

interface ListaCartasProps {
  cartas: Carta[]
  onEdit: (carta: Carta) => void
  onDelete: (id: number) => void
}

const ListaCartas = ({ cartas, onEdit, onDelete }: ListaCartasProps) => {
  if (cartas.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-xl p-6 border-2 border-gold">
        <h2 className="text-2xl font-bold mb-4 text-gray-800 border-b pb-2">📜 Lista de Cartas</h2>
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <svg className="w-24 h-24 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
          </div>
          <p className="text-gray-500 text-xl mb-2">No hay cartas en tu colección</p>
          <p className="text-gray-400 text-sm">Agrega tu primera carta usando el formulario</p>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow-xl p-6 border-2 border-gold">
      <h2 className="text-2xl font-bold mb-6 text-gray-800 border-b pb-2">📜 Lista de Cartas</h2>
      
      <div className="space-y-6">
        {cartas.map(carta => (
          <div
            key={carta.id}
            className="border-2 border-gray-200 rounded-xl p-5 hover:shadow-lg transition duration-300 bg-gradient-to-br from-white to-gray-50"
          >
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-xl font-bold text-gray-800">{carta.nombre}</h3>
                </div>
                
                <p className="text-gray-600 mb-4 text-sm leading-relaxed">{carta.descripcion}</p>
                
                <div className="flex space-x-6">
                  <div className="text-center">
                    <div className="text-red-600 font-bold text-lg">{carta.ataque}</div>
                    <div className="text-xs text-gray-500 font-medium">ATAQUE</div>
                  </div>
                  <div className="text-center">
                    <div className="text-blue-600 font-bold text-lg">{carta.defensa}</div>
                    <div className="text-xs text-gray-500 font-medium">DEFENSA</div>
                  </div>
                </div>
              </div>
              
              <div className="flex space-x-2 ml-4">
                <button
                  onClick={() => onEdit(carta)}
                  className="bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:ring-offset-2 transition duration-200 flex items-center text-sm font-medium shadow-md"
                >
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                  Editar
                </button>
                <button
                  onClick={() => onDelete(carta.id)}
                  className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition duration-200 flex items-center text-sm font-medium shadow-md"
                >
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                  Eliminar
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-6 pt-4 border-t border-gray-200">
        <p className="text-sm text-gray-500">
          Total de cartas en colección: <span className="font-semibold text-gray-700 text-lg">{cartas.length}</span>
        </p>
      </div>
    </div>
  )
}

export default ListaCartas