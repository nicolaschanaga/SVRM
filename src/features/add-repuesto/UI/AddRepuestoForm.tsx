"use client";
import { useState } from "react";

export const AddRepuestoForm = () => {
  const [form, setForm] = useState({
    nombre: "",
    descripcion: "",
    precio: "",
    stock: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch("/api/repuestos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    alert("Repuesto agregado con éxito");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded-lg shadow">
      <h2 className="text-xl font-semibold">Agregar Repuesto</h2>
      <input name="nombre" placeholder="Nombre" onChange={handleChange} className="border p-2 w-full" />
      <input name="descripcion" placeholder="Descripción" onChange={handleChange} className="border p-2 w-full" />
      <input name="precio" type="number" placeholder="Precio" onChange={handleChange} className="border p-2 w-full" />
      <input name="stock" type="number" placeholder="Stock" onChange={handleChange} className="border p-2 w-full" />
      <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Guardar</button>
    </form>
  );
};
