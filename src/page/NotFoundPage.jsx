import { Link } from "react-router-dom";

export const NotFoundPage = () => {
  return (
    <section className="flex flex-col items-center justify-center gap-6 py-32 text-center">
      <span className="text-6xl font-black text-blue-500">404</span>
      <h1 className="text-2xl sm:text-3xl font-bold">Página no encontrada</h1>
      <p className="text-gray-400 max-w-md">
        La página que buscás no existe o fue movida.
      </p>
      <Link
        to="/"
        className="px-6 py-3 rounded-xl bg-blue-900 hover:bg-blue-700 font-bold transition-colors"
      >
        Volver al inicio
      </Link>
    </section>
  );
};

export default NotFoundPage;
