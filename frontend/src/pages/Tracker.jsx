import React, { useEffect, useState } from 'react'
import { getApps, createApp, updateApp, deleteApp } from '../api'
import ApplicationForm from '../components/ApplicationForm'
import ApplicationCard from '../components/ApplicationCard'

export default function Tracker(){
  const [apps, setApps] = useState([])
  const [loading, setLoading] = useState(false)

  const fetch = async ()=>{
    setLoading(true)
    try{
      const res = await getApps()
      setApps(res.data)
    }catch(err){
      console.error(err)
      alert('Error fetching applications')
    }finally{ setLoading(false) }
  }

  useEffect(()=>{ fetch() }, [])

  const onAdd = async (data)=>{
    try{
      const res = await createApp(data)
      setApps(prev => [res.data, ...prev])
    }catch(e){ console.error(e); alert('Add failed') }
  }

  const onUpdate = async (id, data)=>{
    try{
      const res = await updateApp(id, data)
      setApps(prev => prev.map(p => p._id === id ? res.data : p))
    }catch(e){ console.error(e); alert('Update failed') }
  }

  const onDelete = async (id)=>{
    if(!confirm('Delete this application?')) return
    try{
      await deleteApp(id)
      setApps(prev => prev.filter(p => p._id !== id))
    }catch(e){ console.error(e); alert('Delete failed') }
  }

  return (
    <div>
      <ApplicationForm onAdd={onAdd} />

      {loading ? <p className="text-center mt-4">Loading...</p> : (
        <div className="grid gap-3 mt-4">
          {apps.map(a => (
            <ApplicationCard key={a._id} app={a} onUpdate={onUpdate} onDelete={onDelete} />
          ))}
        </div>
      )}
    </div>
  )
}
