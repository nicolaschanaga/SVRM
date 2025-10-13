import React from "react";

export interface Repuesto {
  id: string | number;
  nombre?: string;
  descripcion?: string;
  precio_unitario?: number;
  imagen?: string;
}

interface RepuestoCardProps {
  repuesto: Repuesto;
}

const RepuestoCard: React.FC<RepuestoCardProps> = ({ repuesto }) => {
  return (
    <div className="bg-white shadow-md rounded-lg overflow-hidden flex flex-col w-full max-w-sm border border-gray-200 hover:shadow-lg transition-shadow duration-300">
      {/* Imagen con dimensiones controladas */}
      <div className="w-full h-full bg-gray-100 flex items-center justify-l overflow-hidden">
        <img
          src={repuesto.imagen ?? "/placeholder.png"}
          alt={repuesto.nombre ?? "Repuesto"}
          width={200}       
          height={100} 
          className="w-20 h-full object-cover hover:scale-105 transition-transform duration-300"
        />
      </div>

      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-lg font-bold mb-2 text-gray-900 line-clamp-2">
            {repuesto.nombre ?? "Sin nombre"}
          </h3>
          <p className="text-gray-600 text-sm mb-3 line-clamp-2">
            {repuesto.descripcion ?? "Sin descripción"}
          </p>
        </div>
        <div className="flex items-center justify-between mt-2">
          <span className="text-xl font-bold text-green-600">
            ${repuesto.precio_unitario?.toLocaleString() ?? "0"}
          </span>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200">
            Agregar
          </button>
        </div>
      </div>
    </div>
  );
};

export default RepuestoCard;