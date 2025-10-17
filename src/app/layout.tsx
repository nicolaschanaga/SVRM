import "./globals.css";
import { Navbar } from "../widgets/navbar/UI/Navbar";
import { CategoriesMenu } from "../widgets/categorias-menu/UI/CategoriesMenu";

export const metadata = {
  title: "SVRM | Tienda de Repuestos para Motos",
  description: "Compra tus repuestos de moto al mejor precio",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="bg-gray-100 text-gray-900 font-sans">
        <Navbar />
        <CategoriesMenu />
        <main className="max-w-7xl mx-auto px-6 py-10">{children}</main>
      </body>
    </html>
  );
}
