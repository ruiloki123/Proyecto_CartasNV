export interface Carta {
  id: number;
  nombre: string;
  descripcion: string;
  ataque: number;
  defensa: number;
}

export interface CartaFormData {
  nombre: string;
  descripcion: string;
  ataque: number;
  defensa: number;
}