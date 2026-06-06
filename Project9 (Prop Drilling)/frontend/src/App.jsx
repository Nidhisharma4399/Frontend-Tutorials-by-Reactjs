import './App.css'
import A from './A'
import { useState } from 'react'

function App() {
  const [name, setName] = useState("Nidhi")
  return (
    <>
    <div>
      <h1>Hello A , {name}</h1>
      <A myname={name}/>
    </div>
    </>
  )
}

export default App
