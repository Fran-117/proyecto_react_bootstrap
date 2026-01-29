import { useState } from 'react'
import './App.css'
import Tarjetas from './productos/tarjetas.jsx'

function App() {

  const [ver,setVer]= userState('productos')
  return(
    <>
      <div className='App'>
          <Tarjetas />
      </div>
    </>
  )

}

export default App
