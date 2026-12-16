
type Props = {
  nombre: string;
  descripcion: string;
  precio: number;
  stock: number;
  categoria: string;
  editorial: string;
  onAgregar: () => void;
};

export default function Tarjeta({
  nombre,
  descripcion,
  precio,
  stock,
  categoria,
  editorial,
  onAgregar,
}: Props) {
  return (
    <article className="rounded-xl border border-purple-100 bg-white p-4 shadow-sm transition hover:shadow-lg">
      <span className="rounded-full bg-purple-100 px-3 py-1 text-xs font-semibold text-purple-700">
        {categoria}
      </span>

      <h3 className="mt-3 text-lg font-bold text-slate-900">
        {nombre}
      </h3>

      <p className="mt-2 text-sm text-slate-600">
        {descripcion}
      </p>

      <p className="mt-3 text-sm text-slate-500">
        Editorial: {editorial}
      </p>

      <p className="mt-2 text-xl font-bold text-purple-700">
        ${precio.toFixed(2)}
      </p>

      {stock === 0 ? (
        <p className="text-sm font-bold text-red-600">
          Sin stock
        </p>
      ) : (
        <p className="text-sm text-slate-600">
          Stock disponible: {stock}
        </p>
      )}

      <button
        onClick={onAgregar}
        disabled={stock === 0}
        className="mt-4 w-full rounded-lg bg-purple-600 py-2 text-sm font-semibold text-white hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {stock === 0 ? "Agotado" : "Agregar al carrito"}
      </button>
    </article>
  );
}
