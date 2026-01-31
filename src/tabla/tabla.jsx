import { Productos } from "../productos/productos";

export default function Tabla({Carrito,setVer,agregar,eliminar}){
    return (
        <div>
            <table className="table table-dark table-hover">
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
                    {Carrito.map((Producto, index) => (
                        <tr key={index} className="table-active">
                            <td>{Producto.id}</td>
                            <td>{Producto.nombre}</td>
                            <td>${Producto.precio}</td>      
                            <td>{Producto.cantidad}</td>
                            <td>
                                <div class="btn-group btn-group-sm" role="group" aria-label="Small button group">
                                    <button 
                                    type="button" 
                                    class="btn btn-outline-primary"
                                    onClick={()=>agregar(Producto)}>Agregar</button>
                                </div>

                                <div class="btn-group btn-group-sm" role="group" aria-label="Small button group">
                                    <button 
                                    type="button" 
                                    class="btn btn-outline-primary"
                                    onClick={()=>eliminar(Producto)}>Eliminar</button>
                                </div>
                            </td>
                        </tr>
                    ))}
                    {Carrito.length === 0 && (
                        <tr>
                            <td colSpan={5}>No hay productos en el carrito</td>
                        </tr>
                    )}
                </tbody>
            </table>

            <button type="button" className="btn btn-primary mt-5" onClick={()=>setVer(true)}>Ver Productos</button>

        </div>
        
    )
}