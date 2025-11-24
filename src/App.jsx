import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  return (
    <div>
      <h1>benvenuti nel mio primo progetto react</h1>
      <section>
        <h2>Se riuscite a leggere questo messaggio, vuol dire che ho creato con successo il mio primo progetto REACT</h2>
      </section>
      <section>
        <div>Questo è un div all'interno di una section</div>
        <p>questo è un p nella section sotto al div all'interno della section</p>
        <img src="/happy-vecchietta.jpg" alt="Logo" />
        <h2>WE DID IT</h2>
      </section>
      <div>Test per committare su github</div>
    </div>
  )
}

export default App
