type Props = {
  nombre: string;
  precio: number;
  stock: number;
  onAgregar:()=>void;
};
 
export default function Tarjeta({ nombre, precio, stock, onAgregar }: Props) {
  return (
<article className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md">
<h3 className="font-semibold text-slate-900">{nombre}</h3>
<p className="mt-1 text-lg font-bold text-blue-600">${precio.toFixed(2)}</p>
      {stock === 0 ? (
<p className="text-sm font-bold text-red-600">Sin stock</p>
      ) : (
<p className="text-sm text-slate-600">Stock: {stock}</p>
      )}
<button
        onClick={onAgregar}
        disabled={stock === 0}
        className="mt-3 w-full rounded-lg bg-blue-600 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
>
        Agregar
</button>
</article>
  );
}