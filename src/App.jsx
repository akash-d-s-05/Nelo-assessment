import React from 'react'
import { Outlet } from 'react-router-dom'

export default function App(){
  return (
    <div className="min-h-screen p-6">
      <div className="max-w-6xl mx-auto">
        <header className="mb-6">
          <h1 className="text-3xl font-bold glow">Neon Task Manager</h1>
          <p className="text-sm text-gray-400">Modern neon UI — Tasks made simple</p>
        </header>
        <Outlet />
      </div>
    </div>
  )
}
