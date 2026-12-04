import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import {Routes, Route} from 'react-router-dom'
import Home from './componets/Home'
import About from './componets/About'
import Nav from './componets/Nav'
import Search from './componets/FetchingData'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    
    {/* <Nav/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/About' element = {<About/>}/>
    </Routes> */}
    <Search/>
  
    </>
  )
}

export default App
