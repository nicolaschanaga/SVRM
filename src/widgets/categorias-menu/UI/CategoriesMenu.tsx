"use client";
import Link from "next/link";
import { useState } from "react";

export const CategoriesMenu = () => {
  const [hovered, setHovered] = useState<string | null>(null);

  const categories = [
    {
      name: "Llantas",
      href: "/categoria/llantas",
      subcategories: [
        { name: "Llantas delanteras", href: "/categoria/llantas/delanteras" },
        { name: "Llantas traseras", href: "/categoria/llantas/traseras" },
        { name: "Aros de llanta", href: "/categoria/llantas/aros" },
        { name: "Tubos y válvulas", href: "/categoria/llantas/tubos" },
        { name: "Reparación de llantas", href: "/categoria/llantas/reparacion" },
      ],
    },
    {
      name: "Repuestos",
      href: "/categoria/repuestos",
      subcategories: [
        { name: "Frenos", href: "/categoria/repuestos/frenos" },
        { name: "Filtros", href: "/categoria/repuestos/filtros" },
        { name: "Suspensión", href: "/categoria/repuestos/suspension" },
        { name: "Transmisión", href: "/categoria/repuestos/transmision" },
        { name: "Embrague", href: "/categoria/repuestos/embrague" },
      ],
    },
    {
      name: "Eléctricos y Motor",
      href: "/categoria/electricos-motor",
      subcategories: [
        { name: "Baterías", href: "/categoria/electricos/baterias" },
        { name: "Luces LED", href: "/categoria/electricos/luces" },
        { name: "Encendido", href: "/categoria/electricos/encendido" },
        { name: "Sensores", href: "/categoria/electricos/sensores" },
        { name: "Bobinas", href: "/categoria/electricos/bobinas" },
      ],
    },
    {
      name: "Accesorios",
      href: "/categoria/accesorios",
      subcategories: [
        { name: "Cascos", href: "/categoria/accesorios/cascos" },
        { name: "Guantes", href: "/categoria/accesorios/guantes" },
        { name: "Impermeables", href: "/categoria/accesorios/impermeables" },
        { name: "Protectores", href: "/categoria/accesorios/protectores" },
        { name: "Maleteros", href: "/categoria/accesorios/maleteros" },
      ],
    },
    {
      name: "Lubricantes",
      href: "/categoria/lubricantes",
      subcategories: [
        { name: "Aceite 2T", href: "/categoria/lubricantes/2t" },
        { name: "Aceite 4T", href: "/categoria/lubricantes/4t" },
        { name: "Grasas", href: "/categoria/lubricantes/grasas" },
        { name: "Líquido de frenos", href: "/categoria/lubricantes/frenos" },
        { name: "Aditivos", href: "/categoria/lubricantes/aditivos" },
      ],
    },
  ];

  return (
    <div className="bg-white shadow-sm relative z-30">
      <div className="max-w-7xl mx-auto px-6">
        <nav className="flex items-center justify-center py-4 flex-wrap gap-[80px]">
          <div className="flex items-l flex-wrap gap-[80px] relative justify-center w-full">
            {categories.map((category) => (
              <div
                key={category.name}
                className="relative group"
                onMouseEnter={() => setHovered(category.name)}
                onMouseLeave={() => setHovered(null)}
              >
                <Link
                  href={category.href}
                  className="text-black no-underline imtems-center px-10 py-3 transition-all duration-200"
                >
                  {category.name}
                </Link>

                {/* Menú desplegable */}
                {hovered === category.name && (
                  <div className="absolute left-1/2 transform -translate-x-1/2 top-12 bg-white shadow-lg rounded-lg border border-gray-200 p-4 w-[320px] animate-fadeIn">
                    <ul className="space-y-2">
                      {category.subcategories.map((sub) => (
                        <li key={sub.name}>
                          <Link
                            href={sub.href}
                            className=" block px-3 py-2 no-underline items-center text-black hover:bg-gray-100 rounded-md whitespace-nowrap overflow-hidden text-ellipsis transition-all duration-150"
                          >
                            
                            {sub.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        </nav>
      </div>
    </div>
  );
};
