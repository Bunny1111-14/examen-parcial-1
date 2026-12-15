import Link from "next/link";

export default function Encabezado(){
   return(
      <header className="flex items-center justify-between bg-slate-900 p-6 text-white">
         <h1 className="text-2xl font-bold">TecnoShop</h1>
         <nav className="flex gap-4">
            <Link href="/">Inicio</Link>
        
          <a href="#productos">Productos</a>
         </nav>
      </header>
   );

}