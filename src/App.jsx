import React from 'react'
import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import InmueblesPage from './pages/InmueblesPage'
import CitasPage from './pages/CitasPage'
import VentasPage from './pages/VentasPage'
import RolesPage from './pages/RolesPage'
import BackgroundPattern from './components/shared/background-pattern'
import AlertContainer from './components/shared/alert-system'

function App() {
  return (
    <div className="min-h-screen bg-background">
      <BackgroundPattern />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/inmuebles" element={<InmueblesPage />} />
        <Route path="/citas" element={<CitasPage />} />
        <Route path="/ventas" element={<VentasPage />} />
        <Route path="/roles" element={<RolesPage />} />
      </Routes>
      <AlertContainer />
    </div>
  )
}

export default App