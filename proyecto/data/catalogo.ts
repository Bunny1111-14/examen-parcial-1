
  
export type Producto = {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  categoria: string;
  stock: number;
  editorial: string;
};

export const catalogo: Producto[] = [
  {
    id: 1,
    nombre: "Dragon Ball Vol. 1",
    descripcion: "Las primeras aventuras de Goku y Bulma.",
    precio: 12.50,
    categoria: "Manga",
    stock: 10,
    editorial: "Planeta Cómic",
  },
  {
    id: 2,
    nombre: "Naruto Vol. 1",
    descripcion: "El comienzo del camino ninja de Naruto Uzumaki.",
    precio: 11.00,
    categoria: "Manga",
    stock: 8,
    editorial: "Panini",
  },
  {
    id: 3,
    nombre: "One Piece Vol. 1",
    descripcion: "Luffy comienza su aventura para encontrar el One Piece.",
    precio: 13.50,
    categoria: "Manga",
    stock: 7,
    editorial: "Planeta Cómic",
  },
  {
    id: 4,
    nombre: "Demon Slayer Vol. 1",
    descripcion: "Tanjiro inicia su viaje para salvar a su hermana.",
    precio: 12.00,
    categoria: "Manga",
    stock: 5,
    editorial: "Panini",
  },
  {
    id: 5,
    nombre: "Jujutsu Kaisen Vol. 1",
    descripcion: "Yuji Itadori entra al mundo de las maldiciones.",
    precio: 12.50,
    categoria: "Manga",
    stock: 6,
    editorial: "Panini",
  },
  {
    id: 6,
    nombre: "Attack on Titan Vol. 1",
    descripcion: "La humanidad lucha por sobrevivir tras los muros.",
    precio: 14.00,
    categoria: "Manga",
    stock: 0,
    editorial: "Kodansha",
  },
  {
    id: 7,
    nombre: "Figura Goku Super Saiyan",
    descripcion: "Figura coleccionable de Goku en transformación Super Saiyan.",
    precio: 28.00,
    categoria: "Figuras",
    stock: 4,
    editorial: "Bandai",
  },
  {
    id: 8,
    nombre: "Figura Naruto Uzumaki",
    descripcion: "Figura de Naruto con su vestimenta ninja clásica.",
    precio: 25.00,
    categoria: "Figuras",
    stock: 0,
    editorial: "Bandai",
  },
  {
    id: 9,
    nombre: "Figura Luffy Gear 5",
    descripcion: "Figura coleccionable de Monkey D. Luffy en Gear 5.",
    precio: 32.00,
    categoria: "Figuras",
    stock: 3,
    editorial: "Banpresto",
  },
];
