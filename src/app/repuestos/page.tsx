import Image from "next/image";
import { fetcRepuestos } from "../../utils/api";

export default async function Page() {
  const repuestos = await fetcRepuestos();

  return (
    <main className="max-w-7xl mx-auto px-6 py-10 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-semibold mb-10 text-gray-800 text-center">
        🛒 Catálogo de Repuestos
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
        {repuestos.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl shadow-md hover:shadow-2xl transition-all p-5 border border-gray-200 flex flex-col justify-between"
          >
            <div className="w-full h-48 flex items-center justify-center mb-4">
              <Image
                src={item.imagen}
                alt={item.nombre}
                width={200}
                height={200}
                className="object-contain rounded-md"
              />
            </div>

            <h2 className="font-semibold text-gray-900 text-base text-center mb-1">
              {item.nombre}
            </h2>

            <p className="text-gray-500 text-sm text-center mb-3">
              {item.descripcion}
            </p>

            <p className="text-blue-700 font-bold text-xl text-center mb-4">
              ${item.precio_unitario.toLocaleString("es-CO")}
            </p>

            <button className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-2 rounded-md w-full transition-all duration-300">
              Agregar al carrito 
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}
