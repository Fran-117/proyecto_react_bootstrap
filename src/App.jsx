import { useState } from 'react'
import './App.css'
import Tarjetas from './productos/tarjetas.jsx'
import Tabla from './tabla/tabla.jsx'

function App() {
  const [ver,setVer]= useState(true)

  if (ver === true) {
      console.log("Se ven los productos");
  } else {
      console.log("Se ven las tablas");
  }
  return(
    <div>
      {ver === true ?(
        <Tarjetas setVer={setVer}/>
      ):(
        <Tabla />
      )}

    </div>
  );
}

export default App
