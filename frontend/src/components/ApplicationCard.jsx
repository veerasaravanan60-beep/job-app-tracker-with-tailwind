import React, { useState } from 'react'

export default function ApplicationCard({ app, onUpdate, onDelete }){
  const [editing, setEditing] = useState(false)
  const [local, setLocal] = useState({ status: app.status, interviewDate: app.interviewDate ? app.interviewDate.split('T')[0] : '' })

  const save = ()=>{
    onUpdate(app._id, local)
    setEditing(false)
  }

  return (
    <div className="border p-3 rounded bg-white shadow-sm">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-semibold text-lg">{app.company} — {app.position}</h3>
          <p className="text-sm text-gray-600">Applied: {new Date(app.appliedDate).toLocaleDateString()}</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setEditing(e => !e)} className="text-sm px-2 py-1 border rounded">{editing ? 'Cancel' : 'Edit'}</button>
          <button onClick={() => onDelete(app._id)} className="text-sm px-2 py-1 border rounded text-red-600">Delete</button>
        </div>
      </div>

      {editing ? (
        <div className="mt-3 flex gap-2 items-center">
          <select value={local.status} onChange={e => setLocal(prev => ({ ...prev, status: e.target.value }))} className="p-2 border rounded">
            <option>Applied</option>
            <option>Under Review</option>
            <option>Interview Scheduled</option>
            <option>Offer Received</option>
            <option>Rejected</option>
          </select>
          <input type="date" value={local.interviewDate} onChange={e => setLocal(prev => ({ ...prev, interviewDate: e.target.value }))} className="p-2 border rounded" />
          <button onClick={save} className="bg-green-600 text-white px-3 py-1 rounded">Save</button>
        </div>
      ) : (
        <div className="mt-3">
          <p className="text-sm"><strong>Status:</strong> {app.status}</p>
          {app.interviewDate && <p className="text-sm"><strong>Interview:</strong> {new Date(app.interviewDate).toLocaleString()}</p>}
          {app.contactPerson && <p className="text-sm">Contact: {app.contactPerson} {app.contactEmail && `• ${app.contactEmail}`}</p>}
        </div>
      )}
    </div>
  )
}
