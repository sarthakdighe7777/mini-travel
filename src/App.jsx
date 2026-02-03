import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import data from './data.js'
import TravelList from './components/TravelList.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
  <div className='container'></div>
    <h1 className='text-center'> MINI TRAVEL APP</h1>
    <TravelList dt={data}></TravelList>
    
    </>
  )
}

export default App
