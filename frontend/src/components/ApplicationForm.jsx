import React, { useState } from 'react'

const defaultState = { company: '', position: '', appliedDate: '', status: 'Applied', interviewDate: '', contactPerson: '', contactEmail: '', jobSource: '', notes: '' }

export default function ApplicationForm({ onAdd }){
  const [form, setForm] = useState(defaultState)

  const handle = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const submit = e => {
    e.preventDefault()
    if(!form.company || !form.position){ return alert('Company & position required') }
    const payload = { ...form }
    if(!payload.appliedDate) delete payload.appliedDate
    if(!payload.interviewDate) delete payload.interviewDate
    onAdd(payload)
    setForm(defaultState)
  }

  return (
    <form onSubmit={submit} className="space-y-3 border p-4 rounded bg-white shadow-sm">
      <div className="flex gap-2">
        <input name="company" value={form.company} onChange={handle} placeholder="Company" className="flex-1 p-2 border rounded" />
        <input name="position" value={form.position} onChange={handle} placeholder="Position" className="flex-1 p-2 border rounded" />
      </div>
      <div className="flex gap-2">
        <input type="date" name="appliedDate" value={form.appliedDate} onChange={handle} className="p-2 border rounded" />
        <select name="status" value={form.status} onChange={handle} className="p-2 border rounded">
          <option>Applied</option>
          <option>Under Review</option>
          <option>Interview Scheduled</option>
          <option>Offer Received</option>
          <option>Rejected</option>
        </select>
      </div>
      <div className="flex gap-2">
        <input type="date" name="interviewDate" value={form.interviewDate} onChange={handle} className="p-2 border rounded" />
        <input name="contactPerson" value={form.contactPerson} onChange={handle} placeholder="Contact person" className="flex-1 p-2 border rounded" />
      </div>
      <div className="flex gap-2">
        <input name="contactEmail" value={form.contactEmail} onChange={handle} placeholder="Email" className="flex-1 p-2 border rounded" />
        <input name="jobSource" value={form.jobSource} onChange={handle} placeholder="Source (LinkedIn)" className="flex-1 p-2 border rounded" />
      </div>
      <textarea name="notes" value={form.notes} onChange={handle} placeholder="Notes" className="w-full p-2 border rounded" />
      <div className="text-right">
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Add Application</button>
      </div>
    </form>
  )
}
