import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Drawerappbar from './components/Drawerappbar'
import MyRoutes from './components/MyRoutes'

function App() {

  return (
    <>
      <Drawerappbar/>
      <MyRoutes/>
    </>
  )
}

export default App
