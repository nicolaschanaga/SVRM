export default function Page() {
  const repuestos = [
    "Repuesto 1",
    "Repuesto 2",
    "Repuesto 3",
    "Repuesto 4",
    "Repuesto 5",
    "Repuesto 6",
    "Repuesto 7",
    "Repuesto 8",
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h1 className="text-2xl font-bold mb-4 text-blue-800">Repuestos de frenos</h1>
      <ul className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {repuestos.map((item, i) => (
          <li
            key={i}
            className="bg-white p-4 rounded-xl shadow-md hover:shadow-lg transition"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
