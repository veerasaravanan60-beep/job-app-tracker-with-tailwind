import React from 'react'
import Tracker from './pages/Tracker'

export default function App(){ 
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-center">Job Application Tracker</h1>
      <Tracker />
    </div>
  )
}
