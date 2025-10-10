import TasksPage from "@/pages/task/ui/page"; // Importa la pagina re-exportada (barrel). “@/": alias de paths en tsconfig

export default function TasksRoute() {        // Componente de ruta (archivo dentro de app/ o pages/)
  return <TasksPage />;                       {/* Delega el render a la pagina real (separa ruta de implementación) */}
}