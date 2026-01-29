import { Productos } from "./productos";


export default function Tarjetas() {
    return (
    <div className="row">
        {Productos.map((producto,index)=>(
            <div key={index} className="TarjetasProductos" style={{width: "18rem"}}>
                    <div className="card-body">
                        <img src={producto.img} className="card-img-top" alts={producto.nombre}></img>
                        <h1 className="nombre_producto">{producto.nombre}</h1>
                    <a href="#" className="btn btn-primary">Go somewhere</a>
                </div>
            </div>
        ))}
    </div>
)}