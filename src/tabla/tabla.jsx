import { Productos } from "../productos/productos";
import { useState } from "react";
import Carrito from './carrito.jsx'

export default function Tabla(){
    return (
        <div>
            <table className="table-secondary">
                <thead>
                    <tr>
                        <th>Identificador</th>
                        <th>Producto</th>
                        <th>Precio Unitario</th>
                        <th>Cantidad a comprar</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {Productos_elegidos.map((Producto) => (
                        <tr key={Producto.id}>
                            <td>{Producto.nombre}</td>
                            <td>{Producto.precio}</td>
                            <td>{Producto.cantidad}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}