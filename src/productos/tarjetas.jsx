import { Productos } from "./productos";


export default function Tarjetas() {
    return (
    <div className="container mt-5">
        <div className="row g-4">
        {Productos.map((producto,index)=>(
            <div key={index} className="col-12 col-md-6 col-lg-4">
                    <div className="card h-100 shadow-sm" style={{ width: "100%" }}>
                        <img
                            src={producto.img}
                            className="card-img-top"
                            alts={producto.nombre}
                            style={{ height: "200px", objectFit: "contain"  }}></img>
                        
                        <h1
                            className="nombre_producto">{producto.nombre}</h1>
                        <h2 className="precio_producto">${producto.precio}</h2>
                    <button type="button" class="btn btn-primary">Agregar al carrito</button>
                </div>
            </div>
        ))}
        </div>
        <button type="button" class="btn btn-primary mt-5">Ver carrito</button>
    </div>
)}