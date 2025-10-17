export interface Repuesto {
  id: number;
  codigo?: string;
  nombre: string;
  descripcion: string;
  precio_unitario: number;
  stock?: number;
  imagen?: string; 
}
