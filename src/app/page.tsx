"use client";

import { useEffect, useState } from "react";
import RepuestoCard, { Repuesto } from "../features/list-repuestos/UI/RepuestoCard";
import { fetcRepuestos } from "../utils/api"; // tu función actual

export default function Page() {
  const [repuestos, setRepuestos] = useState<Repuesto[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetcRepuestos()
      .then((data) => setRepuestos(data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="p-4">Cargando repuestos...</p>;
  if (!repuestos.length) return <p className="p-4">No hay repuestos disponibles.</p>;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-4">
      {repuestos.map((r) => (
        <RepuestoCard key={r.id} repuesto={r} />
      ))}
    </div>
  );
}
