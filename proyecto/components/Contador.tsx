"use client";

import { useState } from "react";   
 export default function Contador (){
    const [cantidad, setCantidad]=useState(0);

    return(
        <div className="mb-6 flex items-center gap-3">
            <button
            onClick={()=>setCantidad(cantidad-1)}
            className="rounded-lg bg-slate-200 px-3 py-1 font-bold"
            ></button>
            <span className="text-xl font-bold">{cantidad}</span>
            <button
            onClick={()=>setCantidad(cantidad+1)}
            className="rounded-lg bg-slate-200 px-3 py-1 font-bold"
            >
                +
            </button>
        </div>
    );
 }