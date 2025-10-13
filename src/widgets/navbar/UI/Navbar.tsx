import Link from "next/link";
import Image from "next/image";

export const Navbar = () => (
  <header className="bg-blue-900 text-white shadow-md">
    <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3">

      <Link href="/" className="flex items-center gap-2 text-2xl font-bold">
        <Image
          src="/logo.png" 
          alt="SVRM Logo"
          width={50}
          height={50}
          className="rounded-md"
        />
      </Link>

      
      <div className="flex-2 mx-20 flex justify-center">
        <input
          type="text"
          placeholder="Buscar repuestos..."
          className="w-2/3 px-12 py-12 rounded-full text-gray-1000 focus:outline-none"
        />
      </div>

      
      <nav className="flex gap-[160px] items-center text-sm font-medium">
        <Link
          href="/"
          className="px-4 py-2 no-underline text-black hover:bg-transparent transition"
        >
          Inicio
        </Link>
        <Link
          href="/repuestos"
          className="px-4 py-2 no-underline font-sans text-lg text-black transition focus:outline-none"
        >
          Catálogo
        </Link>
        <Link
          href="/carrito"
          className="px-4 py-2 no-underline font-sans text-lg text-black transition flex items-center gap-1 focus:outline-none"
        >
          Carrito 
        </Link>
      </nav>
    </div>
  </header>
);
