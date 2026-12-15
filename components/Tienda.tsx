"use client";
 
import { useState } from "react";
import Tarjeta from "@/components/Tarjeta";
import { catalogo, type Producto } from "@/data/catalogo";
 
type ItemCarrito = {
  id: number;
  nombre: string;
  precio: number;
  cantidad: number;
};
 
export default function Tienda() {
  const [carrito, setCarrito] = useState<ItemCarrito[]>([]);
  const[busqueda, setBusqueda]= useState("");
 
  const agregar = (producto: Producto) => {
    const yaEsta = carrito.find((item) => item.id === producto.id);
    if (yaEsta) {
      setCarrito(
        carrito.map((item) =>
          item.id === producto.id ? { ...item, cantidad: item.cantidad + 1 } : item
        )
      );
    } else {
      setCarrito([
        ...carrito,
        { id: producto.id, nombre: producto.nombre, precio: producto.precio, cantidad: 1 },
      ]);
    }

    
  };
  const visibles =catalogo.filter((p)=>
    p.nombre.toLowerCase().includes(busqueda.toLowerCase())
);


  const quitar = (id:number)=>{
        setCarrito(carrito.filter((item)=>item.id !==id));
    };
 
  const unidades = carrito.reduce((acum, item) => acum + item.cantidad, 0);
  const total = carrito.reduce((acum, item) => acum + item.precio * item.cantidad, 0);
 
  return (
<main className="mx-auto max-w-5xl p-6">
    

<section className="mb-6 rounded-xl border border-slate-200 bg-white p-4">
<div className="flex items-center justify-between">
<h2 className="text-lg font-bold">Carrito ({unidades})</h2>
<span className="text-lg font-bold text-blue-600">${total.toFixed(2)}</span>
</div>
        {carrito.length === 0 ? (
<p className="mt-2 text-sm text-slate-500">Tu carrito está vacío.</p>
        ) : (
<ul className="mt-3 space-y-1 text-sm">
            {carrito.map((item) => (
<li key={item.id} className="flex justify-between">
<span>
                  {item.cantidad} × {item.nombre}
</span>
<span>${(item.precio * item.cantidad).toFixed(2)}</span>
<button onClick={()=> quitar(item.id)} className="ml-2 text-red-600 hover:underline">
    Quitar
</button>
</li>
            ))}
</ul>
        )}
        {carrito.length>0 &&(
        <button
        onClick={()=>setCarrito([])}
        className="mt-3 text-sm text-slate-500 hover:underline"
        >
            Vaciar carrito
        </button>
    )}

</section>

<div className="mb-6">
    <h2 className="mb-2 text-lg font-bold">Productos Destacados</h2>
    <input
        value={busqueda}
        onChange={(e)=> setBusqueda(e.target.value)}
        placeholder="Buscar productos.."
        className="w-full rounded-lg border border-slate-300 p-2 text-sm focus:border-blue-500 focus:ring "
        />
</div>
{visibles.length=== 0 &&(
    <p className="text-sm text-slate-500">No se encontraron productos</p>
)}
 
      
<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visibles.map((p) => (
<Tarjeta
            key={p.id}
            nombre={p.nombre}
            precio={p.precio}
            stock={p.stock}
            onAgregar={() => agregar(p)}
          />
        ))}
</div>
</main>
  );
}