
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
  const [busqueda, setBusqueda] = useState("");
  const [categoria, setCategoria] = useState("Todas");

  const agregar = (producto: Producto) => {
    setCarrito((actual) => {
      const existe = actual.find((item) => item.id === producto.id);

      if (existe) {
        return actual.map((item) =>
          item.id === producto.id
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        );
      }

      return [
        ...actual,
        {
          id: producto.id,
          nombre: producto.nombre,
          precio: producto.precio,
          cantidad: 1,
        },
      ];
    });
  };

  const quitar = (id: number) => {
    setCarrito((actual) => actual.filter((item) => item.id !== id));
  };

  const visibles = catalogo.filter((p) => {
    const coincideNombre = p.nombre
      .toLowerCase()
      .includes(busqueda.toLowerCase());

    const coincideCategoria =
      categoria === "Todas" || p.categoria === categoria;

    return coincideNombre && coincideCategoria;
  });

  const unidades = carrito.reduce(
    (acum, item) => acum + item.cantidad,
    0
  );

  const total = carrito.reduce(
    (acum, item) => acum + item.precio * item.cantidad,
    0
  );

  return (
    <main className="mx-auto max-w-6xl p-6">

  
      <section className="mb-8 rounded-xl border border-purple-100 bg-white p-4 shadow-sm">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold">Mi carrito ({unidades})</h2>
          <span className="text-lg font-bold text-purple-700">
            ${total.toFixed(2)}
          </span>
        </div>

        {carrito.length === 0 ? (
          <p className="mt-2 text-sm text-slate-500">
            Tu carrito está vacío.
          </p>
        ) : (
          <ul className="mt-3 space-y-2 text-sm">
            {carrito.map((item) => (
              <li key={item.id} className="flex justify-between gap-3">
                <span>{item.cantidad} × {item.nombre}</span>
                <span>${(item.precio * item.cantidad).toFixed(2)}</span>
                <button
                  onClick={() => quitar(item.id)}
                  className="text-red-600 hover:underline"
                >
                  Quitar
                </button>
              </li>
            ))}
          </ul>
        )}

        {carrito.length > 0 && (
          <button
            onClick={() => setCarrito([])}
            className="mt-3 text-sm text-slate-500 hover:underline"
          >
            Vaciar carrito
          </button>
        )}
      </section>

    
      <section className="mb-6">
        <h2 className="mb-3 text-xl font-bold text-slate-900">
          Explora nuestro catálogo
        </h2>

        <input
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          placeholder="Buscar tu anime favorito..."
          className="w-full rounded-lg border border-slate-300 p-3 text-sm outline-none focus:border-purple-500"
        />

        <div className="mt-4 flex flex-wrap gap-2">
          {["Todas", "Manga", "Figuras"].map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoria(cat)}
              className={`rounded-lg px-4 py-2 text-sm font-semibold ${
                categoria === cat
                  ? "bg-purple-600 text-white"
                  : "bg-purple-100 text-purple-700 hover:bg-purple-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* PRODUCTOS */}
      {visibles.length === 0 && (
        <p className="text-sm text-slate-500">
          No se encontraron productos.
        </p>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visibles.map((p) => (
          <Tarjeta
            key={p.id}
            nombre={p.nombre}
            descripcion={p.descripcion}
            precio={p.precio}
            stock={p.stock}
            categoria={p.categoria}
            editorial={p.editorial}
            onAgregar={() => agregar(p)}
          />
        ))}
      </div>
    </main>
  );
}
