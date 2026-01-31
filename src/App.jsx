import { useState } from 'react'
import './App.css'
import Tarjetas from './productos/tarjetas.jsx'
import Tabla from './tabla/tabla.jsx'

function App() {
  const [ver,setVer]= useState(true)
  const [Carrito,setCarrito]= useState([])

    //Es la función para que se vea cuando se agrega un producto
    const agregarCarrito = (productoNuevo) => {
      const existente = Carrito.find((item) => item.id ===productoNuevo.id);
      if (existente) {
        const carritoActualizado = Carrito.map((item) =>
          item.id === productoNuevo.id
            ? { ...item, cantidad: item.cantidad + 1 } 
            : item 
        );
        setCarrito(carritoActualizado);
        console.log(`Sumaste otra unidad de: ${productoNuevo.nombre}`);

      } else {
        setCarrito([...Carrito, { ...productoNuevo, cantidad: 1 }]);
        console.log(`Agregaste nuevo: ${productoNuevo.nombre}`);
      }
    };

    const eliminarCarrito = (productoSeleccionado)=>{
    if (productoSeleccionado.cantidad === 1) {
      const carritoActualizado = Carrito.filter(
        (item) => item.id !== productoSeleccionado.id
      );
      setCarrito(carritoActualizado);
      console.log(`Eliminaste: ${productoSeleccionado.nombre}`);
    } else {
      const carritoActualizado = Carrito.map((item) =>
        item.id === productoSeleccionado.id
          ? { ...item, cantidad: item.cantidad - 1 }
          : item
      );
      setCarrito(carritoActualizado);
      console.log(`Restaste una unidad de: ${productoSeleccionado.nombre}`);
    }
  };

  if (ver === true) {
      console.log("Se ven los productos");
  } else {
      console.log("Se ven las tablas");
  }
  return(
    <div>
      {ver === true ?(
        <Tarjetas setVer={setVer} agregar={agregarCarrito}/>
      ):(
        <Tabla setVer={setVer} Carrito={Carrito} agregar={agregarCarrito} eliminar={eliminarCarrito}/>
      )}

    </div>
  );
}

export default App
