
  export type Producto = {
  id: number;
  nombre: string;
  precio: number;
  categoria: string;
  stock: number;
};
 
export const catalogo: Producto[] = [
  { id: 1, nombre: "Teclado mecánico", precio: 45.9, categoria: "Periféricos", stock: 12 },
  { id: 2, nombre: "Mouse inalámbrico", precio: 18.5, categoria: "Periféricos", stock: 3 },
  { id: 3, nombre: "Monitor 24 pulgadas", precio: 139.99, categoria: "Pantallas", stock: 7 },
  { id: 4, nombre: "Laptop 15.6", precio: 549, categoria: "Equipos", stock: 2 },
  { id: 5, nombre: "Webcam HD", precio: 32, categoria: "Periféricos", stock: 0 },
  { id: 6, nombre: "Monitor 27 pulgadas", precio: 219.9, categoria: "Pantallas", stock: 5 },
];
